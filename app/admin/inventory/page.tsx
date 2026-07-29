"use client";

import { useState } from "react";
import { Boxes, Search, AlertTriangle, CheckCircle2 } from "lucide-react";

const INITIAL_INVENTORY = [
  { id: "inv-1", name: "Jay Bhavani Pure Colostrum Powder 250g", sku: "JBD-COL-250", stock: 85, reorderLevel: 20, status: "In Stock" },
  { id: "inv-2", name: "Jay Bhavani Pure Colostrum Powder 500g", sku: "JBD-COL-500", stock: 42, reorderLevel: 15, status: "In Stock" },
  { id: "inv-3", name: "Jay Bhavani Pure Colostrum Powder 1kg", sku: "JBD-COL-1KG", stock: 8, reorderLevel: 10, status: "Low Stock" },
  { id: "inv-4", name: "A2 Gir Cow Desi Ghee 500ml Glass Jar", sku: "JBD-GHEE-500", stock: 120, reorderLevel: 25, status: "In Stock" },
  { id: "inv-5", name: "Pure Buffalo Ghee 1L Tub", sku: "JBD-GHEE-1L", stock: 0, reorderLevel: 15, status: "Out of Stock" },
];

export default function AdminInventoryPage() {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [search, setSearch] = useState("");

  const filtered = inventory.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) || item.sku.toLowerCase().includes(search.toLowerCase())
  );

  const updateStock = (id: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stock + delta);
          let newStatus = "In Stock";
          if (newStock === 0) newStatus = "Out of Stock";
          else if (newStock <= item.reorderLevel) newStatus = "Low Stock";
          return { ...item, stock: newStock, status: newStatus };
        }
        return item;
      })
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#8B5E3C] flex items-center gap-2">
          <Boxes className="h-5 w-5 sm:h-6 sm:w-6 text-[#D4AF37]" /> Inventory & Stock Control
        </h1>
        <p className="text-xs text-[#8B5E3C]/70 mt-0.5">Monitor product stock levels, SKUs, and reorder warnings</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-3 sm:p-5 shadow-sm border border-[#8B5E3C]/15">
          <p className="text-[10px] sm:text-xs font-bold text-[#8B5E3C] uppercase tracking-wider">Total Items in Stock</p>
          <p className="font-heading text-xl sm:text-3xl font-bold text-[#8B5E3C] mt-1">
            {inventory.reduce((acc, curr) => acc + curr.stock, 0)} Units
          </p>
        </div>
        <div className="rounded-2xl bg-white p-3 sm:p-5 shadow-sm border border-amber-200 bg-amber-50/40">
          <p className="text-[10px] sm:text-xs font-bold text-amber-800 uppercase tracking-wider">Low Stock Alerts</p>
          <p className="font-heading text-xl sm:text-3xl font-bold text-amber-900 mt-1">
            {inventory.filter((i) => i.status === "Low Stock").length} Products
          </p>
        </div>
        <div className="rounded-2xl bg-white p-3 sm:p-5 shadow-sm border border-red-200 bg-red-50/40">
          <p className="text-[10px] sm:text-xs font-bold text-red-800 uppercase tracking-wider">Out of Stock</p>
          <p className="font-heading text-xl sm:text-3xl font-bold text-red-900 mt-1">
            {inventory.filter((i) => i.status === "Out of Stock").length} Products
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#8B5E3C]/15 space-y-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#8B5E3C]/50" />
          <input
            type="text"
            placeholder="Search SKU or product name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#8B5E3C]/20 pl-9 pr-4 py-2 text-xs outline-none focus:border-[#8B5E3C] bg-[#F8F4EC]/30"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8F4EC] text-[#8B5E3C] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Product Name</th>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Stock Count</th>
                <th className="px-4 py-3">Reorder Threshold</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Adjust Stock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#8B5E3C]/10">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#F8F4EC]/40">
                  <td className="px-4 py-3.5 font-bold text-[#8B5E3C]">{item.name}</td>
                  <td className="px-4 py-3.5 font-mono text-[#8B5E3C]/70 text-[11px]">{item.sku}</td>
                  <td className="px-4 py-3.5 font-bold text-base text-gray-900">{item.stock}</td>
                  <td className="px-4 py-3.5 text-gray-600">{item.reorderLevel} units</td>
                  <td className="px-4 py-3.5">
                    {item.status === "In Stock" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" /> In Stock
                      </span>
                    )}
                    {item.status === "Low Stock" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200">
                        <AlertTriangle className="h-3 w-3" /> Low Stock
                      </span>
                    )}
                    {item.status === "Out of Stock" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-red-700 border border-red-200">
                        Out of Stock
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-1">
                    <button
                      onClick={() => updateStock(item.id, -10)}
                      className="rounded-lg bg-[#F8F4EC] px-2.5 py-1 text-xs font-bold text-[#8B5E3C] hover:bg-[#8B5E3C]/20 border border-[#8B5E3C]/20"
                    >
                      -10
                    </button>
                    <button
                      onClick={() => updateStock(item.id, 10)}
                      className="rounded-lg bg-[#8B5E3C] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#6D482F]"
                    >
                      +10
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
