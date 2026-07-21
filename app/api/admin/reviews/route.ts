import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminReview } from "@/lib/admin-reviews";

export async function GET() {
  const rows = await prisma.review.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(rows.map(toAdminReview));
}

export async function POST(request: Request) {
  const body = await request.json();
  const row = await prisma.review.create({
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
