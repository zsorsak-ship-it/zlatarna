"use client";
// src/app/kosarica/page.tsx
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CheckoutButton from "@/components/shop/CheckoutButton";

export default function CartPage() {
  const { items, total, removeItem, updateQuantity, count } = useCart();
  const shippingFree = total >= 150;
  const shippingCost = shippingFree ? 0 : 7.9;
  const grandTotal = total + shippingCost;

  return (
    <>
      <Header />
      <main className="pt-[88px] min-h-screen bg-ivory">
        <div className="container-luxury section-padding">
          {/* Header */}
          <div className="mb-10">
            <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-2">
              Moj nakup
            </p>
            <h1 className="heading-serif text-4xl md:text-5xl text-stone-800">
              Košarica{" "}
              <span className="text-stone-400 font-light">({count})</span>
            </h1>
            <div className="w-12 h-px bg-gold mt-4" />
          </div>

          {count === 0 ? (
            /* Empty cart */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-24"
            >
              <div className="w-24 h-24 rounded-full bg-cream flex items-center justify-center mx-auto mb-6">
                <ShoppingBag size={36} className="text-stone-300" />
              </div>
              <h2 className="heading-serif text-3xl text-stone-600 mb-3">
                Vaša košarica je prazna
              </h2>
              <p className="font-jost text-sm text-stone-400 mb-8 max-w-md mx-auto">
                Odkrijte našo premium zbirko kristalnih predmetov in dodajte svoje najljubše v košarico.
              </p>
              <Link href="/produkti" className="btn-primary inline-flex items-center gap-2">
                Začni nakupovati
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Cart items */}
              <div className="lg:col-span-2 space-y-4">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50, height: 0 }}
                      className="bg-white border border-pearl p-4 md:p-6 flex gap-4 md:gap-6"
                    >
                      {/* Image */}
                      <Link href={`/produkt/${item.product.slug}`} className="shrink-0">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-cream overflow-hidden relative">
                          <Image
                            src={item.product.images?.[0] || ""}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://placehold.co/200x200/f0ebe0/c9a96e?text=K`;
                            }}
                          />
                        </div>
                      </Link>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <Link href={`/produkt/${item.product.slug}`}>
                            <h3 className="font-cormorant text-lg md:text-xl font-light hover:text-gold-dark transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-stone-300 hover:text-red-400 transition-colors shrink-0"
                            title="Odstrani"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        {item.product.material && (
                          <p className="font-jost text-xs text-stone-400 mt-1">
                            {item.product.material}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                          {/* Quantity */}
                          <div className="flex items-center border border-pearl">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-8 h-9 flex items-center justify-center text-stone-400 hover:text-gold transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-10 text-center font-jost text-sm">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-8 h-9 flex items-center justify-center text-stone-400 hover:text-gold transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="font-cormorant text-xl text-stone-800">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="font-jost text-xs text-stone-400">
                                {formatPrice(item.product.price)} / kos
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Continue shopping */}
                <div className="pt-4">
                  <Link
                    href="/produkti"
                    className="font-jost text-xs tracking-widest uppercase text-stone-500 hover:text-gold transition-colors flex items-center gap-2"
                  >
                    ← Nadaljuj z nakupovanjem
                  </Link>
                </div>
              </div>

              {/* Order summary */}
              <div className="lg:col-span-1">
                <div className="bg-cream p-6 sticky top-32">
                  <h2 className="font-cormorant text-2xl text-stone-800 mb-6">
                    Povzetek naročila
                  </h2>

                  <div className="space-y-3 font-jost text-sm mb-6">
                    <div className="flex justify-between text-stone-600">
                      <span>Vmesni seštevek ({count} kosov)</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>Dostava</span>
                      <span>
                        {shippingFree ? (
                          <span className="text-emerald-600 font-medium">Brezplačno</span>
                        ) : (
                          formatPrice(shippingCost)
                        )}
                      </span>
                    </div>
                    {!shippingFree && (
                      <p className="text-xs text-stone-400 bg-champagne p-2">
                        Dodajte {formatPrice(150 - total)} za brezplačno dostavo
                      </p>
                    )}
                  </div>

                  <div className="h-px bg-pearl mb-4" />

                  <div className="flex justify-between font-jost mb-6">
                    <span className="text-sm text-stone-700 font-medium">Skupaj z DDV</span>
                    <span className="font-cormorant text-2xl text-stone-800">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>

                  <CheckoutButton />

                  <div className="mt-4 flex items-center justify-center gap-2">
                    <div className="w-6 h-4 bg-stone-300 rounded-sm" />
                    <div className="w-6 h-4 bg-stone-300 rounded-sm" />
                    <div className="w-6 h-4 bg-stone-300 rounded-sm" />
                    <span className="font-jost text-xs text-stone-400 ml-1">Varno plačilo</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
