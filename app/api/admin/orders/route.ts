import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminOrder } from "@/lib/admin-orders";

export async function GET() {
  const rows = await prisma.order.findMany({
    include: { User: true, OrderItem: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(rows.map(toAdminOrder));
}

type PlaceOrderItem = { id: string; name: string; price: number; quantity: number };

export async function POST(request: Request) {
  const body = await request.json();

  const user = await prisma.user.upsert({
    where: { phone: body.phone },
    update: { name: body.name },
    create: { id: `u_${Date.now()}`, name: body.name, phone: body.phone, updatedAt: new Date() },
  });

  const row = await prisma.order.create({
    data: {
      id: `ord_${Date.now()}`,
      userId: user.id,
      totalAmount: Math.round(Number(body.total) * 100),
      status: "PENDING",
      paymentStatus: body.payment === "cod" ? "PENDING" : "PAID",
      shippingAddress: {
        addressLine: body.addressLine,
        city: body.city,
        state: body.state,
        pincode: body.pincode,
      },
      updatedAt: new Date(),
      OrderItem: {
        create: (body.items as PlaceOrderItem[]).map((item, i) => ({
          id: `oi_${Date.now()}_${i}`,
          productId: item.id,
          quantity: item.quantity,
          priceAtPurchase: Math.round(item.price * 100),
          nameAtPurchase: item.name,
        })),
      },
    },
    include: { User: true, OrderItem: true },
  });

  const isCod = body.payment === "cod";
  await prisma.payment.create({
    data: {
      id: `pay_${Date.now()}`,
      orderId: row.id,
      amount: row.totalAmount,
      status: isCod ? "PENDING" : "PAID",
      // No real payment gateway wired up yet — a razorpayOrderId marks a payment
      // as "Prepaid" in the admin Transactions view (see lib/admin-transactions.ts).
      razorpayOrderId: isCod ? null : `demo_${row.id}`,
      razorpayPaymentId: isCod ? null : `demo_pay_${row.id}`,
      updatedAt: new Date(),
    },
  });

  return NextResponse.json(toAdminOrder(row));
}
