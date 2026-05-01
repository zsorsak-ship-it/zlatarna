"use client";
// src/components/shop/FeaturedProducts.tsx
import { motion } from "framer-motion";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { Product } from "@/types";

interface Props {
  products: Product[];
}

export default function FeaturedProducts({ products }: Props) {
  return (
    <section className="section-padding bg-cream">
      <div className="container-luxury">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <motion.p
              className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Izbor urednikov
            </motion.p>
            <motion.h2
              className="heading-serif text-4xl md:text-5xl text-stone-800"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Priporočeni izdelki
            </motion.h2>
            <div className="w-12 h-px bg-gold mt-4" />
          </div>
          <Link
            href="/produkti"
            className="font-jost text-xs tracking-widest uppercase text-stone-600 hover:text-gold transition-colors flex items-center gap-2 group"
          >
            Vsi izdelki
            <span className="w-6 h-px bg-current inline-block transition-all duration-300 group-hover:w-10" />
          </Link>
        </div>

        {/* Products grid */}
        {products.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-cormorant text-2xl text-stone-400">
              Kmalu prihajajo novi izdelki
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
