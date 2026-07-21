import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminProduct, resolveCategoryId } from "@/lib/admin-products";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export async function GET() {
  const rows = await prisma.product.findMany({
    include: { Category: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(rows.map((row, i) => toAdminProduct(row, i)));
}

export async function POST(request: Request) {
  const body = await request.json();
  const categoryId = await resolveCategoryId(body.category);

  const row = await prisma.product.create({
    data: {
      id: `p_${Date.now()}`,
      name: body.name,
      slug: body.slug || slugify(body.name),
      description: body.description ?? "",
      price: Math.round(Number(body.price) * 100),
      stock: body.soldOut ? 0 : 100,
      images: body.image ? [body.image] : [],
      categoryId,
      isActive: true,
      updatedAt: new Date(),
    },
    include: { Category: true },
  });

  return NextResponse.json(toAdminProduct(row));
}
