import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toAdminUser } from "@/lib/admin-users";

export async function GET() {
  const rows = await prisma.user.findMany({
    where: { role: "CUSTOMER" },
    include: { Address: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(rows.map(toAdminUser));
}

export async function POST(request: Request) {
  const body = await request.json();

  const user = await prisma.user.upsert({
    where: { phone: body.phone },
    update: { name: body.name },
    create: { id: `u_${Date.now()}`, name: body.name, phone: body.phone, updatedAt: new Date() },
  });

  if (body.address) {
    const existingAddress = await prisma.address.findFirst({ where: { userId: user.id, isDefault: true } });
    const addressData = {
      name: body.name,
      phone: body.phone,
      addressLine: body.address,
      city: body.city ?? "",
      state: body.state ?? "",
      pincode: body.pincode ?? "",
      updatedAt: new Date(),
    };
    if (existingAddress) {
      await prisma.address.update({ where: { id: existingAddress.id }, data: addressData });
    } else {
      await prisma.address.create({
        data: { id: `addr_${Date.now()}`, userId: user.id, isDefault: true, ...addressData },
      });
    }
  }

  const full = await prisma.user.findUniqueOrThrow({ where: { id: user.id }, include: { Address: true } });
  return NextResponse.json(toAdminUser(full));
}
