// src/app/admin/produkti/nov/page.tsx
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import ProductForm from "@/components/admin/ProductForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default async function NewProductPage() {
  const session = await requireAdmin();
  if (!session) redirect("/admin/prijava");

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link
          href="/admin/produkti"
          className="inline-flex items-center gap-1 font-jost text-sm text-stone-400 hover:text-stone-600 transition-colors mb-4"
        >
          <ChevronLeft size={14} /> Nazaj
        </Link>
        <h1 className="font-cormorant text-3xl text-stone-800">Nov Izdelek</h1>
      </div>
      <ProductForm />
    </div>
  );
}
