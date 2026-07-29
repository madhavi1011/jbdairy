"use client";

import { FileSpreadsheet, Download } from "lucide-react";

export default function AdminReportsPage() {
  const reports = [
    { title: "July 2026 Sales & Revenue Statement", period: "Jul 1 - Jul 28, 2026", size: "2.4 MB PDF" },
    { title: "Bovine Colostrum Inventory Audit Report", period: "Q2 2026", size: "1.8 MB CSV" },
    { title: "GST Tax Breakdown & Filing Summary", period: "Q1 - Q2 2026", size: "3.1 MB Excel" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <FileSpreadsheet className="h-6 w-6 text-[#D4AF37]" /> Sales & Revenue Reports
        </h2>
        <p className="text-xs text-[#8B5E3C]/70">Download downloadable CSV, Excel, and PDF financial statements</p>
      </div>

      <div className="space-y-4">
        {reports.map((rep, index) => (
          <div key={index} className="rounded-2xl bg-white p-5 shadow-sm border border-[#8B5E3C]/15 flex items-center justify-between">
            <div>
              <h3 className="font-heading text-base font-bold text-[#8B5E3C]">{rep.title}</h3>
              <p className="text-xs text-[#8B5E3C]/70">{rep.period} • {rep.size}</p>
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B5E3C] px-4 py-2 text-xs font-bold text-white hover:bg-[#6D482F] shadow-sm">
              <Download className="h-4 w-4" /> Export Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
