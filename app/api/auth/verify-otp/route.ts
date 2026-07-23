import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { phone, otp } = await req.json();

    if (!phone || !otp) {
      return NextResponse.json({ error: "Phone and OTP are required" }, { status: 400 });
    }

    // Hardcoded OTP for testing purposes.
    if (otp !== "1111") {
      return NextResponse.json({ error: "Invalid OTP" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { phone },
      include: { Address: true }
    });

    if (user) {
      return NextResponse.json({ isNewUser: false, user });
    } else {
      return NextResponse.json({ isNewUser: true });
    }
  } catch (error) {
    console.error("Error in verify-otp:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
