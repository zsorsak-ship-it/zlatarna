"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-stone-900">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1800&q=80')",
        }}
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/60 to-stone-900/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-stone-900/30" />

      {/* Animated gold lines */}
      <motion.div
        className="absolute left-[8%] top-0 bottom-0 w-px"
        style={{ background: "linear-gradient(to bottom, transparent, #c9a96e40, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[8.3%] top-0 bottom-0 w-px"
        style={{ background: "linear-gradient(to bottom, transparent, #c9a96e20, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.7, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32">
        <div className="max-w-2xl">

          {/* Eyebrow */}
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="w-8 h-px bg-gold" />
            <p className="font-jost text-[10px] tracking-[0.5em] uppercase text-gold">
              Premium kristalna steklovina
            </p>
          </motion.div>

          {/* Main heading */}
          <div className="overflow-hidden mb-3">
            <motion.h1
              className="font-cormorant text-6xl md:text-7xl lg:text-8xl text-white font-light leading-[0.9]"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Eleganca,
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-3">
            <motion.h1
              className="font-cormorant text-6xl md:text-7xl lg:text-8xl font-light leading-[0.9]"
              style={{ color: "#e8d5a3" }}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <em>ki traja</em>
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-10">
            <motion.h1
              className="font-cormorant text-6xl md:text-7xl lg:text-8xl text-white font-light leading-[0.9]"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              vecno.
            </motion.h1>
          </div>

          {/* Divider */}
          <motion.div
            className="h-px bg-gradient-to-r from-gold to-transparent mb-8"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 1, delay: 1 }}
          />

          {/* Description */}
          <motion.p
            className="font-jost text-base text-stone-300 leading-relaxed mb-10 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            Rocno izdelane kristalne posode, kozarci in dekorativni predmeti,
            ki pretvorijo vsak trenutek v posebno priložnost.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <Link
              href="/produkti"
              className="group relative inline-flex items-center gap-3 bg-gold hover:bg-gold-dark text-white font-jost text-xs tracking-[0.3em] uppercase px-8 py-4 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">Brskaj po zbirki</span>
              <motion.span
                className="relative z-10 w-4 h-px bg-white inline-block"
                whileHover={{ width: 24 }}
              />
            </Link>
            <Link
              href="/kategorija/darilni-seti"
              className="inline-flex items-center gap-3 border border-white/30 hover:border-gold text-white hover:text-gold font-jost text-xs tracking-[0.3em] uppercase px-8 py-4 transition-all duration-300"
            >
              Darilni Seti
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-gold/60 to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}