// src/app/api/admin/produkti/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Nepooblascen" }, { status: 401 });

  try {
    const body = await req.json();
    const updated = await prisma.product.update({
      where: { id: params.id },
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        price: body.price,
        comparePrice: body.comparePrice ?? null,
        category: body.category,
        stock: body.stock,
        material: body.material ?? null,
        weight: body.weight ?? null,
        featured: body.featured,
        active: body.active,
        images: body.images ? JSON.stringify(body.images) : undefined,
      },
    });
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ message: "Napaka pri posodabljanju" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Nepooblascen" }, { status: 401 });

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
  if (!session) return NextResponse.json({ message: "Nepooblascen" }, { status: 401 });

  try {
    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Napaka pri brisanju" }, { status: 500 });
  }
}