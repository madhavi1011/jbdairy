"use client";

import { useState, useEffect, useRef } from "react";
import { X, ImagePlus, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/lib/products-data";
import { CATEGORIES } from "@/lib/products-data";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const EMPTY_FORM = {
  name: "",
  slug: "",
  slugTouched: false,
  tagline: "",
  shopBenefit: "",
  description: "",
  whyYoullLoveIt: "",
  price: "",
  category: CATEGORIES[0],
  imageColor: "from-[#F2EBDD] to-[#CC7722]/15",
  image: "",
  featured: false,
  soldOut: false,
};

export function ProductFormModal({
  product,
  onClose,
  onSave,
}: {
  product: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        slug: product.slug ?? slugify(product.name),
        slugTouched: true,
        tagline: product.tagline ?? "",
        shopBenefit: product.shopBenefit ?? "",
        description: product.description,
        whyYoullLoveIt: (product.whyYoullLoveIt ?? []).join("\n"),
        price: String(product.price),
        category: product.category,
        imageColor: product.imageColor,
        image: product.image ?? "",
        featured: product.featured ?? false,
        soldOut: product.soldOut ?? false,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [product]);

  const handleNameChange = (name: string) => {
    setForm((f) => ({
      ...f,
      name,
      slug: f.slugTouched ? f.slug : slugify(name),
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result as string }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const saved: Product = {
      id: product?.id ?? `p${Date.now()}`,
      name: form.name,
      slug: form.slug || slugify(form.name),
      tagline: form.tagline || undefined,
      shopBenefit: form.shopBenefit || undefined,
      description: form.description,
      whyYoullLoveIt: form.whyYoullLoveIt
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      price: Number(form.price) || 0,
      category: form.category,
      imageColor: form.imageColor,
      image: form.image || undefined,
      isNew: product?.isNew,
      featured: form.featured,
      soldOut: form.soldOut,
      rating: product?.rating ?? 5,
      reviews: product?.reviews ?? 0,
      ingredients: product?.ingredients ?? [],
    };
    onSave(saved);
  };

  const labelClass = "mb-1.5 block text-[10px] font-bold tracking-widest text-text-secondary uppercase";
  const inputClass =
    "h-11 w-full rounded-2xl border border-border-theme px-4 text-sm text-text-primary outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-umber/40 p-4">
      <div className="flex w-full max-w-md max-h-[90vh] flex-col rounded-3xl bg-bg-card shadow-2xl">
        <div className="flex items-center justify-between px-6 pt-6">
          <h2 className="font-heading text-xl font-semibold text-text-primary">
            {product ? "Edit Product" : "Add Product"}
          </h2>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary hover:bg-bg-secondary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 overflow-y-auto px-6 pb-6 pt-5">
          <div>
            <label className={labelClass}>Image</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`relative flex aspect-square w-40 mx-auto items-center justify-center overflow-hidden rounded-2xl border border-dashed transition-all ${
                form.image
                  ? "border-transparent"
                  : "border-border-theme text-text-secondary hover:border-accent-secondary hover:text-accent-secondary"
              }`}
            >
              {form.image ? (
                <>
                  <img src={form.image} alt="Product preview" className="h-full w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center bg-umber/0 text-xs font-semibold text-transparent transition-all hover:bg-umber/60 hover:text-text-on-accent">
                    Change image
                  </span>
                </>
              ) : (
                <span className="flex flex-col items-center gap-1.5 text-xs font-medium">
                  <ImagePlus className="h-5 w-5" />
                  Upload image
                </span>
              )}
            </button>
          </div>

          <div>
            <label className={labelClass}>Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className={labelClass}>Slug (URL)</label>
              <input
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: slugify(e.target.value), slugTouched: true })}
                placeholder="auto-from-name"
                className={inputClass}
              />
            </div>
            <div className="flex-1">
              <label className={labelClass}>Price (₹)</label>
              <input
                required
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Tagline</label>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="Short line"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Shop Benefit (1 line)</label>
            <input
              value={form.shopBenefit}
              onChange={(e) => setForm({ ...form, shopBenefit: e.target.value })}
              placeholder="Shown on shop card"
              className={inputClass}
            />
          </div>

          <div className="relative z-20">
            <label className={labelClass}>Category</label>
            <div
              onClick={() => setCategoryOpen(!categoryOpen)}
              className={`${inputClass} flex cursor-pointer items-center justify-between bg-transparent`}
            >
              <span className="text-text-primary">{form.category || "Select category"}</span>
              <ChevronDown className="h-4 w-4 text-text-secondary" />
            </div>
            
            <AnimatePresence>
              {categoryOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setCategoryOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                    className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-border-theme bg-bg-card shadow-[0_10px_40px_-10px_rgba(134,92,0,0.15)]"
                  >
                    {CATEGORIES.map((c) => (
                      <div
                        key={c}
                        onClick={() => {
                          setForm({ ...form, category: c });
                          setCategoryOpen(false);
                        }}
                        className={`cursor-pointer px-4 py-3 text-sm transition-colors hover:bg-accent-secondary/10 hover:text-accent-secondary ${
                          form.category === c ? "bg-accent-secondary/5 font-semibold text-accent-secondary" : "text-text-primary"
                        }`}
                      >
                        {c}
                      </div>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="h-20 w-full resize-none rounded-2xl border border-border-theme px-4 py-3 text-sm text-text-primary outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary"
            />
          </div>

          <div>
            <label className={labelClass}>Why You&apos;ll Love It (one point per line)</label>
            <textarea
              value={form.whyYoullLoveIt}
              onChange={(e) => setForm({ ...form, whyYoullLoveIt: e.target.value })}
              placeholder={"Fresh, unadulterated milk\nDelivered daily to your door"}
              className="h-20 w-full resize-none rounded-2xl border border-border-theme px-4 py-3 text-sm text-text-primary outline-none focus:border-accent-secondary focus:ring-1 focus:ring-accent-secondary"
            />
          </div>

          <label className="flex items-center gap-2.5 rounded-2xl border border-border-theme px-4 py-3 text-sm text-text-primary">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="h-4 w-4 accent-accent-primary"
            />
            Show on homepage (featured sections)
          </label>

          <label className="flex items-center gap-2.5 rounded-2xl border border-dashed border-accent-secondary/40 bg-accent-secondary/10 px-4 py-3 text-sm font-medium text-accent-secondary">
            <input
              type="checkbox"
              checked={form.soldOut}
              onChange={(e) => setForm({ ...form, soldOut: e.target.checked })}
              className="h-4 w-4 accent-accent-secondary"
            />
            Mark as Sold Out (hides Add to Cart, shows badge on storefront)
          </label>

          <button
            type="submit"
            className="mt-2 h-12 w-full shrink-0 rounded-full bg-accent-primary text-sm font-bold tracking-widest text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
          >
            {product ? "SAVE CHANGES" : "ADD PRODUCT"}
          </button>
        </form>
      </div>
    </div>
  );
}
