// src/app/admin/produkti/[id]/uredi/page.tsx
import { redirect, notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseProductImages } from "@/lib/utils";
import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) redirect("/admin/prijava");

  const raw = await prisma.product.findUnique({ where: { id: params.id } });
  if (!raw) notFound();

  const product = parseProductImages(raw);

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link
          href="/admin/produkti"
          className="inline-flex items-center gap-1 font-jost text-sm text-stone-400 hover:text-stone-600 transition-colors mb-4"
        >
          <ChevronLeft size={14} /> Nazaj
        </Link>
        <h1 className="font-cormorant text-3xl text-stone-800">
          Uredi: {product.name}
        </h1>
      </div>
      <ProductForm product={product} />
    </div>
  );
}
