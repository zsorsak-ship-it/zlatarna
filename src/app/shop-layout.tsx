// src/app/(shop)/layout.tsx
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="pt-[88px]"> {/* offset for fixed header + top bar */}
        {children}
      </main>
      <Footer />
    </>
  );
}
