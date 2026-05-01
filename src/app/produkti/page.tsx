// src/app/produkti/page.tsx
import { prisma } from "@/lib/prisma";
import { parseProductImages } from "@/lib/utils";
import ProductsGrid from "@/components/shop/ProductsGrid";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Metadata } from "next";
import { CATEGORIES } from "@/types";

export const metadata: Metadata = {
  title: "Vsi Izdelki",
  description: "Celotna zbirka premium kristalnih posod, kozarcev, dekoracije in darilnih setov.",
};

interface Props {
  searchParams: { kategorija?: string; sort?: string };
}

async function getProducts(category?: string, sort?: string) {
  const orderBy: Record<string, string> = {};
  if (sort === "price_asc") orderBy.price = "asc";
  else if (sort === "price_desc") orderBy.price = "desc";
  else if (sort === "name") orderBy.name = "asc";
  else orderBy.createdAt = "desc";

  const products = await prisma.product.findMany({
    where: {
      active: true,
      ...(category ? { category } : {}),
    },
    orderBy,
  });
  return products.map(parseProductImages);
}

export default async function ProductsPage({ searchParams }: Props) {
  const products = await getProducts(searchParams.kategorija, searchParams.sort);

  return (
    <>
      <Header />
      <main className="pt-[88px]">
        {/* Page header */}
        <div className="bg-champagne py-16 text-center border-b border-pearl">
          <p className="font-jost text-[10px] tracking-[0.4em] uppercase text-gold mb-3">
            Naša zbirka
          </p>
          <h1 className="heading-serif text-4xl md:text-6xl text-stone-800">
            {searchParams.kategorija
              ? CATEGORIES.find((c) => c.slug === searchParams.kategorija)?.name || "Kategorija"
              : "Vsi Izdelki"}
          </h1>
          <div className="gold-divider" />
          <p className="font-jost text-sm text-stone-500">
            {products.length} {products.length === 1 ? "izdelek" : "izdelkov"}
          </p>
        </div>

        <div className="section-padding bg-ivory">
          <div className="container-luxury">
            <ProductsGrid products={products} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
