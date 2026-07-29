"use client";

import { Mail, Edit2 } from "lucide-react";

export default function AdminEmailTemplatesPage() {
  const templates = [
    { title: "Order Confirmation Email", subject: "Order Received - Jay Bhavani Dairy #{{order_id}}", trigger: "On Order Placement" },
    { title: "Dispatch & Tracking Notification", subject: "Your Dairy Order is Shipped! 🚚", trigger: "On Courier Dispatch" },
    { title: "Newsletter Welcome Email", subject: "Welcome to Jay Bhavani Dairy Pure Wellness", trigger: "On Newsletter Subscription" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <Mail className="h-6 w-6 text-[#D4AF37]" /> Email Templates Manager
        </h2>
        <p className="text-xs text-[#8B5E3C]/70">Customize automated transactional customer emails and newsletters</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map((t, i) => (
          <div key={i} className="rounded-2xl bg-white p-6 shadow-sm border border-[#8B5E3C]/15 space-y-3">
            <h3 className="font-heading text-base font-bold text-[#8B5E3C]">{t.title}</h3>
            <p className="text-xs font-mono text-[#8B5E3C] bg-[#F8F4EC] p-2.5 rounded-xl border border-[#8B5E3C]/10">{t.subject}</p>
            <p className="text-[11px] text-[#8B5E3C] font-semibold">Trigger: {t.trigger}</p>
            <div className="pt-3 flex justify-end gap-2 border-t border-[#8B5E3C]/10">
              <button className="p-1.5 text-[#8B5E3C]/60 hover:text-[#8B5E3C]"><Edit2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
