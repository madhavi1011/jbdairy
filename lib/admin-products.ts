import { prisma } from "@/lib/prisma";
import type { Product } from "@/lib/products-data";

const IMAGE_GRADIENTS = [
  "from-[#F2EBDD] to-[#CC7722]/15",
  "from-[#F2EBDD] to-[#865C00]/10",
  "from-[#CC7722]/10 to-[#F2EBDD]",
  "from-[#865C00]/10 to-[#F2EBDD]",
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type DbProductRow = Awaited<ReturnType<typeof prisma.product.findMany>>[number] & {
  Category: { name: string } | null;
};

export function toAdminProduct(row: DbProductRow, index = 0): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    price: (row.discountPrice ?? row.price) / 100,
    category: row.Category?.name ?? "Uncategorized",
    imageColor: IMAGE_GRADIENTS[index % IMAGE_GRADIENTS.length],
    image: row.images[0],
    soldOut: !row.isActive || row.stock <= 0,
    rating: 0,
    reviews: 0,
    ingredients: [],
  };
}

export async function resolveCategoryId(categoryName: string): Promise<string> {
  const slug = slugify(categoryName);
  const category = await prisma.category.upsert({
    where: { slug },
    update: {},
    create: { id: slug, name: categoryName, slug, updatedAt: new Date() },
  });
  return category.id;
}
