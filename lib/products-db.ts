import { prisma } from "@/lib/prisma";
import type { Product } from "@/lib/products-data";

// Tailwind class strings must appear literally somewhere in scanned source
// for the JIT compiler to generate their CSS — this rotation reuses the
// gradients already defined in products-data.ts.
const IMAGE_GRADIENTS = [
  "from-[#F2EBDD] to-[#CC7722]/15",
  "from-[#F2EBDD] to-[#865C00]/10",
  "from-[#CC7722]/10 to-[#F2EBDD]",
  "from-[#865C00]/10 to-[#F2EBDD]",
];

export async function getDbProducts(): Promise<Product[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { isActive: true },
      include: { Category: true },
      orderBy: { createdAt: "asc" },
    });

    return rows.map((row, index) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      description: row.description ?? "",
      price: (row.discountPrice ?? row.price) / 100,
      category: row.Category?.name ?? "Uncategorized",
      imageColor: IMAGE_GRADIENTS[index % IMAGE_GRADIENTS.length],
      image: row.images[0],
      soldOut: row.stock <= 0,
      rating: 0,
      reviews: 0,
      ingredients: [],
    }));
  } catch (error) {
    console.warn("Failed to load products from database: Authentication failed or DB unreachable.");
    return [];
  }
}
