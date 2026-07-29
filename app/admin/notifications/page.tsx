"use client";

import { Bell, CheckCircle2, AlertTriangle, Info } from "lucide-react";

export default function AdminNotificationsPage() {
  const notifs = [
    { title: "New High Value Order #JBD-8921", time: "10 mins ago", type: "success", text: "Customer Ramesh Kumar placed order worth ₹4,990 for Colostrum 1kg Tub." },
    { title: "Low Stock Warning: 1kg Family Tub", time: "1 hour ago", type: "warning", text: "Stock fell below reorder threshold (8 units remaining)." },
    { title: "System Backup Completed", time: "5 hours ago", type: "info", text: "Daily database cloud backup completed cleanly." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <Bell className="h-6 w-6 text-[#D4AF37]" /> System Notifications & Push Alerts
        </h2>
        <p className="text-xs text-[#8B5E3C]/70">Live operational events, low stock triggers, and order alerts</p>
      </div>

      <div className="space-y-3">
        {notifs.map((n, i) => (
          <div key={i} className="rounded-2xl bg-white p-5 shadow-sm border border-[#8B5E3C]/15 flex items-start gap-4">
            {n.type === "success" && <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />}
            {n.type === "warning" && <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />}
            {n.type === "info" && <Info className="h-6 w-6 text-[#8B5E3C] shrink-0 mt-0.5" />}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm text-[#8B5E3C]">{n.title}</h3>
                <span className="text-[10px] text-[#8B5E3C]/50 font-medium">{n.time}</span>
              </div>
              <p className="text-xs text-gray-700 mt-1">{n.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
