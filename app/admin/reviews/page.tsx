"use client";

import { useState } from "react";
import { Star, Pencil, Trash2, Plus } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";
import { useStore } from "@/contexts/StoreContext";
import type { Review } from "@/lib/admin-data";

const EMPTY_FORM = {
  showOn: "Homepage",
  rating: 5,
  author: "",
  role: "",
  reviewText: "",
};

export default function AdminReviewsPage() {
  const { reviews, addReview, updateReview, deleteReview } = useAdmin();
  const { products } = useStore();
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);

  const showOnOptions = ["Homepage", ...products.map((p) => p.name)];

  const handleEdit = (review: Review) => {
    setEditingId(review.id);
    setForm({
      showOn: review.showOn,
      rating: review.rating,
      author: review.author,
      role: review.role ?? "",
      reviewText: review.reviewText,
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this review?")) deleteReview(id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.author || !form.reviewText) return;

    if (editingId) {
      updateReview({
        id: editingId,
        showOn: form.showOn,
        rating: form.rating,
        author: form.author,
        role: form.role || undefined,
        reviewText: form.reviewText,
        date: reviews.find((r) => r.id === editingId)?.date ?? new Date().toISOString().slice(0, 10),
      });
    } else {
      addReview({
        showOn: form.showOn,
        rating: form.rating,
        author: form.author,
        role: form.role || undefined,
        reviewText: form.reviewText,
        date: new Date().toISOString().slice(0, 10),
      });
    }
    handleCancelEdit();
  };

  const labelClass = "mb-1.5 block text-[10px] font-bold tracking-widest text-text-secondary uppercase";
  const inputClass =
    "h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary";

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
          <Star className="h-5 w-5 sm:h-6 sm:w-6 text-accent-primary" /> Product Reviews
        </h1>
        <p className="text-xs text-text-secondary mt-0.5">Moderate and manage customer product ratings and reviews</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 rounded-2xl bg-bg-card p-5 shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Show On</label>
            <select
              value={form.showOn}
              onChange={(e) => setForm({ ...form, showOn: e.target.value })}
              className={inputClass}
            >
              {showOnOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Stars</label>
            <div className="flex h-11 items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setForm({ ...form, rating: n })}
                  aria-label={`${n} star`}
                >
                  <Star
                    className={`h-5 w-5 transition-colors ${
                      n <= form.rating ? "fill-accent-primary text-accent-primary" : "text-border-theme"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-1 text-xs font-medium text-text-secondary">{form.rating}/5</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Author</label>
            <input
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
              placeholder="Dr. Ananya Iyer"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Role / Subtitle (optional)</label>
            <input
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              placeholder="Regular Customer"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Review Text</label>
          <textarea
            value={form.reviewText}
            onChange={(e) => setForm({ ...form, reviewText: e.target.value })}
            placeholder="Gentle, creamy texture and the taste is amazing..."
            className="h-24 w-full resize-none rounded-2xl border border-border-theme px-4 py-3 text-sm text-text-primary outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary"
          />
        </div>

        <div className="flex justify-end gap-3">
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="rounded-full px-6 py-2.5 text-sm font-bold tracking-wide text-text-secondary transition-colors hover:bg-bg-secondary"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="flex items-center gap-2 rounded-full bg-accent-primary px-6 py-2.5 text-sm font-bold tracking-wide text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
          >
            <Plus className="h-4 w-4" />
            {editingId ? "Update Review" : "Add Review"}
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-2xl bg-bg-card shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-border-theme text-xs uppercase tracking-wider text-text-secondary">
              <th className="px-5 py-4 font-semibold">Shown On</th>
              <th className="px-5 py-4 font-semibold">Stars</th>
              <th className="px-5 py-4 font-semibold">Author</th>
              <th className="px-5 py-4 font-semibold">Review</th>
              <th className="px-5 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review.id} className="border-b border-border-theme/60 last:border-0">
                <td className="px-5 py-3 text-text-secondary">{review.showOn}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-0.5 text-accent-primary">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? "fill-current" : "text-border-theme"}`} />
                    ))}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <p className="font-medium text-text-primary">{review.author}</p>
                  {review.role && <p className="text-xs text-text-secondary">{review.role}</p>}
                </td>
                <td className="max-w-[320px] px-5 py-3 text-text-secondary">
                  <p className="h-9 overflow-hidden leading-[1.125rem]">{review.reviewText}</p>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => handleEdit(review)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
                      aria-label="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(review.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-accent-secondary/10 hover:text-accent-secondary"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {reviews.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-text-secondary">
                  No reviews yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
