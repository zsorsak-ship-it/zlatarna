// src/app/o-nas/page.tsx
"use client";
import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const values = [
  {
    title: "Ročna Izdelava",
    desc: "Vsak kos ustvarijo naši mojstri steklarski obrtniki z roko. Nobena mašina ne more nadomestiti dotika izkušenih rok.",
    icon: "🤲",
  },
  {
    title: "Premium Materiali",
    desc: "Uporabljamo izključno certificiran kristal z visoko vsebnostjo svinca in brezsvinčeve alternative evropskih proizvajalcev.",
    icon: "💎",
  },
  {
    title: "Trajnost",
    desc: "Naši kristalni kosi so oblikovani tako, da trajajo generacije. Kupujete enkrat za vse življenje.",
    icon: "♾️",
  },
  {
    title: "Elegantno Pakiranje",
    desc: "Vsak naročen kos pride v luksuzni embalaži — svilnat papir, magnetna škatla, ročno napisana kartica.",
    icon: "🎁",
  },
];

const team = [
  {
    name: "Marjan Kristal",
    role: "Ustanovitelj & Mojster Steklar",
    bio: "Z 35-letnimi izkušnjami v kristalni umetnosti, Marjan je tisti, ki nosi tradicijo in prenaša znanje naprej.",
    initials: "MK",
  },
  {
    name: "Ana Zlatič",
    role: "Kreativna Direktorica",
    bio: "Ana oblikuje vsako novo linijo z globokim razumevanjem sodobne estetike in jahrhundert stare tradicije.",
    initials: "AZ",
  },
  {
    name: "Luka Srebnar",
    role: "Vodja Kakovosti",
    bio: "Luka zagotavlja, da vsak kos, ki zapusti naš atelje, ustreza najvišjim standardom kakovosti.",
    initials: "LS",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-[88px]">
        {/* Hero */}
        <section className="relative bg-stone-900 py-28 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560343776-97e7d202ff0e?w=1600&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 to-stone-900" />
          <div className="container-luxury relative text-center">
            <motion.p
              className="font-jost text-[10px] tracking-[0.5em] uppercase text-gold mb-5"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            >
              Naša zgodba
            </motion.p>
            <motion.h1
              className="heading-serif text-5xl md:text-7xl text-white mb-6"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            >
              O Zlatarni Kristal
            </motion.h1>
            <motion.div className="gold-divider" initial={{ width: 0 }} animate={{ width: 64 }} transition={{ delay: 0.6 }} />
            <motion.p
              className="font-jost text-base text-stone-300 max-w-2xl mx-auto"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            >
              Od leta 1987 ustvarjamo kristalno lepoto, ki navdihuje in traja.
            </motion.p>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding bg-ivory">
          <div className="container-luxury">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-4">
                  1987 – danes
                </p>
                <h2 className="heading-serif text-4xl text-stone-800 mb-6">
                  Rojena iz strasti do kristalne umetnosti
                </h2>
                <div className="space-y-4 font-jost text-base text-stone-600 leading-relaxed">
                  <p>
                    Zlatarna Kristal je bila ustanovljena leta 1987, ko je Marjan Kristal, 
                    mlad steklarski mojster iz Bohinja, odprl svojo prvo delavnico v 
                    središču Ljubljane. Njegova vizija je bila preprosta: ustvarjati kristalne 
                    kose, ki presegajo pričakovanja in navdihujejo generacije.
                  </p>
                  <p>
                    Danes, skoraj četrt stoletja pozneje, Zlatarna Kristal ostaja družinsko 
                    podjetje s predanostjo ročni izdelavi in kakovosti. Vsak kos, ki zapusti 
                    naš atelje, nosi pečat te tradicije.
                  </p>
                  <p>
                    Naša spletna trgovina vam omogoča, da te zaklada dostavimo neposredno 
                    k vam domov — zavite v svileni papir in zapakirane z enako skrbnostjo, 
                    kot bi jih izbrali v naši fizični galeriji.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="aspect-[4/5] bg-stone-200 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=800&q=80"
                    alt="Steklarska delavnica"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-gold opacity-30" />
                <div className="absolute -top-6 -right-6 w-24 h-24 border border-gold opacity-20" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-champagne">
          <div className="container-luxury">
            <div className="text-center mb-14">
              <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-4">Naše vrednote</p>
              <h2 className="heading-serif text-4xl text-stone-800">Zakaj Zlatarna Kristal?</h2>
              <div className="gold-divider" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-ivory p-8 text-center border border-pearl"
                >
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-cormorant text-xl text-stone-800 mb-3">{v.title}</h3>
                  <p className="font-jost text-sm text-stone-500 leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section-padding bg-ivory">
          <div className="container-luxury">
            <div className="text-center mb-14">
              <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-4">Ekipa</p>
              <h2 className="heading-serif text-4xl text-stone-800">Ljudje za Zlatarno</h2>
              <div className="gold-divider" />
            </div>
            <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-stone-800 flex items-center justify-center mx-auto mb-4">
                    <span className="font-cormorant text-2xl text-gold">{member.initials}</span>
                  </div>
                  <h3 className="font-cormorant text-lg text-stone-800 mb-0.5">{member.name}</h3>
                  <p className="font-jost text-xs text-gold tracking-wide mb-3">{member.role}</p>
                  <p className="font-jost text-sm text-stone-500 leading-relaxed">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-stone-900 text-center">
          <div className="container-luxury">
            <h2 className="heading-serif text-4xl text-white mb-4">Pripravljeni za nakup?</h2>
            <p className="font-jost text-stone-400 mb-8">Odkrijte našo celotno zbirko kristalnih zakladov.</p>
            <a
              href="/produkti"
              className="inline-block bg-gold hover:bg-gold-dark text-white font-jost text-xs tracking-[0.3em] uppercase px-12 py-4 transition-colors"
            >
              Ogled zbirke
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
