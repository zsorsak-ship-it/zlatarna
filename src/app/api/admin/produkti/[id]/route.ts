// src/app/api/admin/produkti/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const UpdateSchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  price: z.number().positive().optional(),
  comparePrice: z.number().positive().nullable().optional(),
  category: z.string().optional(),
  stock: z.number().int().min(0).optional(),
  material: z.string().nullable().optional(),
  weight: z.number().nullable().optional(),
  featured: z.boolean().optional(),
  active: z.boolean().optional(),
  images: z.array(z.string()).optional(),
});

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Nepooblaščen" }, { status: 401 });

  try {
    const body = await req.json();
    const data = UpdateSchema.parse(body);

    const updated = await prisma.product.update({
      where: { id: params.id },
      data: {
        ...data,
        ...(data.images ? { images: JSON.stringify(data.images) } : {}),
      },
    });

    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ message: "Napaka pri posodabljanju" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Nepooblaščen" }, { status: 401 });

  try {
    const body = await req.json();
    const updated = await prisma.product.update({
      where: { id: params.id },
      data: body,
    });
    return NextResponse.json(updated);
  } catch {
    return NextResponse.json({ message: "Napaka" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Nepooblaščen" }, { status: 401 });

  try {
    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Napaka pri brisanju" }, { status: 500 });
  }
}
