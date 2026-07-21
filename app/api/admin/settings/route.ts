import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const SETTINGS_ID = "singleton";

export async function GET() {
  const row = await prisma.storeSettings.upsert({
    where: { id: SETTINGS_ID },
    update: {},
    create: {
      id: SETTINGS_ID,
      storeName: "Jay Bhavani Dairy",
      contactEmail: "admin@jaybhavanidairy.com",
      contactPhone: "9876543210",
      address: "Surat, Gujarat, India",
    },
  });
  return NextResponse.json(row);
}

export async function PUT(request: Request) {
  const body = await request.json();
  const row = await prisma.storeSettings.upsert({
    where: { id: SETTINGS_ID },
    update: {
      storeName: body.storeName,
      contactEmail: body.contactEmail,
      contactPhone: body.contactPhone,
      address: body.address,
    },
    create: {
      id: SETTINGS_ID,
      storeName: body.storeName,
      contactEmail: body.contactEmail,
      contactPhone: body.contactPhone,
      address: body.address,
    },
  });
  return NextResponse.json(row);
}
