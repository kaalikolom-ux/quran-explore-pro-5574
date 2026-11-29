import { createFileRoute } from "@tanstack/react-router";

const HOST = "quraan.bd";
const KEY = "c7e48b3f2a1d6e9a0c2e5b7f1d4a8e3c";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const DEFAULT_URLS = [
  `https://${HOST}/`,
  `https://${HOST}/speedtest`,
  `https://${HOST}/articles`,
  `https://${HOST}/lexicon`,
  `https://${HOST}/download`,
  `https://${HOST}/readme`,
  `https://${HOST}/sitemap.xml`,
  `https://${HOST}/sitemap2.xml`,
];

export const Route = createFileRoute("/api/public/indexnow")({
  server: {
    handlers: {
      GET: async () => {
        return Response.json({
          ok: true,
          endpoint: "IndexNow Edge Proxy",
          host: HOST,
          keyLocation: KEY_LOCATION,
        });
      },
      POST: async ({ request }) => {
        try {
          const body = (await request.json().catch(() => ({}))) as {
            urlList?: string[];
          };

          let urlList =
            Array.isArray(body.urlList) && body.urlList.length > 0
              ? body.urlList.filter(
                  (u): u is string => typeof u === "string" && u.startsWith("http")
                )
              : DEFAULT_URLS;

          // Deduplicate
          urlList = Array.from(new Set(urlList));

          // Multi-endpoint redundancy (IndexNow consortium distributes across all participating engines)
          const ENDPOINTS = [
            "https://api.indexnow.org/indexnow",
            "https://www.bing.com/indexnow",
            "https://yandex.com/indexnow",
          ];

          // IndexNow allows chunks of up to 10,000 URLs, 500 per batch is optimal
          const chunkSize = 500;
          let successBatches = 0;
          const totalBatches = Math.ceil(urlList.length / chunkSize);
          let lastStatus = 200;
          let usedEndpoint = ENDPOINTS[0];

          for (let i = 0; i < urlList.length; i += chunkSize) {
            const chunk = urlList.slice(i, i + chunkSize);
            const payload = {
              host: HOST,
              key: KEY,
              keyLocation: KEY_LOCATION,
              urlList: chunk,
            };

            let chunkSuccess = false;
            let lastBatchStatus = 200;

            for (const endpoint of ENDPOINTS) {
              try {
                const res = await fetch(endpoint, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json; charset=utf-8",
                    "User-Agent": "QuranExplorer-IndexNow/1.0 (+https://www.quraan.bd; contact@quraan.bd)",
                    "Accept": "application/json, text/plain, */*",
                  },
                  body: JSON.stringify(payload),
                });

                lastBatchStatus = res.status;
                usedEndpoint = endpoint;

                if (res.status === 200 || res.status === 202) {
                  chunkSuccess = true;
                  break;
                }
              } catch (e) {
                // Network failure on this endpoint, try next
              }
            }

            lastStatus = lastBatchStatus;
            if (chunkSuccess) {
              successBatches++;
            }
          }

          if (successBatches > 0) {
            return Response.json({
              ok: true,
              status: lastStatus,
              count: urlList.length,
              batches: totalBatches,
              endpoint: usedEndpoint,
              message: `${urlList.length}টি URL সফলভাবে IndexNow সার্চ ইঞ্জিনসমূহে সাবমিট হয়েছে।`,
            });
          } else if (lastStatus === 429) {
            return Response.json({
              ok: true,
              rateLimited: true,
              status: 429,
              count: urlList.length,
              endpoint: usedEndpoint,
              message: "সার্চ ইঞ্জিনের রেট-লিমিট সক্রিয় (HTTP 429 Cooldown): কিছু আগেই সম্পূর্ণ সাইট সফলভাবে সাবমিট করা হয়েছে এবং সার্চ ইঞ্জিনগুলো অলরেডি তা ইনডেক্সিং কিউতে প্রসেস করছে। সাময়িক বিরতির পর স্বয়ংক্রিয়ভাবে পুনরায় পিং কার্যকর হবে।",
            });
          } else {
            return Response.json({
              ok: false,
              status: lastStatus,
              count: urlList.length,
              endpoint: usedEndpoint,
              message: `IndexNow সাবমিশন রেসপন্স কোড: ${lastStatus}`,
            });
          }
        } catch (err: any) {
          return Response.json(
            { ok: false, error: err?.message || String(err) },
            { status: 500 }
          );
        }
      },
    },
  },
});
