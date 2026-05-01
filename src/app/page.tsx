// src/app/page.tsx
// Root homepage
import { prisma } from "@/lib/prisma";
import { parseProductImages } from "@/lib/utils";
import HeroSection from "@/components/shop/HeroSection";
import CategoriesSection from "@/components/shop/CategoriesSection";
import FeaturedProducts from "@/components/shop/FeaturedProducts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Zlatarna Kristal | Premium Kristalna Steklovina",
  description: "Odkrijte edinstvene kristalne posode, kozarce, dekorativno steklo in darilne sete. Ročna izdelava, vrhunska kakovost.",
};

async function getFeaturedProducts() {
  try {
    const products = await prisma.product.findMany({
      where: { featured: true, active: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    });
    return products.map(parseProductImages);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProducts();
  return (
    <>
      <Header />
      <main className="pt-[88px]">
        <HeroSection />
        <CategoriesSection />
        <Suspense fallback={<div className="h-96 bg-ivory" />}>
          <FeaturedProducts products={featured} />
        </Suspense>
        <BrandStorySection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}

function BrandStorySection() {
  return (
    <section className="section-padding bg-stone-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #c9a96e 0%, transparent 50%)" }} />
      <div className="container-luxury relative">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-6">Naša zgodba</p>
          <h2 className="heading-serif text-4xl md:text-6xl text-white mb-8 leading-tight">
            Tradicija kristalne<br />umetnosti od leta 1987
          </h2>
          <div className="gold-divider" />
          <p className="font-jost text-base text-stone-300 leading-relaxed mb-4">
            Vsak kristalni kos, ki zapusti naše delavnice, nosi pečat desetletij izkušenj in neomajne predanosti kakovosti.
          </p>
          <div className="mt-10">
            <a href="/o-nas" className="inline-block border border-gold text-gold hover:bg-gold hover:text-white font-jost text-xs tracking-[0.25em] uppercase px-10 py-4 transition-all duration-300">
              Spoznajte nas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    { quote: "Kozarci so prišli v čudoviti embalaži in so absolutno prelepi. Kakovost je izjemna.", author: "Maja Kovač", location: "Ljubljana" },
    { quote: "Kupila sem darilni set za poroko. Par je bil navdušen. Pakiranje je bilo tako elegantno.", author: "Petra Novak", location: "Maribor" },
    { quote: "Kristalna vaza Opéra zdaj krasi moj dnevni prostor. Resnično kos umetnosti.", author: "Ana Horvat", location: "Celje" },
  ];
  return (
    <section className="section-padding bg-champagne">
      <div className="container-luxury">
        <div className="text-center mb-14">
          <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-4">Mnenja strank</p>
          <h2 className="heading-serif text-4xl text-stone-800">Zadovoljne stranke</h2>
          <div className="gold-divider" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-ivory p-8 border border-pearl">
              <div className="flex gap-0.5 mb-4">{[...Array(5)].map((_, j) => <span key={j} className="text-gold text-sm">★</span>)}</div>
              <p className="font-cormorant text-lg text-stone-700 leading-relaxed mb-6 italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pearl flex items-center justify-center">
                  <span className="font-cormorant text-lg text-gold">{t.author[0]}</span>
                </div>
                <div>
                  <p className="font-jost text-sm font-medium text-stone-700">{t.author}</p>
                  <p className="font-jost text-xs text-stone-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
