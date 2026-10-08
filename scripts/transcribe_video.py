#!/usr/bin/env python3
"""
Video Transcription & Timestamp Extractor for YouTube & Facebook.
Uses youtube_transcript_api and yt-dlp to extract timestamped transcripts.
"""

import sys
import json
import re
import argparse

# Ensure UTF-8 output on all platforms
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass


def format_timestamp(seconds: float) -> str:
    """Format seconds into HH:MM:SS or MM:SS."""
    seconds = max(0, seconds)
    hrs = int(seconds // 3600)
    mins = int((seconds % 3600) // 60)
    secs = int(seconds % 60)
    if hrs > 0:
        return f"{hrs:02d}:{mins:02d}:{secs:02d}"
    return f"{mins:02d}:{secs:02d}"


def extract_youtube_id(url: str) -> str:
    """Extract YouTube video ID from various URL formats."""
    patterns = [
        r'(?:v=|\/v\/|youtu\.be\/|\/embed\/|\/shorts\/)([a-zA-Z0-9_-]{11})',
        r'^[a-zA-Z0-9_-]{11}$'
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1) if '(' in pattern else url
    return ""


def get_youtube_transcript(video_id: str, preferred_lang: str = "") -> dict:
    """Extract transcripts with timestamps from YouTube."""
    from youtube_transcript_api import YouTubeTranscriptApi
    y = YouTubeTranscriptApi()

    # List all available transcripts
    transcript_list = y.list(video_id)
    
    target_transcript = None
    available_langs = []

    for t in transcript_list:
        available_langs.append({
            "code": t.language_code,
            "name": t.language,
            "is_generated": t.is_generated
        })
        # If preferred language is matched
        if preferred_lang and (t.language_code == preferred_lang or t.language_code.startswith(preferred_lang)):
            target_transcript = t

    # If preferred not found, prefer manual over auto-generated, or take first
    if not target_transcript:
        try:
            # Try finding manual first
            manual = [t for t in transcript_list if not t.is_generated]
            if manual:
                target_transcript = manual[0]
            else:
                target_transcript = next(iter(transcript_list))
        except Exception:
            pass

    if not target_transcript:
        raise ValueError("No transcript tracks found for this YouTube video.")

    # Fetch raw cues
    cues = target_transcript.fetch()
    segments = []
    full_text_list = []

    for cue in cues:
        start_sec = float(cue.start)
        duration_sec = float(cue.duration)
        text = str(cue.text).replace("\n", " ").strip()
        if not text:
            continue
        
        segments.append({
            "start": start_sec,
            "end": start_sec + duration_sec,
            "duration": duration_sec,
            "timestamp": format_timestamp(start_sec),
            "text": text
        })
        full_text_list.append(text)

    return {
        "source": "youtube",
        "video_id": video_id,
        "language": target_transcript.language,
        "language_code": target_transcript.language_code,
        "is_generated": target_transcript.is_generated,
        "available_languages": available_langs,
        "total_segments": len(segments),
        "full_text": " ".join(full_text_list),
        "segments": segments
    }


def get_ytdlp_info_and_subs(url: str, preferred_lang: str = "") -> dict:
    """Use yt-dlp to extract metadata and subtitle tracks for Facebook, YouTube, etc."""
    import yt_dlp

    ydl_opts = {
        'skip_download': True,
        'writesubtitles': True,
        'writeautomaticsub': True,
        'quiet': True,
        'no_warnings': True,
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=False)
        title = info.get("title") or "ভিডিও"
        duration = info.get("duration") or 0
        thumbnail = info.get("thumbnail") or ""
        subtitles = info.get("subtitles") or {}
        auto_subtitles = info.get("automatic_captions") or {}

        # Look for subtitles
        all_subs = {**auto_subtitles, **subtitles}
        if not all_subs:
            return {
                "title": title,
                "duration": duration,
                "duration_formatted": format_timestamp(duration),
                "thumbnail": thumbnail,
                "has_captions": False,
                "message": "ভিডিওটিতে কোনো পূর্ব-রেকর্ডকৃত সাবটাইটেল বা ক্যাপশন পাওয়া যায়নি।"
            }

        # Check for matching lang
        chosen_lang = preferred_lang if preferred_lang in all_subs else next(iter(all_subs.keys()))
        tracks = all_subs[chosen_lang]
        
        return {
            "title": title,
            "duration": duration,
            "duration_formatted": format_timestamp(duration),
            "thumbnail": thumbnail,
            "has_captions": True,
            "language_code": chosen_lang,
            "tracks": tracks
        }


def main():
    parser = argparse.ArgumentParser(description="Extract video transcripts with timestamps.")
    parser.add_argument("--url", required=True, help="Video URL (YouTube or Facebook)")
    parser.add_argument("--lang", default="", help="Preferred language code (e.g. bn, en, ar)")
    args = parser.parse_args()

    url = args.url.strip()
    preferred_lang = args.lang.strip().lower()

    yt_id = extract_youtube_id(url)

    # 1. If YouTube video, try YouTube Transcript API first (fastest & cleanest timestamps)
    if yt_id:
        try:
            res = get_youtube_transcript(yt_id, preferred_lang)
            # Enrich title with yt-dlp if needed
            try:
                import yt_dlp
                with yt_dlp.YoutubeDL({'quiet': True, 'skip_download': True}) as ydl:
                    info = ydl.extract_info(f"https://www.youtube.com/watch?v={yt_id}", download=False)
                    res["title"] = info.get("title") or f"YouTube Video ({yt_id})"
                    res["duration"] = info.get("duration") or 0
                    res["duration_formatted"] = format_timestamp(res["duration"])
                    res["thumbnail"] = info.get("thumbnail") or f"https://img.youtube.com/vi/{yt_id}/hqdefault.jpg"
            except Exception:
                res["title"] = f"YouTube Video ({yt_id})"
                res["thumbnail"] = f"https://img.youtube.com/vi/{yt_id}/hqdefault.jpg"

            print(json.dumps({"ok": True, **res}, ensure_ascii=False))
            return
        except Exception as e:
            # Fall through to yt-dlp
            pass

    # 2. Try yt-dlp for Facebook or other sources
    try:
        ytdlp_res = get_ytdlp_info_and_subs(url, preferred_lang)
        print(json.dumps({"ok": True, **ytdlp_res}, ensure_ascii=False))
    except Exception as e:
        print(json.dumps({
            "ok": False,
            "error": str(e),
            "message": "ভিডিওটি প্রসেস করা সম্ভব হয়নি। লিংকটি সঠিক কিনা পরীক্ষা করুন।"
        }, ensure_ascii=False))


if __name__ == "__main__":
    main()
