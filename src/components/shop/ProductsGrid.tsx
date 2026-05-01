"use client";
// src/components/shop/ProductsGrid.tsx
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { Product, CATEGORIES } from "@/types";
import { SlidersHorizontal } from "lucide-react";

interface Props {
  products: Product[];
}

export default function ProductsGrid({ products }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = searchParams.get("kategorija") || "";
  const currentSort = searchParams.get("sort") || "";

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`/produkti?${params.toString()}`);
  };

  return (
    <div>
      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-pearl">
        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilter("kategorija", "")}
            className={`font-jost text-xs tracking-widest uppercase px-4 py-2 transition-all ${
              !currentCategory
                ? "bg-stone-800 text-white"
                : "border border-pearl text-stone-600 hover:border-gold hover:text-gold"
            }`}
          >
            Vse
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => updateFilter("kategorija", cat.slug)}
              className={`font-jost text-xs tracking-widest uppercase px-4 py-2 transition-all ${
                currentCategory === cat.slug
                  ? "bg-stone-800 text-white"
                  : "border border-pearl text-stone-600 hover:border-gold hover:text-gold"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3">
          <SlidersHorizontal size={14} className="text-stone-400" />
          <select
            value={currentSort}
            onChange={(e) => updateFilter("sort", e.target.value)}
            className="font-jost text-xs bg-transparent border border-pearl px-3 py-2 text-stone-600 focus:outline-none focus:border-gold"
          >
            <option value="">Najnovejši</option>
            <option value="price_asc">Cena: od najnižje</option>
            <option value="price_desc">Cena: od najvišje</option>
            <option value="name">Po imenu</option>
          </select>
        </div>
      </div>

      {/* Products */}
      {products.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-24"
        >
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="font-cormorant text-3xl text-stone-600 mb-2">
            Ni rezultatov
          </h3>
          <p className="font-jost text-sm text-stone-400">
            Poskusite z drugo kategorijo
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
