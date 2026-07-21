import type { Metadata } from "next";
import { Products } from "@/components/colostrum/Products";

export const metadata: Metadata = {
  title: "Products | Colostrum",
  description: "Shop our range of premium Cow Colostrum Milk Powder jars.",
};

export default function ProductsPage() {
  return <Products />;
}
