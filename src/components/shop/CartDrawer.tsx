"use client";
// src/components/shop/CartDrawer.tsx
import { Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/utils";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, total, removeItem, updateQuantity, count } = useCart();

  const shippingFree = total >= 150;
  const shippingCost = shippingFree ? 0 : 7.9;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-96 bg-ivory shadow-2xl flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-pearl">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-gold" />
                <h2 className="font-cormorant text-xl tracking-wide">
                  Košarica{" "}
                  <span className="text-stone-400 font-light text-lg">({count})</span>
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-stone-500 hover:text-stone-800 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free shipping banner */}
            {!shippingFree && (
              <div className="bg-champagne px-6 py-3 text-center">
                <p className="font-jost text-xs text-stone-600">
                  Dodajte še{" "}
                  <strong>{formatPrice(150 - total)}</strong> za brezplačno dostavo
                </p>
                <div className="mt-1.5 h-1 bg-pearl rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold transition-all duration-500"
                    style={{ width: `${Math.min((total / 150) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}
            {shippingFree && (
              <div className="bg-emerald-50 px-6 py-2 text-center border-b border-emerald-100">
                <p className="font-jost text-xs text-emerald-700">
                  ✓ Brezplačna dostava
                </p>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="w-20 h-20 rounded-full bg-pearl flex items-center justify-center">
                    <ShoppingBag size={32} className="text-stone-300" />
                  </div>
                  <div>
                    <p className="font-cormorant text-2xl text-stone-600 mb-2">
                      Košarica je prazna
                    </p>
                    <p className="font-jost text-sm text-stone-400">
                      Odkrijte našo zbirko premium kristalov
                    </p>
                  </div>
                  <Link
                    href="/produkti"
                    onClick={onClose}
                    className="btn-primary mt-4"
                  >
                    Brskaj po izdelkih
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-pearl">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.li
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="py-4 flex gap-4"
                      >
                        {/* Image */}
                        <Link
                          href={`/produkt/${item.product.slug}`}
                          onClick={onClose}
                          className="shrink-0"
                        >
                          <div className="w-20 h-20 bg-cream overflow-hidden relative">
                            <Image
                              src={item.product.images?.[0] || "/images/placeholder.jpg"}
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
                          <Link
                            href={`/produkt/${item.product.slug}`}
                            onClick={onClose}
                          >
                            <h3 className="font-cormorant text-base font-light leading-tight hover:text-gold-dark transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="font-jost text-sm text-gold mt-0.5">
                            {formatPrice(item.product.price)}
                          </p>

                          {/* Quantity controls */}
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center border border-pearl">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-gold transition-colors"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-8 text-center font-jost text-sm">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center text-stone-500 hover:text-gold transition-colors"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="text-stone-400 hover:text-red-500 transition-colors ml-auto"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-pearl px-6 py-5 space-y-4">
                <div className="space-y-2 text-sm font-jost">
                  <div className="flex justify-between text-stone-600">
                    <span>Vmesni seštevek</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Dostava</span>
                    <span>
                      {shippingFree ? (
                        <span className="text-emerald-600">Brezplačno</span>
                      ) : (
                        formatPrice(shippingCost)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between font-medium text-stone-800 pt-2 border-t border-pearl">
                    <span>Skupaj</span>
                    <span className="font-cormorant text-lg">
                      {formatPrice(total + shippingCost)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/kosarica"
                  onClick={onClose}
                  className="block w-full py-4 bg-stone-800 text-white text-center font-jost text-xs tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-300"
                >
                  Zaključi nakup
                </Link>
                <button
                  onClick={onClose}
                  className="block w-full text-center font-jost text-xs tracking-widest uppercase text-stone-500 hover:text-gold transition-colors"
                >
                  Nadaljuj z nakupovanjem
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
