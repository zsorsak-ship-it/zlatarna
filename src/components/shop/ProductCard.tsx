"use client";
// src/components/shop/ProductCard.tsx
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Eye } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const primaryImage = product.images?.[0] || "/images/placeholder.jpg";
  const secondImage = product.images?.[1];
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="product-card relative"
    >
      {/* Image container */}
      <Link href={`/produkt/${product.slug}`} className="block relative">
        <div className="img-zoom-container aspect-square bg-cream overflow-hidden relative">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            onError={(e) => {
              // Fallback to placeholder on error
              (e.target as HTMLImageElement).src = `https://placehold.co/600x600/f0ebe0/c9a96e?text=${encodeURIComponent(product.name.split(' ')[0])}`;
            }}
          />
          {/* Hover second image */}
          {secondImage && (
            <Image
              src={secondImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.featured && (
            <span className="bg-stone-800 text-ivory text-[10px] font-jost tracking-widest px-2 py-1 uppercase">
              Priporočeno
            </span>
          )}
          {discount && (
            <span className="bg-gold text-white text-[10px] font-jost tracking-widest px-2 py-1 uppercase">
              -{discount}%
            </span>
          )}
          {product.stock === 0 && (
            <span className="bg-red-100 text-red-700 text-[10px] font-jost tracking-widest px-2 py-1 uppercase">
              Razprodano
            </span>
          )}
        </div>

        {/* Quick actions overlay */}
        <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-all duration-300 flex items-center justify-center">
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                if (product.stock > 0) addItem(product);
              }}
              className={`p-3 bg-white shadow-lg hover:bg-gold hover:text-white transition-colors ${
                product.stock === 0 ? "opacity-50 cursor-not-allowed" : ""
              }`}
              title="Dodaj v košarico"
            >
              <ShoppingBag size={16} />
            </motion.button>
            <Link
              href={`/produkt/${product.slug}`}
              className="p-3 bg-white shadow-lg hover:bg-gold hover:text-white transition-colors"
              title="Poglej izdelek"
              onClick={(e) => e.stopPropagation()}
            >
              <Eye size={16} />
            </Link>
          </div>
        </div>
      </Link>

      {/* Product info */}
      <div className="p-4">
        <p className="font-jost text-[10px] tracking-widest uppercase text-gold mb-1">
          {product.material || "Premium kristal"}
        </p>
        <Link href={`/produkt/${product.slug}`}>
          <h3 className="font-cormorant text-lg font-light text-stone-800 hover:text-gold-dark transition-colors leading-tight mb-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <span className="font-jost font-medium text-stone-800">
            {formatPrice(product.price)}
          </span>
          {product.comparePrice && (
            <span className="font-jost text-sm text-stone-400 line-through">
              {formatPrice(product.comparePrice)}
            </span>
          )}
        </div>
      </div>

      {/* Add to cart button - mobile friendly */}
      <div className="px-4 pb-4">
        <button
          onClick={() => product.stock > 0 && addItem(product)}
          disabled={product.stock === 0}
          className={`w-full py-2.5 font-jost text-xs tracking-widest uppercase transition-all duration-300 ${
            product.stock === 0
              ? "bg-stone-100 text-stone-400 cursor-not-allowed"
              : "bg-stone-800 text-white hover:bg-gold"
          }`}
        >
          {product.stock === 0 ? "Ni na zalogi" : "Dodaj v košarico"}
        </button>
      </div>
    </motion.div>
  );
}
