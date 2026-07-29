"use client";

import { useState } from "react";
import { FolderTree, Plus, Search, Edit2, Trash2, CheckCircle2 } from "lucide-react";

const INITIAL_CATEGORIES = [
  { id: "c1", name: "Colostrum Powder", slug: "colostrum-powder", itemCount: 4, status: "Active" },
  { id: "c2", name: "Pure A2 Ghee", slug: "pure-a2-ghee", itemCount: 3, status: "Active" },
  { id: "c3", name: "Fresh Dairy Sweets", slug: "fresh-dairy-sweets", itemCount: 6, status: "Active" },
  { id: "c4", name: "Flavored Milk & Shakes", slug: "flavored-milk", itemCount: 5, status: "Active" },
  { id: "c5", name: "Organic Immunity Bundles", slug: "immunity-bundles", itemCount: 2, status: "Active" },
];

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newSlug, setNewSlug] = useState("");

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.slug.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    const cat = {
      id: `c-${Date.now()}`,
      name: newName,
      slug: newSlug || newName.toLowerCase().replace(/\s+/g, "-"),
      itemCount: 0,
      status: "Active",
    };
    setCategories([...categories, cat]);
    setNewName("");
    setNewSlug("");
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
            <FolderTree className="h-5 w-5 sm:h-6 sm:w-6 text-[#D4AF37]" /> Categories Management
          </h1>
          <p className="text-xs text-[#8B5E3C]/70 mt-0.5">Organize and manage store product categories</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#8B5E3C] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#6D482F] transition-all shrink-0"
        >
          <Plus className="h-4 w-4" /> Add New Category
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="rounded-2xl bg-white p-6 shadow-sm border border-[#8B5E3C]/20 space-y-4">
          <h3 className="font-bold text-sm text-[#8B5E3C]">Create New Category</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-[#8B5E3C] block mb-1">Category Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Organic Cheese"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full rounded-xl border border-[#8B5E3C]/20 px-4 py-2 text-xs outline-none focus:border-[#8B5E3C] bg-[#F8F4EC]/30"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#8B5E3C] block mb-1">Slug</label>
              <input
                type="text"
                placeholder="organic-cheese"
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                className="w-full rounded-xl border border-[#8B5E3C]/20 px-4 py-2 text-xs outline-none focus:border-[#8B5E3C] bg-[#F8F4EC]/30"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded-xl px-4 py-2 text-xs font-bold text-gray-500 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#8B5E3C] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#6D482F]"
            >
              Save Category
            </button>
          </div>
        </form>
      )}

      <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#8B5E3C]/15 space-y-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#8B5E3C]/50" />
          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#8B5E3C]/20 pl-9 pr-4 py-2 text-xs outline-none focus:border-[#8B5E3C] bg-[#F8F4EC]/30"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F4EC] text-[#8B5E3C] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Category Name</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Item Count</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8B5E3C]/10">
              {filtered.map((cat) => (
                <tr key={cat.id} className="hover:bg-[#F8F4EC]/40">
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C]">{cat.name}</td>
                  <td className="px-4 py-3.5 text-[#8B5E3C]/70 font-mono text-[11px]">{cat.slug}</td>
                  <td className="px-4 py-3.5 font-medium text-gray-700">{cat.itemCount} Products</td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="h-3 w-3" /> {cat.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-2">
                    <button className="p-1 text-[#8B5E3C]/60 hover:text-[#8B5E3C]"><Edit2 className="h-4 w-4" /></button>
                    <button
                      onClick={() => setCategories(categories.filter((c) => c.id !== cat.id))}
                      className="p-1 text-red-400 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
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
