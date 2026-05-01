"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Package, Mail, ArrowRight } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { clearCart } = useCart();
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    if (!cleared && sessionId) {
      clearCart();
      setCleared(true);
    }
  }, [sessionId, cleared, clearCart]);

  return (
    <div className="max-w-2xl mx-auto text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 20, delay: 0.2 }}
        className="w-24 h-24 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center mx-auto mb-8"
      >
        <CheckCircle size={48} className="text-emerald-500" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-4">
          Placilo uspesno
        </p>
        <h1 className="heading-serif text-4xl md:text-5xl text-stone-800 mb-4">
          Hvala za vase narocilo!
        </h1>
        <div className="gold-divider" />
        <p className="font-jost text-base text-stone-600 leading-relaxed mb-10">
          Vase narocilo je bilo uspesno sprejeto. Kmalu boste prejeli
          potrditveni e-mail z vsemi podrobnostmi.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid sm:grid-cols-3 gap-4 mb-10"
      >
        {[
          { icon: CheckCircle, title: "Narocilo sprejeto", desc: "V obdelavi", active: true },
          { icon: Package, title: "Pakiranje", desc: "Skrbno zavijamo", active: false },
          { icon: Mail, title: "Dostava", desc: "1-3 delovni dnevi", active: false },
        ].map(({ icon: Icon, title, desc, active }) => (
          <div key={title} className={`p-5 border text-left ${active ? "border-gold bg-champagne" : "border-pearl bg-white"}`}>
            <Icon size={20} className={active ? "text-gold mb-2" : "text-stone-300 mb-2"} />
            <p className="font-jost font-medium text-sm text-stone-700">{title}</p>
            <p className="font-jost text-xs text-stone-400 mt-0.5">{desc}</p>
          </div>
        ))}
      </motion.div>

      {sessionId && (
        <div className="bg-stone-50 border border-stone-200 px-4 py-3 mb-8">
          <p className="font-jost text-xs text-stone-400">
            Referencna stevilka: <span className="text-stone-600 font-mono">{sessionId}</span>
          </p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/produkti" className="btn-primary inline-flex items-center gap-2">
          Nadaljuj nakupovanje <ArrowRight size={14} />
        </Link>
        <Link href="/kontakt" className="btn-secondary inline-block">
          Kontaktirajte nas
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <>
      <Header />
      <main className="pt-[88px] min-h-screen bg-ivory flex items-center">
        <div className="container-luxury py-20">
          <Suspense fallback={<div className="text-center font-cormorant text-2xl">Nalaga...</div>}>
            <SuccessContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}