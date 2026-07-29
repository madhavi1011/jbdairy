import type { Metadata } from "next";
import { Suspense } from "react";
import { Products } from "@/components/colostrum/Products";

export const metadata: Metadata = {
  title: "Products | Jay Bhavani Dairy",
  description: "Shop our range of premium Cow Colostrum Milk, Powder, and Traditional Sweets.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--cp-bg)] flex items-center justify-center p-12">
        <div className="text-center font-heading text-xl text-[var(--cp-secondary)] opacity-70">
          Loading Jay Bhavani Dairy Products...
        </div>
      </div>
    }>
      <Products />
    </Suspense>
  );
}
