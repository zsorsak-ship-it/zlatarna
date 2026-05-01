// src/app/narocilo/uspeh/page.tsx
"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Package, Mail, ArrowRight } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function SuccessPage() {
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
    <>
      <Header />
      <main className="pt-[88px] min-h-screen bg-ivory flex items-center">
        <div className="container-luxury py-20">
          <div className="max-w-2xl mx-auto text-center">
            {/* Success animation */}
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
                Plačilo uspešno
              </p>
              <h1 className="heading-serif text-4xl md:text-5xl text-stone-800 mb-4">
                Hvala za vaše naročilo!
              </h1>
              <div className="gold-divider" />
              <p className="font-jost text-base text-stone-600 leading-relaxed mb-10">
                Vaše naročilo je bilo uspešno sprejeto. Kmalu boste prejeli 
                potrditveni e-mail z vsemi podrobnostmi. Vaše kristalne zaklada 
                bomo skrbno zapakirali in odposlali v najkrajšem možnem času.
              </p>
            </motion.div>

            {/* Steps */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid sm:grid-cols-3 gap-4 mb-10"
            >
              {[
                {
                  icon: CheckCircle,
                  title: "Naročilo sprejeto",
                  desc: "Vaše naročilo je v obdelavi",
                  active: true,
                },
                {
                  icon: Package,
                  title: "Pakiranje",
                  desc: "Skrbno zavijamo v svilo",
                  active: false,
                },
                {
                  icon: Mail,
                  title: "Dostava",
                  desc: "1–3 delovni dnevi",
                  active: false,
                },
              ].map(({ icon: Icon, title, desc, active }) => (
                <div
                  key={title}
                  className={`p-5 border text-left ${
                    active
                      ? "border-gold bg-champagne"
                      : "border-pearl bg-white"
                  }`}
                >
                  <Icon
                    size={20}
                    className={active ? "text-gold mb-2" : "text-stone-300 mb-2"}
                  />
                  <p className="font-jost font-medium text-sm text-stone-700">{title}</p>
                  <p className="font-jost text-xs text-stone-400 mt-0.5">{desc}</p>
                </div>
              ))}
            </motion.div>

            {/* Session ID for reference */}
            {sessionId && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="bg-stone-50 border border-stone-200 px-4 py-3 rounded mb-8"
              >
                <p className="font-jost text-xs text-stone-400">
                  Referenčna številka:{" "}
                  <span className="text-stone-600 font-mono">{sessionId}</span>
                </p>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/produkti" className="btn-primary inline-flex items-center gap-2">
                Nadaljuj nakupovanje
                <ArrowRight size={14} />
              </Link>
              <Link href="/kontakt" className="btn-secondary inline-block">
                Kontaktirajte nas
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
