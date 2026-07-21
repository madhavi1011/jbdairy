import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminTransaction } from "@/lib/admin-transactions";

export async function GET() {
  const rows = await prisma.payment.findMany({
    include: { Order: { include: { User: true, OrderItem: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(rows.map(toAdminTransaction));
}
