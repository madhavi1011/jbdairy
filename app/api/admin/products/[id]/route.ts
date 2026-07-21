import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminProduct, resolveCategoryId } from "@/lib/admin-products";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const categoryId = await resolveCategoryId(body.category);

  const row = await prisma.product.update({
    where: { id },
    data: {
      name: body.name,
      slug: body.slug,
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

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await prisma.product.delete({ where: { id } });
  } catch {
    // Product has existing order history (FK constraint) — deactivate instead of hard delete.
    await prisma.product.update({ where: { id }, data: { isActive: false, updatedAt: new Date() } });
  }
  return NextResponse.json({ ok: true });
}
