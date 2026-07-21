"use client";

import { useState } from "react";
import { useAdmin } from "@/contexts/AdminContext";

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
    <form
      onSubmit={handleSubmit}
      className="flex max-w-xl flex-col gap-4 rounded-2xl bg-bg-card p-6 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]"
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
  );
}
