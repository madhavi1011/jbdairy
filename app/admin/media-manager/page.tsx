"use client";

import { FolderKanban, Upload, Image as ImageIcon } from "lucide-react";

export default function AdminMediaManagerPage() {
  const mediaFiles = [
    { title: "colostrum-jar-250g.png", size: "1.2 MB", type: "PNG Image" },
    { title: "a2-ghee-glass-jar.jpg", size: "2.4 MB", type: "JPEG Image" },
    { title: "lab-test-certificate-2026.pdf", size: "850 KB", type: "PDF Document" },
    { title: "hero-banner-desktop.webp", size: "1.5 MB", type: "WebP Image" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
            <FolderKanban className="h-6 w-6 text-[#D4AF37]" /> Media Library Manager
          </h2>
          <p className="text-xs text-[#8B5E3C]/70">Upload and organize product images, lab certificates, and media assets</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-[#8B5E3C] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#6D482F]">
          <Upload className="h-4 w-4" /> Upload Media Asset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {mediaFiles.map((m, i) => (
          <div key={i} className="rounded-2xl bg-white p-4 shadow-sm border border-[#8B5E3C]/15 space-y-2">
            <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F8F4EC] text-[#8B5E3C]">
              <ImageIcon className="h-8 w-8" />
            </div>
            <p className="font-bold text-xs text-[#8B5E3C] truncate">{m.title}</p>
            <p className="text-[10px] text-[#8B5E3C]/60">{m.type} • {m.size}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
