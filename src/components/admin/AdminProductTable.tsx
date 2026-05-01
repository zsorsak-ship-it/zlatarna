"use client";
// src/components/admin/AdminProductTable.tsx
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Edit2, Trash2, Eye, EyeOff } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, categoryNames } from "@/lib/utils";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface Props {
  products: Product[];
}

export default function AdminProductTable({ products: initialProducts }: Props) {
  const [products, setProducts] = useState(initialProducts);
  const router = useRouter();

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Ali res želite izbrisati "${name}"?`)) return;

    try {
      const res = await fetch(`/api/admin/produkti/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Napaka pri brisanju");
      setProducts(products.filter((p) => p.id !== id));
      toast.success("Izdelek izbrisan");
    } catch {
      toast.error("Napaka pri brisanju");
    }
  };

  const handleToggleActive = async (id: string, active: boolean) => {
    try {
      const res = await fetch(`/api/admin/produkti/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !active }),
      });
      if (!res.ok) throw new Error();
      setProducts(products.map((p) => p.id === id ? { ...p, active: !active } : p));
      toast.success(!active ? "Izdelek aktiviran" : "Izdelek skrit");
    } catch {
      toast.error("Napaka");
    }
  };

  return (
    <div className="bg-white border border-stone-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-stone-50 border-b border-stone-200">
            <tr>
              {["Izdelek", "Kategorija", "Cena", "Zaloga", "Status", "Dejanja"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-jost text-xs text-stone-400 uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-stone-50 transition-colors">
                {/* Product */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-cream flex-shrink-0 overflow-hidden relative">
                      <img
                        src={product.images?.[0] || `https://placehold.co/100x100/f0ebe0/c9a96e?text=K`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://placehold.co/100x100/f0ebe0/c9a96e?text=K`;
                        }}
                      />
                    </div>
                    <div>
                      <p className="font-jost text-sm font-medium text-stone-700 line-clamp-1">
                        {product.name}
                      </p>
                      <p className="font-jost text-xs text-stone-400">{product.slug}</p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-4 font-jost text-sm text-stone-500">
                  {categoryNames[product.category] || product.category}
                </td>

                {/* Price */}
                <td className="px-4 py-4">
                  <p className="font-jost text-sm font-medium text-stone-700">
                    {formatPrice(product.price)}
                  </p>
                  {product.comparePrice && (
                    <p className="font-jost text-xs text-stone-400 line-through">
                      {formatPrice(product.comparePrice)}
                    </p>
                  )}
                </td>

                {/* Stock */}
                <td className="px-4 py-4">
                  <span className={`font-jost text-sm font-medium ${
                    product.stock > 5 ? "text-emerald-600" :
                    product.stock > 0 ? "text-amber-600" :
                    "text-red-600"
                  }`}>
                    {product.stock}
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <span className={`font-jost text-xs px-2 py-1 rounded-full ${
                    product.active
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-stone-100 text-stone-500"
                  }`}>
                    {product.active ? "Aktivno" : "Skrito"}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/produkti/${product.id}/uredi`}
                      className="p-1.5 text-stone-400 hover:text-blue-600 transition-colors"
                      title="Uredi"
                    >
                      <Edit2 size={15} />
                    </Link>
                    <button
                      onClick={() => handleToggleActive(product.id, product.active)}
                      className="p-1.5 text-stone-400 hover:text-amber-600 transition-colors"
                      title={product.active ? "Skrij" : "Aktiviraj"}
                    >
                      {product.active ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                    <button
                      onClick={() => handleDelete(product.id, product.name)}
                      className="p-1.5 text-stone-400 hover:text-red-600 transition-colors"
                      title="Izbriši"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
