// src/app/not-found.tsx
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-[88px] min-h-screen bg-ivory flex items-center">
        <div className="container-luxury py-20 text-center">
          <p className="font-cormorant text-8xl md:text-[12rem] text-stone-100 font-light leading-none mb-0 select-none">
            404
          </p>
          <div className="-mt-8 relative z-10">
            <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-4">
              Stran ni najdena
            </p>
            <h1 className="heading-serif text-4xl text-stone-800 mb-4">
              Ta stran ne obstaja
            </h1>
            <div className="gold-divider" />
            <p className="font-jost text-stone-500 mb-8">
              Morda ste vnesli napačen naslov ali pa je bila stran premaknjena.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/" className="btn-primary">
                Domov
              </Link>
              <Link href="/produkti" className="btn-secondary">
                Vsi Izdelki
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
