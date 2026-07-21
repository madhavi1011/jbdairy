import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminPromo } from "@/lib/admin-promo";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const row = await prisma.promoCode.findFirst({ where: { code: { equals: code, mode: "insensitive" } } });
    return NextResponse.json(row ? toAdminPromo(row) : null);
  }

  const rows = await prisma.promoCode.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(rows.map(toAdminPromo));
}

export async function POST(request: Request) {
  const body = await request.json();
  const row = await prisma.promoCode.create({
    data: {
      code: body.code,
      type: body.type === "percent" ? "PERCENT" : "FLAT",
      discount: Number(body.discount),
      minOrder: body.minOrder ? Number(body.minOrder) : null,
      maxDiscount: body.maxDiscount ? Number(body.maxDiscount) : null,
      usageLimit: body.usageLimit ? Number(body.usageLimit) : null,
      usedCount: 0,
      expiry: body.expiry ? new Date(body.expiry) : null,
      active: true,
    },
  });
  return NextResponse.json(toAdminPromo(row));
}
