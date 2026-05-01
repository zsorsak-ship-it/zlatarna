// src/app/kontakt/page.tsx
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, Loader2 } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending (connect to your email service / Resend / etc.)
    await new Promise((r) => setTimeout(r, 1500));
    toast.success("Sporočilo poslano! Odgovorili vam bomo v najkrajšem možnem času.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setLoading(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: "Naslov",
      lines: ["Steklarska ulica 12", "1000 Ljubljana, Slovenija"],
    },
    {
      icon: Phone,
      label: "Telefon",
      lines: ["+386 41 234 567"],
      href: "tel:+38641234567",
    },
    {
      icon: Mail,
      label: "E-pošta",
      lines: ["info@zlatarna.si"],
      href: "mailto:info@zlatarna.si",
    },
    {
      icon: Clock,
      label: "Delovni čas",
      lines: ["Pon–Pet: 9:00–18:00", "Sob: 9:00–13:00", "Ned: Zaprto"],
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-[88px]">
        {/* Hero */}
        <section className="bg-stone-900 py-24 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1600&q=80')" }}
          />
          <div className="relative container-luxury">
            <motion.p
              className="font-jost text-[10px] tracking-[0.5em] uppercase text-gold mb-5"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            >
              Stopite v stik
            </motion.p>
            <motion.h1
              className="heading-serif text-5xl md:text-7xl text-white mb-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            >
              Kontakt
            </motion.h1>
            <div className="gold-divider mx-auto" />
            <motion.p
              className="font-jost text-stone-300 max-w-xl mx-auto"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            >
              Z veseljem vam pomagamo pri izbiri popolnega kristalnega kosa ali darilnega seta.
            </motion.p>
          </div>
        </section>

        {/* Content */}
        <section className="section-padding bg-ivory">
          <div className="container-luxury">
            <div className="grid lg:grid-cols-5 gap-16">
              {/* Contact info */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="heading-serif text-3xl text-stone-800 mb-2">
                    Radi vas slišimo
                  </h2>
                  <div className="w-8 h-px bg-gold" />
                </div>
                <p className="font-jost text-stone-600 leading-relaxed">
                  Ali imate vprašanje o izdelku, naročilu ali dostavi? Smo tukaj 
                  za vas. Odgovorimo na vsako sporočilo osebno.
                </p>

                <div className="space-y-6">
                  {contactInfo.map(({ icon: Icon, label, lines, href }) => (
                    <div key={label} className="flex gap-4">
                      <div className="w-10 h-10 bg-champagne border border-pearl flex items-center justify-center shrink-0">
                        <Icon size={16} className="text-gold" />
                      </div>
                      <div>
                        <p className="font-jost text-xs tracking-widest uppercase text-stone-400 mb-1">
                          {label}
                        </p>
                        {lines.map((line, i) =>
                          href && i === 0 ? (
                            <a
                              key={i}
                              href={href}
                              className="block font-jost text-sm text-stone-700 hover:text-gold transition-colors"
                            >
                              {line}
                            </a>
                          ) : (
                            <p key={i} className="font-jost text-sm text-stone-700">
                              {line}
                            </p>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact form */}
              <div className="lg:col-span-3">
                <form onSubmit={handleSubmit} className="bg-white border border-pearl p-8 space-y-5">
                  <h2 className="heading-serif text-2xl text-stone-800 mb-6">
                    Pošljite nam sporočilo
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-jost text-xs tracking-widest uppercase text-stone-500 block mb-1.5">
                        Ime in priimek *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        className="input-field"
                        placeholder="Ana Novak"
                      />
                    </div>
                    <div>
                      <label className="font-jost text-xs tracking-widest uppercase text-stone-500 block mb-1.5">
                        E-pošta *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        className="input-field"
                        placeholder="ana@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-jost text-xs tracking-widest uppercase text-stone-500 block mb-1.5">
                        Telefon
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="input-field"
                        placeholder="+386 41 ..."
                      />
                    </div>
                    <div>
                      <label className="font-jost text-xs tracking-widest uppercase text-stone-500 block mb-1.5">
                        Zadeva *
                      </label>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        required
                        className="input-field"
                      >
                        <option value="">Izberite...</option>
                        <option value="produkt">Vprašanje o izdelku</option>
                        <option value="narocilo">Vprašanje o naročilu</option>
                        <option value="darilo">Svetovanje za darilo</option>
                        <option value="vracilo">Vračilo / zamenjava</option>
                        <option value="ostalo">Ostalo</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-jost text-xs tracking-widest uppercase text-stone-500 block mb-1.5">
                      Sporočilo *
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Vaše sporočilo..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-stone-800 text-white font-jost text-xs tracking-[0.2em] uppercase hover:bg-gold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <><Loader2 size={16} className="animate-spin" /> Pošiljam...</>
                    ) : (
                      <><Send size={16} /> Pošlji sporočilo</>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
