// src/app/kategorija/[slug]/page.tsx
import { redirect } from "next/navigation";
import { CATEGORIES } from "@/types";

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = CATEGORIES.find((c) => c.slug === params.slug);
  if (!cat) redirect("/produkti");
  redirect(`/produkti?kategorija=${params.slug}`);
}
