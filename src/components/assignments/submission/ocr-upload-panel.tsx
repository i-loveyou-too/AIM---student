"use client";

import { useState, useRef } from "react";
import { Camera, X } from "lucide-react";
import type { OCRImage } from "@/types/assignments";
import { mockOCRImages } from "@/lib/mock-data/assignments-submission";

export function OCRUploadPanel() {
  const [images, setImages] = useState<OCRImage[]>(mockOCRImages);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAddImage = () => {
    const newId = `img-${Date.now()}`;
    const pageNum = 86 + images.length * 2;
    const newImg: OCRImage = {
      id: newId,
      name: `수학_p${pageNum}_${pageNum + 1}.jpg`,
      size: `${(Math.random() * 0.6 + 0.7).toFixed(1)} MB`,
      status: "uploading",
    };
    setImages((prev) => [...prev, newImg]);

    setTimeout(() => {
      setImages((prev) =>
        prev.map((img) => (img.id === newId ? { ...img, status: "processing" } : img)),
      );
    }, 900);

    setTimeout(() => {
      setImages((prev) =>
        prev.map((img) => (img.id === newId ? { ...img, status: "done" } : img)),
      );
    }, 2400);
  };

  const handleRemove = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* 대형 촬영 버튼 영역 */}
      <button
        onClick={handleAddImage}
        className="flex w-full flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-[#e5e7eb] bg-white py-10 transition active:scale-[0.98]"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#ff4c5b] shadow-[0_4px_16px_rgba(255,76,91,0.30)]">
          <Camera className="h-9 w-9 text-white" />
        </div>
        <div className="text-center">
          <p className="text-[15px] font-bold text-[#171717]">여기를 눌러 촬영하세요</p>
          <p className="mt-1 text-[12px] text-[#94a3b8]">문제지를 카메라로 찍어 업로드해요</p>
        </div>
      </button>

      {/* 업로드된 사진 가로 스크롤 */}
      {images.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f2] px-3 py-1 text-[12px] font-semibold text-[#ff4c5b]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff4c5b]" />
              {images.filter((i) => i.status === "done").length}장 업로드됨
            </span>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-1">
            {images.map((img) => (
              <div key={img.id} className="relative shrink-0">
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl bg-[#1a1a1a] shadow-sm">
                  {img.status === "uploading" || img.status === "processing" ? (
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                  ) : (
                    <Camera className="h-6 w-6 text-white/60" />
                  )}
                </div>
                {img.status === "done" && (
                  <button
                    onClick={() => handleRemove(img.id)}
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#1a1a1a] text-white"
                    aria-label="삭제"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <input ref={inputRef} type="file" accept="image/*" className="hidden" />
    </div>
  );
}
