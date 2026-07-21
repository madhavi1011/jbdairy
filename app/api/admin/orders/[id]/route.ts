import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { OrderStatus as DbOrderStatus } from "@/lib/generated/prisma/enums";
import { toAdminOrder, ADMIN_TO_DB_STATUS } from "@/lib/admin-orders";
import type { OrderStatus } from "@/lib/admin-data";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { status } = (await request.json()) as { status: OrderStatus };

  const row = await prisma.order.update({
    where: { id },
    data: { status: DbOrderStatus[ADMIN_TO_DB_STATUS[status] as keyof typeof DbOrderStatus], updatedAt: new Date() },
    include: { User: true, OrderItem: true },
  });

  return NextResponse.json(toAdminOrder(row));
}
