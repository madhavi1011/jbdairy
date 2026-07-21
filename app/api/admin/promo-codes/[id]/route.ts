import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminPromo } from "@/lib/admin-promo";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let body: { increment?: number } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  if (typeof body.increment === "number") {
    const row = await prisma.promoCode.update({
      where: { id },
      data: { usedCount: { increment: body.increment } },
    });
    return NextResponse.json(toAdminPromo(row));
  }

  const existing = await prisma.promoCode.findUniqueOrThrow({ where: { id } });
  const row = await prisma.promoCode.update({
    where: { id },
    data: { active: !existing.active },
  });
  return NextResponse.json(toAdminPromo(row));
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await prisma.promoCode.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
