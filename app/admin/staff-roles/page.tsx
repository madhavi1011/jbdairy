"use client";

import { ShieldCheck, Plus, CheckCircle2 } from "lucide-react";

export default function AdminStaffRolesPage() {
  const staff = [
    { name: "Sharad Kumar", role: "Super Administrator", email: "admin@jaybhavanidairy.com", status: "Active" },
    { name: "Rajesh Patel", role: "Inventory & Dispatch Manager", email: "inventory@jaybhavanidairy.com", status: "Active" },
    { name: "Pooja Sharma", role: "Customer Support Lead", email: "support@jaybhavanidairy.com", status: "Active" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-[#D4AF37]" /> Staff Roles & Access Control
          </h2>
          <p className="text-xs text-[#8B5E3C]/70">Manage admin portal team members and role-based permissions</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl bg-[#8B5E3C] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#6D482F]">
          <Plus className="h-4 w-4" /> Add Staff Member
        </button>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#8B5E3C]/15">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F4EC] text-[#8B5E3C] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Staff Name</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Email Address</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8B5E3C]/10">
              {staff.map((s, i) => (
                <tr key={i} className="hover:bg-[#F8F4EC]/40">
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C]">{s.name}</td>
                  <td className="px-4 py-3.5 text-[#8B5E3C] font-bold bg-[#F8F4EC]/60 rounded-lg">{s.role}</td>
                  <td className="px-4 py-3.5 font-mono text-[#8B5E3C]/70 text-[11px]">{s.email}</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="h-3 w-3" /> {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
