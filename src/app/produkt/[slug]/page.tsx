// src/app/produkt/[slug]/page.tsx
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseProductImages } from "@/lib/utils";
import ProductDetail from "@/components/shop/ProductDetail";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Metadata } from "next";

interface Props {
  params: { slug: string };
}

async function getProduct(slug: string) {
  const p = await prisma.product.findUnique({ where: { slug, active: true } });
  if (!p) return null;
  return parseProductImages(p);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.slug);
  if (!product) return { title: "Izdelek ni najden" };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    openGraph: {
      images: product.images?.[0] ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct(params.slug);
  if (!product) notFound();

  // Get related products (same category, different product)
  const relatedRaw = await prisma.product.findMany({
    where: { category: product.category, slug: { not: product.slug }, active: true },
    take: 4,
  });
  const related = relatedRaw.map(parseProductImages);

  return (
    <>
      <Header />
      <main className="pt-[88px]">
        <ProductDetail product={product} related={related} />
      </main>
      <Footer />
    </>
  );
}
