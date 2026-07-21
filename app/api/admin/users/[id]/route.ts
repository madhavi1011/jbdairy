import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminUser } from "@/lib/admin-users";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const existing = await prisma.user.findUniqueOrThrow({ where: { id } });
  const row = await prisma.user.update({
    where: { id },
    data: { status: existing.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE", updatedAt: new Date() },
    include: { Address: true },
  });
  return NextResponse.json(toAdminUser(row));
}
