// src/app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/hooks/useCart";
import "./globals.css";

// Elegant serif for headings
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

// Clean sans-serif for body
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zlatarna Kristal | Luksuzna kristalna steklovina",
    template: "%s | Zlatarna Kristal",
  },
  description:
    "Premium kristalne posode, kozarci, dekorativno steklo in darilni seti. Ročna izdelava, vrhunska kakovost. Dostavimo po vsej Sloveniji.",
  keywords: ["kristal", "steklovina", "kozarci", "posode", "darilni set", "dekoracija"],
  openGraph: {
    type: "website",
    locale: "sl_SI",
    siteName: "Zlatarna Kristal",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sl" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="bg-ivory text-stone-800 font-jost antialiased">
        <CartProvider>
          {children}
          <Toaster position="bottom-right" />
        </CartProvider>
      </body>
    </html>
  );
}
