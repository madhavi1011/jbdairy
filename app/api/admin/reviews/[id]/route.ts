import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminReview } from "@/lib/admin-reviews";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const row = await prisma.review.update({
    where: { id },
    data: {
      showOn: body.showOn,
      rating: Number(body.rating),
      author: body.author,
      role: body.role || null,
      reviewText: body.reviewText,
    },
  });
  return NextResponse.json(toAdminReview(row));
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.review.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
