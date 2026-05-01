// src/app/api/admin/auth/login/route.ts
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "E-pošta in geslo sta obvezna" },
        { status: 400 }
      );
    }

    const admin = await prisma.admin.findUnique({ where: { email } });

    if (!admin) {
      return NextResponse.json(
        { message: "Napačni podatki za prijavo" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, admin.password);

    if (!valid) {
      return NextResponse.json(
        { message: "Napačni podatki za prijavo" },
        { status: 401 }
      );
    }

    const session = await getSession();
    session.adminId = admin.id;
    session.adminEmail = admin.email;
    session.isLoggedIn = true;
    await session.save();

    return NextResponse.json({ success: true, name: admin.name });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ message: "Napaka strežnika" }, { status: 500 });
  }
}
