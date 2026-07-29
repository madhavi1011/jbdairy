"use client";

import { useState } from "react";
import { FileText, Plus, Search, Edit2, Trash2 } from "lucide-react";

const INITIAL_ARTICLES = [
  { id: "b1", title: "Top 7 Benefits of Bovine Colostrum for Immunity", author: "Dr. Ankit Mehta", category: "Health & Wellness", date: "Jul 24, 2026", status: "Published" },
  { id: "b2", title: "Why First-Milking Colostrum Preserves 30%+ IgG", author: "Jay Bhavani Dairy Team", category: "Nutrition", date: "Jul 18, 2026", status: "Published" },
  { id: "b3", title: "How to Take Colostrum Powder Daily for Gut Health", author: "Nutrition Specialist", category: "Usage Guide", date: "Jul 10, 2026", status: "Draft" },
];

export default function AdminBlogPage() {
  const [articles, setArticles] = useState(INITIAL_ARTICLES);
  const [search, setSearch] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
            <FileText className="h-6 w-6 text-[#D4AF37]" /> Blog & Articles CMS
          </h2>
          <p className="text-xs text-[#8B5E3C]/70">Create, edit, and publish dairy wellness blog posts</p>
        </div>
        <button
          onClick={() => alert("Write article modal opened!")}
          className="inline-flex items-center gap-2 rounded-xl bg-[#8B5E3C] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#6D482F] transition-all"
        >
          <Plus className="h-4 w-4" /> Create New Article
        </button>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#8B5E3C]/15 space-y-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#8B5E3C]/50" />
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#8B5E3C]/20 pl-9 pr-4 py-2 text-xs outline-none focus:border-[#8B5E3C] bg-[#F8F4EC]/30"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F4EC] text-[#8B5E3C] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Article Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Publish Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8B5E3C]/10">
              {articles.map((art) => (
                <tr key={art.id} className="hover:bg-[#F8F4EC]/40">
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C]">{art.title}</td>
                  <td className="px-4 py-3.5 text-gray-700">{art.category}</td>
                  <td className="px-4 py-3.5 text-gray-700">{art.author}</td>
                  <td className="px-4 py-3.5 text-[#8B5E3C]/60">{art.date}</td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      art.status === "Published" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-[#F8F4EC] text-[#8B5E3C] border border-[#8B5E3C]/20"
                    }`}>
                      {art.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-2">
                    <button className="p-1 text-[#8B5E3C]/60 hover:text-[#8B5E3C]"><Edit2 className="h-4 w-4" /></button>
                    <button onClick={() => setArticles(articles.filter((a) => a.id !== art.id))} className="p-1 text-red-400 hover:text-red-600">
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
