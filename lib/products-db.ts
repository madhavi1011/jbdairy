import { prisma } from "@/lib/prisma";
import { Product, MOCK_PRODUCTS } from "@/lib/products-data";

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

    if (!rows || rows.length === 0) {
      return MOCK_PRODUCTS;
    }

    const dbProducts: Product[] = rows.map((row, index) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      brand: "Jay Bhavani Pure",
      description: row.description ?? "",
      price: (row.discountPrice ?? row.price) / 100,
      originalPrice: row.price > (row.discountPrice ?? row.price) ? row.price / 100 : undefined,
      category: row.Category?.name ?? "Pure Colostrum",
      imageColor: IMAGE_GRADIENTS[index % IMAGE_GRADIENTS.length],
      image: row.images[0] || "/powder.png",
      soldOut: row.stock <= 0,
      rating: 4.8,
      reviews: 45,
      ingredients: [],
    }));

    // Merge DB products with MOCK_PRODUCTS to give a rich experience
    const mockToAppend = MOCK_PRODUCTS.filter(m => !dbProducts.some(db => db.name === m.name));
    return [...dbProducts, ...mockToAppend];
  } catch (error) {
    console.warn("Failed to load products from database, falling back to mock data.");
    return MOCK_PRODUCTS;
  }
}
