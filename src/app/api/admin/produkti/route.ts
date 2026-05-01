// src/app/api/admin/produkti/route.ts
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const ProductSchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  price: z.number().positive(),
  comparePrice: z.number().positive().nullable().optional(),
  category: z.string().min(1),
  stock: z.number().int().min(0),
  material: z.string().nullable().optional(),
  weight: z.number().nullable().optional(),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
  images: z.array(z.string()),
});

export async function POST(req: NextRequest) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ message: "Nepooblaščen" }, { status: 401 });

  try {
    const body = await req.json();
    const data = ProductSchema.parse(body);

    const product = await prisma.product.create({
      data: {
        ...data,
        images: JSON.stringify(data.images),
        comparePrice: data.comparePrice ?? null,
        material: data.material ?? null,
        weight: data.weight ?? null,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ message: "Neveljavni podatki", errors: err.errors }, { status: 400 });
    }
    return NextResponse.json({ message: "Napaka strežnika" }, { status: 500 });
  }
}
