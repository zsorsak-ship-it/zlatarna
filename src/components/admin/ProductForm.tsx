"use client";
// src/components/admin/ProductForm.tsx
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, X } from "lucide-react";
import { Product, CATEGORIES } from "@/types";
import { slugify } from "@/lib/utils";
import toast from "react-hot-toast";

interface Props {
  product?: Product; // If provided, we're editing
}

export default function ProductForm({ product }: Props) {
  const router = useRouter();
  const isEditing = !!product;

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: product?.name || "",
    slug: product?.slug || "",
    description: product?.description || "",
    price: product?.price?.toString() || "",
    comparePrice: product?.comparePrice?.toString() || "",
    category: product?.category || "posode",
    stock: product?.stock?.toString() || "0",
    material: product?.material || "",
    weight: product?.weight?.toString() || "",
    featured: product?.featured || false,
    active: product?.active ?? true,
    images: product?.images || [""],
  });

  const updateField = (key: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    // Auto-generate slug from name
    if (key === "name" && !isEditing) {
      setForm((prev) => ({ ...prev, slug: slugify(value as string) }));
    }
  };

  const addImage = () => setForm((prev) => ({ ...prev, images: [...prev.images, ""] }));
  const removeImage = (i: number) =>
    setForm((prev) => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }));
  const updateImage = (i: number, url: string) =>
    setForm((prev) => ({
      ...prev,
      images: prev.images.map((img, idx) => (idx === i ? url : img)),
    }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: form.name,
      slug: form.slug,
      description: form.description,
      price: parseFloat(form.price),
      comparePrice: form.comparePrice ? parseFloat(form.comparePrice) : null,
      category: form.category,
      stock: parseInt(form.stock),
      material: form.material || null,
      weight: form.weight ? parseFloat(form.weight) : null,
      featured: form.featured,
      active: form.active,
      images: form.images.filter(Boolean),
    };

    try {
      const url = isEditing
        ? `/api/admin/produkti/${product.id}`
        : "/api/admin/produkti";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Napaka");
      }

      toast.success(isEditing ? "Izdelek posodobljen" : "Izdelek ustvarjen");
      router.push("/admin/produkti");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Napaka");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left column */}
        <div className="space-y-6">
          <div className="bg-white border border-stone-200 p-6">
            <h2 className="font-jost font-medium text-stone-700 mb-4">Osnovni podatki</h2>

            <div className="space-y-4">
              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Ime izdelka *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  required
                  className="input-field"
                  placeholder="npr. Kristalna posoda Empress"
                />
              </div>

              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  URL slug *
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => updateField("slug", e.target.value)}
                  required
                  className="input-field font-mono text-sm"
                  placeholder="kristalna-posoda-empress"
                />
              </div>

              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Opis *
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  required
                  rows={5}
                  className="input-field resize-none"
                  placeholder="Opišite izdelek..."
                />
              </div>

              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Kategorija *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  className="input-field"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Material
                </label>
                <input
                  type="text"
                  value={form.material}
                  onChange={(e) => updateField("material", e.target.value)}
                  className="input-field"
                  placeholder="npr. 24% Svinčev kristal"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-white border border-stone-200 p-6">
            <h2 className="font-jost font-medium text-stone-700 mb-4">Slike</h2>
            <div className="space-y-3">
              {form.images.map((img, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="url"
                    value={img}
                    onChange={(e) => updateImage(i, e.target.value)}
                    className="input-field text-sm"
                    placeholder="https://... ali /images/..."
                  />
                  {form.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="p-2 text-stone-400 hover:text-red-500 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addImage}
                className="flex items-center gap-2 font-jost text-xs text-gold hover:text-gold-dark transition-colors"
              >
                <Plus size={14} /> Dodaj sliko
              </button>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <div className="bg-white border border-stone-200 p-6">
            <h2 className="font-jost font-medium text-stone-700 mb-4">Cena in zaloga</h2>
            <div className="space-y-4">
              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Prodajna cena (€) *
                </label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => updateField("price", e.target.value)}
                  required
                  min="0"
                  step="0.01"
                  className="input-field"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Originalna cena (€) <span className="text-stone-400 normal-case">(za popust)</span>
                </label>
                <input
                  type="number"
                  value={form.comparePrice}
                  onChange={(e) => updateField("comparePrice", e.target.value)}
                  min="0"
                  step="0.01"
                  className="input-field"
                  placeholder="Prazno = ni popusta"
                />
              </div>

              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Zaloga (kosi) *
                </label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => updateField("stock", e.target.value)}
                  required
                  min="0"
                  className="input-field"
                />
              </div>

              <div>
                <label className="font-jost text-xs text-stone-500 uppercase tracking-wider block mb-1.5">
                  Teža (g)
                </label>
                <input
                  type="number"
                  value={form.weight}
                  onChange={(e) => updateField("weight", e.target.value)}
                  min="0"
                  className="input-field"
                  placeholder="npr. 850"
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 p-6">
            <h2 className="font-jost font-medium text-stone-700 mb-4">Nastavitve</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => updateField("featured", e.target.checked)}
                  className="w-4 h-4 accent-gold"
                />
                <span className="font-jost text-sm text-stone-700">
                  Priporočen (prikazano na domači strani)
                </span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => updateField("active", e.target.checked)}
                  className="w-4 h-4 accent-gold"
                />
                <span className="font-jost text-sm text-stone-700">
                  Aktivno (vidno v trgovini)
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-jost text-sm tracking-wider uppercase px-8 py-3 transition-colors disabled:opacity-50"
        >
          {loading && <Loader2 size={16} className="animate-spin" />}
          {isEditing ? "Posodobi Izdelek" : "Ustvari Izdelek"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="font-jost text-sm text-stone-500 hover:text-stone-700 transition-colors"
        >
          Prekliči
        </button>
      </div>
    </form>
  );
}
