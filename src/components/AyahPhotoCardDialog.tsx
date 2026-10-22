import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { AyahPhotoCardGenerator } from "./AyahPhotoCardGenerator";
import type { QuranAyah } from "@/routes/surah.$id";

export interface AyahPhotoCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  surahId?: number;
  initialAyah?: number;
  initialToAyah?: number;
  ayahsData?: QuranAyah[];
}

export function AyahPhotoCardDialog({
  open,
  onOpenChange,
  surahId = 4,
  initialAyah = 142,
  initialToAyah,
  ayahsData,
}: AyahPhotoCardDialogProps) {
  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[1400px] w-[98vw] max-h-[96vh] overflow-y-auto p-2 sm:p-5 md:p-6 bg-card border-border shadow-2xl rounded-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>কুরআন আয়াত ফটোকার্ড পপ-আপ</DialogTitle>
          <DialogDescription>
            আয়াত নির্বাচন করুন এবং কাস্টমাইজেশন টিক মার্ক দিয়ে চমৎকার ফটোকার্ড তৈরি ও ডাউনলোড করুন।
          </DialogDescription>
        </DialogHeader>

        <AyahPhotoCardGenerator
          initialSurah={surahId}
          initialAyah={initialAyah}
          initialToAyah={initialToAyah || initialAyah}
          initialAyahsData={ayahsData}
          onClose={() => onOpenChange(false)}
          isDialogMode={true}
        />
      </DialogContent>
    </Dialog>
  );
}
