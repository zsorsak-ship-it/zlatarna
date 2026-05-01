// src/components/layout/Footer.tsx
import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <p className="font-cormorant text-3xl text-white tracking-[0.2em] font-light">ZLATARNA</p>
              <p className="text-[9px] tracking-[0.35em] text-gold font-jost uppercase mt-0.5">KRISTAL</p>
            </div>
            <p className="font-jost text-sm leading-relaxed text-stone-400 mb-6">
              Premium kristalna steklovina za zahtevne kupce. Vsak kos je rocno ustvarjen z ljubeznijo do tradicije.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 border border-stone-700 hover:border-gold flex items-center justify-center text-stone-400 hover:text-gold transition-all">
                <Instagram size={15} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 border border-stone-700 hover:border-gold flex items-center justify-center text-stone-400 hover:text-gold transition-all">
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-jost text-xs tracking-[0.25em] uppercase text-white mb-6">Kategorije</h3>
            <ul className="space-y-3">
              {[
                { href: "/kategorija/posode", label: "Kristalne Posode" },
                { href: "/kategorija/kozarci", label: "Kozarci" },
                { href: "/kategorija/dekoracija", label: "Dekoracija" },
                { href: "/kategorija/darilni-seti", label: "Darilni Seti" },
                { href: "/produkti", label: "Vsi Izdelki" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-jost text-sm text-stone-400 hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-jost text-xs tracking-[0.25em] uppercase text-white mb-6">Informacije</h3>
            <ul className="space-y-3">
              {[
                { href: "/o-nas", label: "O Nas" },
                { href: "/kontakt", label: "Kontakt" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-jost text-sm text-stone-400 hover:text-gold transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-jost text-xs tracking-[0.25em] uppercase text-white mb-6">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
                <span className="font-jost text-sm text-stone-400">
                  Steklarska ulica 12<br />1000 Ljubljana
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-gold shrink-0" />
                <a href="tel:+38641234567" className="font-jost text-sm text-stone-400 hover:text-gold transition-colors">
                  +386 41 234 567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-gold shrink-0" />
                <a href="mailto:info@zlatarna.si" className="font-jost text-sm text-stone-400 hover:text-gold transition-colors">
                  info@zlatarna.si
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="container-luxury py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-jost text-xs text-stone-500">
            2024 Zlatarna Kristal. Vse pravice pridrzane.
          </p>
          <p className="font-jost text-xs text-stone-600">Varno placilo s Stripe</p>
        </div>
      </div>
    </footer>
  );
}