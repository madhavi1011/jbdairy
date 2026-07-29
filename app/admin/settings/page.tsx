"use client";

import { useState } from "react";
import { useAdmin } from "@/contexts/AdminContext";
import { Settings } from "lucide-react";

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useAdmin();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <div>
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
          <Settings className="h-5 w-5 sm:h-6 sm:w-6 text-accent-primary" /> System Settings
        </h1>
        <p className="text-xs text-text-secondary mt-0.5">Configure store information, currency, contact details, and general settings</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-2xl bg-bg-card p-6 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]"
      >
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-text-secondary">Store Name</label>
        <input
          value={form.storeName}
          onChange={(e) => setForm({ ...form, storeName: e.target.value })}
          className="rounded-xl border border-border-theme px-4 py-2.5 text-sm outline-none focus:border-accent-secondary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-text-secondary">Contact Email</label>
        <input
          type="email"
          value={form.contactEmail}
          onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
          className="rounded-xl border border-border-theme px-4 py-2.5 text-sm outline-none focus:border-accent-secondary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-text-secondary">Contact Phone</label>
        <input
          value={form.contactPhone}
          onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
          className="rounded-xl border border-border-theme px-4 py-2.5 text-sm outline-none focus:border-accent-secondary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-widest text-text-secondary">Address</label>
        <input
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="rounded-xl border border-border-theme px-4 py-2.5 text-sm outline-none focus:border-accent-secondary"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="rounded-full bg-accent-primary px-6 py-2.5 text-sm font-bold tracking-wide text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
        >
          Save Changes
        </button>
        {saved && <span className="text-sm font-semibold text-accent-secondary">Saved.</span>}
      </div>
      </form>
    </div>
  );
}
