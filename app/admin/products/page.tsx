"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Package } from "lucide-react";
import { useStore } from "@/contexts/StoreContext";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import type { Product } from "@/lib/products-data";

export default function AdminProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const handleSave = (product: Product) => {
    if (editing) {
      updateProduct(product);
    } else {
      addProduct(product);
    }
    setModalOpen(false);
  };

  const handleDelete = (productId: string) => {
    if (confirm("Delete this product?")) deleteProduct(productId);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-xl sm:text-2xl font-bold text-text-primary flex items-center gap-2">
            <Package className="h-5 w-5 sm:h-6 sm:w-6 text-accent-primary" /> Products Catalog
          </h1>
          <p className="text-xs text-text-secondary mt-0.5">
            Add, edit, or remove dairy products and colostrum inventory ({products.length} total products)
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex shrink-0 items-center gap-2 rounded-full bg-accent-primary px-5 py-2.5 text-sm font-bold tracking-wide text-text-on-accent transition-all hover:bg-button-hover hover:shadow-lg hover:-translate-y-0.5"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-bg-card shadow-[0_10px_30px_-15px_rgba(134,92,0,0.25)]">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-border-theme text-xs uppercase tracking-wider text-text-secondary">
              <th className="px-5 py-4 font-semibold">Product</th>
              <th className="px-5 py-4 font-semibold">Type</th>
              <th className="px-5 py-4 font-semibold">Price</th>
              <th className="px-5 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-border-theme/60 last:border-0">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="h-11 w-11 shrink-0 rounded-lg object-cover" />
                    ) : (
                      <div className={`h-11 w-11 shrink-0 rounded-lg bg-gradient-to-br ${product.imageColor}`} />
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-medium text-text-primary">{product.name}</p>
                      <p className="truncate text-xs text-text-secondary/70">{product.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-text-secondary">{product.category}</td>
                <td className="px-5 py-3 text-text-secondary">₹{product.price.toLocaleString("en-IN")}</td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => openEdit(product)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-bg-secondary hover:text-text-primary"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-accent-secondary/10 hover:text-accent-secondary"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={4} className="py-6 text-center text-text-secondary">
                  No products yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <ProductFormModal product={editing} onClose={() => setModalOpen(false)} onSave={handleSave} />
      )}
    </div>
  );
}
