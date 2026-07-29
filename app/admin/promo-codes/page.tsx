"use client";

import { useState } from "react";
import { Power, Trash2, Tag } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";
import type { PromoType } from "@/lib/admin-data";

const EMPTY_FORM = {
  code: "",
  type: "percent" as PromoType,
  discount: "",
  minOrder: "",
  maxDiscount: "",
  usageLimit: "",
  expiry: "",
};

const generateCode = () => `JBD${Math.floor(1000 + Math.random() * 9000)}`;

export default function AdminPromoCodesPage() {
  const { promoCodes, addPromoCode, togglePromoCode, deletePromoCode } = useAdmin();
  const [form, setForm] = useState(EMPTY_FORM);

  const handleGenerate = () => setForm((f) => ({ ...f, code: generateCode() }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.discount) return;
    addPromoCode({
      code: form.code.toUpperCase(),
      type: form.type,
      discount: Number(form.discount),
      minOrder: form.minOrder ? Number(form.minOrder) : undefined,
      maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : undefined,
      usageLimit: form.usageLimit ? Number(form.usageLimit) : undefined,
      usedCount: 0,
      expiry: form.expiry || undefined,
      active: true,
    });
    setForm(EMPTY_FORM);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this promo code?")) deletePromoCode(id);
  };

  const labelClass = "mb-1.5 block text-[10px] font-bold tracking-widest text-text-secondary uppercase";
  const inputClass =
    "h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary";

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
          <Tag className="h-5 w-5 sm:h-6 sm:w-6 text-accent-primary" /> Coupons & Discounts
        </h1>
        <p className="text-xs text-text-secondary mt-0.5">Create and manage promo codes and checkout discounts</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-2xl bg-bg-card p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Code</label>
            <div className="flex gap-2">
              <input
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                placeholder="WELCOME10"
                className={inputClass}
              />
              <button
                type="button"
                onClick={handleGenerate}
                className="h-11 shrink-0 rounded-2xl bg-bg-secondary px-4 text-xs font-bold tracking-wide text-text-primary transition-colors hover:bg-border-theme"
              >
                Generate
              </button>
            </div>
          </div>

          <div>
            <label className={labelClass}>Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as PromoType })}
              className={inputClass}
            >
              <option value="percent">Percent (%)</option>
              <option value="flat">Flat (₹)</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Discount {form.type === "percent" ? "%" : "₹"}</label>
            <input
              type="number"
              min="0"
              value={form.discount}
              onChange={(e) => setForm({ ...form, discount: e.target.value })}
              placeholder="10"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Min Order ₹ (optional)</label>
            <input
              type="number"
              min="0"
              value={form.minOrder}
              onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
              placeholder="0"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Max Discount ₹ (optional)</label>
            <input
              type="number"
              min="0"
              value={form.maxDiscount}
              onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
              placeholder="cap"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Usage Limit (optional)</label>
            <input
              type="number"
              min="0"
              value={form.usageLimit}
              onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
              placeholder="unlimited"
              className={inputClass}
            />
          </div>
        </div>

        <div className="sm:w-1/3">
          <label className={labelClass}>Expires (optional)</label>
          <input
            type="date"
            value={form.expiry}
            onChange={(e) => setForm({ ...form, expiry: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-full bg-accent-primary px-6 py-2.5 text-sm font-bold tracking-wide text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
          >
            <Tag className="h-4 w-4" />
            Create Code
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-2xl bg-bg-card shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead>
            <tr className="border-b border-border-theme text-xs uppercase tracking-wider text-text-secondary">
              <th className="px-5 py-4 font-semibold">Code</th>
              <th className="px-5 py-4 font-semibold">Discount</th>
              <th className="px-5 py-4 font-semibold">Min Order</th>
              <th className="px-5 py-4 font-semibold">Used</th>
              <th className="px-5 py-4 font-semibold">Expires</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {promoCodes.map((promo) => (
              <tr key={promo.id} className="border-b border-border-theme/60 last:border-0">
                <td className="px-5 py-3">
                  <span className="flex items-center gap-1.5 font-medium text-text-primary">
                    <Tag className="h-3.5 w-3.5 text-accent-secondary" />
                    {promo.code}
                  </span>
                </td>
                <td className="px-5 py-3 text-text-secondary">
                  {promo.type === "percent" ? `${promo.discount}%` : `₹${promo.discount}`}
                </td>
                <td className="px-5 py-3 text-text-secondary">{promo.minOrder ? `₹${promo.minOrder}` : "—"}</td>
                <td className="px-5 py-3 text-text-secondary">
                  {promo.usedCount} / {promo.usageLimit ?? "∞"}
                </td>
                <td className="px-5 py-3 text-text-secondary">{promo.expiry ?? "—"}</td>
                <td className="px-5 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
                      promo.active
                        ? "bg-accent-primary text-text-on-accent"
                        : "bg-bg-secondary text-text-secondary border border-dashed border-border-theme italic"
                    }`}
                  >
                    {promo.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => togglePromoCode(promo.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
                      aria-label="Toggle active"
                    >
                      <Power className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(promo.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-accent-secondary/10 hover:text-accent-secondary"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {promoCodes.length === 0 && (
              <tr>
                <td colSpan={7} className="py-6 text-center text-text-secondary">
                  No promo codes yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
