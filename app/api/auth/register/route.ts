import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { phone, name, address, city, state, pincode } = await req.json();

    if (!phone || !name || !address || !city || !state || !pincode) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Generate unique IDs for User and Address
    const userId = crypto.randomUUID();
    const addressId = crypto.randomUUID();

    const newUser = await prisma.user.create({
      data: {
        id: userId,
        phone,
        name,
        updatedAt: new Date(),
        Address: {
          create: {
            id: addressId,
            name,
            phone,
            addressLine: address,
            city,
            state,
            pincode,
            isDefault: true,
            updatedAt: new Date(),
          }
        }
      },
      include: {
        Address: true
      }
    });

    return NextResponse.json({ success: true, user: newUser });
  } catch (error: any) {
    console.error("Error in register:", error);
    // P2002 is Prisma's error code for unique constraint violation
    if (error.code === 'P2002') {
       return NextResponse.json({ error: "User with this phone number already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
