"use client";
// src/components/shop/ProductDetail.tsx
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ChevronRight, Minus, Plus, Package, Truck, RotateCcw, Shield } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, categoryNames } from "@/lib/utils";
import { useCart } from "@/hooks/useCart";
import ProductCard from "./ProductCard";

interface Props {
  product: Product;
  related: Product[];
}

export default function ProductDetail({ product, related }: Props) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : null;

  return (
    <div className="bg-ivory">
      {/* Breadcrumb */}
      <div className="container-luxury py-4">
        <nav className="flex items-center gap-2 font-jost text-xs text-stone-400">
          <Link href="/" className="hover:text-gold transition-colors">Domov</Link>
          <ChevronRight size={12} />
          <Link href="/produkti" className="hover:text-gold transition-colors">Izdelki</Link>
          <ChevronRight size={12} />
          <Link href={`/kategorija/${product.category}`} className="hover:text-gold transition-colors capitalize">
            {categoryNames[product.category] || product.category}
          </Link>
          <ChevronRight size={12} />
          <span className="text-stone-600 truncate max-w-32">{product.name}</span>
        </nav>
      </div>

      {/* Product main */}
      <section className="container-luxury py-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <div className="space-y-4">
            {/* Main image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: 1 }}
              className="relative aspect-square bg-cream overflow-hidden"
            >
              <Image
                src={product.images?.[selectedImage] || `https://placehold.co/800x800/f0ebe0/c9a96e?text=${encodeURIComponent(product.name.split(' ')[0])}`}
                alt={product.name}
                fill
                priority
                className="object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/800x800/f0ebe0/c9a96e?text=${encodeURIComponent(product.name.split(' ')[0])}`;
                }}
              />
              {discount && (
                <div className="absolute top-4 left-4 bg-gold text-white text-xs font-jost font-medium px-3 py-1">
                  -{discount}%
                </div>
              )}
            </motion.div>

            {/* Thumbnails */}
            {product.images?.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-20 overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? "border-gold" : "border-transparent"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      fill
                      className="object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/200x200/f0ebe0/c9a96e?text=${i+1}`;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <p className="font-jost text-[10px] tracking-[0.35em] uppercase text-gold mb-3">
                {categoryNames[product.category] || product.category}
              </p>
              <h1 className="heading-serif text-3xl md:text-4xl xl:text-5xl text-stone-800 leading-tight mb-4">
                {product.name}
              </h1>
              {product.material && (
                <p className="font-jost text-sm text-stone-400">{product.material}</p>
              )}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-cormorant text-3xl text-stone-800">
                {formatPrice(product.price)}
              </span>
              {product.comparePrice && (
                <>
                  <span className="font-jost text-lg text-stone-400 line-through">
                    {formatPrice(product.comparePrice)}
                  </span>
                  <span className="font-jost text-sm text-emerald-600 font-medium">
                    Prihranek {formatPrice(product.comparePrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* Stock status */}
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? "bg-emerald-500" : product.stock > 0 ? "bg-yellow-500" : "bg-red-500"}`} />
              <span className="font-jost text-sm text-stone-500">
                {product.stock > 5 ? "Na zalogi" : product.stock > 0 ? `Zadnjih ${product.stock} kosov` : "Ni na zalogi"}
              </span>
            </div>

            {/* Divider */}
            <div className="h-px bg-pearl" />

            {/* Description */}
            <p className="font-jost text-base text-stone-600 leading-relaxed">
              {product.description}
            </p>

            {/* Specs */}
            {(product.weight || product.dimensions) && (
              <div className="bg-cream p-4 space-y-2">
                <p className="font-jost text-xs tracking-widest uppercase text-stone-500 mb-3">
                  Specifikacije
                </p>
                {product.material && (
                  <div className="flex justify-between font-jost text-sm">
                    <span className="text-stone-500">Material</span>
                    <span className="text-stone-700">{product.material}</span>
                  </div>
                )}
                {product.weight && (
                  <div className="flex justify-between font-jost text-sm">
                    <span className="text-stone-500">Teža</span>
                    <span className="text-stone-700">{product.weight}g</span>
                  </div>
                )}
                {product.dimensions && (
                  <div className="flex justify-between font-jost text-sm">
                    <span className="text-stone-500">Mere (š × v × g)</span>
                    <span className="text-stone-700">
                      {product.dimensions.width}×{product.dimensions.height}×{product.dimensions.depth} cm
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Quantity + Add to cart */}
            {product.stock > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-pearl">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-12 flex items-center justify-center text-stone-500 hover:text-gold transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-12 text-center font-jost font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-10 h-12 flex items-center justify-center text-stone-500 hover:text-gold transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-jost text-xs text-stone-400">
                    Na zalogi: {product.stock} kosov
                  </p>
                </div>

                <motion.button
                  onClick={handleAddToCart}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 flex items-center justify-center gap-3 font-jost text-sm tracking-[0.2em] uppercase transition-all duration-300 ${
                    added
                      ? "bg-emerald-600 text-white"
                      : "bg-stone-800 text-white hover:bg-gold"
                  }`}
                >
                  <ShoppingBag size={18} />
                  {added ? "Dodano v košarico ✓" : "Dodaj v košarico"}
                </motion.button>
              </div>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { icon: Truck, text: "Brezplačna dostava nad 150€" },
                { icon: Package, text: "Elegantno pakiranje" },
                { icon: RotateCcw, text: "30-dnevna vrnitev" },
                { icon: Shield, text: "Varno plačilo" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon size={14} className="text-gold shrink-0" />
                  <span className="font-jost text-xs text-stone-500">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-cream section-padding">
          <div className="container-luxury">
            <h2 className="heading-serif text-3xl text-stone-800 mb-10">
              Podobni izdelki
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
