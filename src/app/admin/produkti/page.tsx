// src/app/admin/produkti/page.tsx
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseProductImages, formatPrice, categoryNames } from "@/lib/utils";
import Link from "next/link";
import { Plus } from "lucide-react";
import AdminProductTable from "@/components/admin/AdminProductTable";

export default async function AdminProductsPage() {
  const session = await requireAdmin();
  if (!session) redirect("/admin/prijava");

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
  const parsed = products.map(parseProductImages);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-cormorant text-3xl text-stone-800">Izdelki</h1>
          <p className="font-jost text-sm text-stone-500 mt-1">
            {products.length} izdelkov skupaj
          </p>
        </div>
        <Link
          href="/admin/produkti/nov"
          className="flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-jost text-xs tracking-wider uppercase px-5 py-3 transition-colors"
        >
          <Plus size={16} />
          Nov Izdelek
        </Link>
      </div>

      <AdminProductTable products={parsed} />
    </div>
  );
}
