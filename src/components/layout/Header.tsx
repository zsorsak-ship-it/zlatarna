"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import CartDrawer from "@/components/shop/CartDrawer";

const navLinks = [
  { href: "/produkti", label: "Vsi Izdelki" },
  { href: "/kategorija/posode", label: "Posode" },
  { href: "/kategorija/kozarci", label: "Kozarci" },
  { href: "/kategorija/dekoracija", label: "Dekoracija" },
  { href: "/kategorija/darilni-seti", label: "Darilni Seti" },
  { href: "/o-nas", label: "O Nas" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top announcement bar */}
        <motion.div
          className="bg-stone-800 text-ivory text-center py-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="font-jost text-[10px] tracking-[0.3em] uppercase">
            Brezplacna dostava nad 150€ &nbsp;·&nbsp; Rocna izdelava &nbsp;·&nbsp; Premium pakiranje
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-4">

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-stone-700 hover:text-gold transition-colors"
            >
              <Menu size={22} />
            </button>

            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              {/* Decorative diamond */}
              <motion.div
                className="hidden sm:flex w-8 h-8 border border-gold/40 rotate-45 items-center justify-center group-hover:border-gold transition-colors duration-500"
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.4 }}
              >
                <div className="w-1.5 h-1.5 bg-gold rounded-full" />
              </motion.div>
              {/* Text */}
              <div className="flex items-baseline gap-2">
                <span className="font-cormorant text-2xl md:text-3xl font-light tracking-[0.15em] text-stone-800 group-hover:text-stone-900 transition-colors">
                  ZLATARNA
                </span>
                <span className="font-jost text-[10px] tracking-[0.3em] text-gold uppercase font-medium">
                  Kristal
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="relative font-jost text-[11px] tracking-[0.15em] uppercase text-stone-600 hover:text-stone-900 transition-colors duration-200 group"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300 ease-out" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Cart */}
            <motion.button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-stone-600 hover:text-stone-900 transition-colors group"
              whileTap={{ scale: 0.9 }}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 left-0 bottom-0 z-50 w-72 bg-white flex flex-col"
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 200 }}
            >
              {/* Mobile header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
                <div className="flex items-baseline gap-2">
                  <span className="font-cormorant text-xl tracking-[0.15em] text-stone-800">ZLATARNA</span>
                  <span className="font-jost text-[9px] tracking-widest text-gold uppercase">Kristal</span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-stone-400 hover:text-stone-700 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Mobile nav links */}
              <nav className="flex flex-col py-6 px-4 gap-1 flex-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, ease: "easeOut" }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 font-jost text-sm tracking-widest uppercase text-stone-600 hover:text-gold hover:bg-stone-50 transition-all rounded-sm group"
                    >
                      <span className="w-0 h-px bg-gold group-hover:w-4 transition-all duration-300" />
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile footer */}
              <div className="px-6 py-5 border-t border-stone-100">
                <p className="font-jost text-xs text-stone-400">info@zlatarna.si</p>
                <p className="font-jost text-xs text-stone-400 mt-0.5">+386 41 234 567</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}