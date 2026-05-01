"use client";
// src/components/shop/CategoriesSection.tsx
import { motion } from "framer-motion";
import Link from "next/link";

const categories = [
  {
    slug: "posode",
    name: "Kristalne Posode",
    description: "Elegantne posode za serviranje in dekoracijo",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80",
    count: "12 izdelkov",
  },
  {
    slug: "kozarci",
    name: "Kozarci",
    description: "Premium kozarci za vino, šampanjec in whisky",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
    count: "18 izdelkov",
  },
  {
    slug: "dekoracija",
    name: "Dekoracija",
    description: "Svečniki, vaze in kipci za vsak prostor",
    image: "https://images.unsplash.com/photo-1600612253971-183e9c7c3483?w=600&q=80",
    count: "15 izdelkov",
  },
  {
    slug: "darilni-seti",
    name: "Darilni Seti",
    description: "Popolna darila za vsako posebno priložnost",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80",
    count: "8 setov",
  },
];

export default function CategoriesSection() {
  return (
    <section className="section-padding bg-ivory">
      <div className="container-luxury">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Naša zbirka
          </motion.p>
          <motion.h2
            className="heading-serif text-4xl md:text-5xl text-stone-800"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Kategorije izdelkov
          </motion.h2>
          <div className="gold-divider" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link href={`/kategorija/${cat.slug}`} className="group block relative overflow-hidden">
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden bg-stone-200">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                </div>

                {/* Text overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-jost text-[9px] tracking-widest uppercase text-gold/80 mb-1">
                    {cat.count}
                  </p>
                  <h3 className="font-cormorant text-xl text-white font-light mb-1">
                    {cat.name}
                  </h3>
                  <p className="font-jost text-xs text-stone-300 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    {cat.description}
                  </p>
                  <div className="w-0 group-hover:w-8 h-px bg-gold mt-2 transition-all duration-300" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
