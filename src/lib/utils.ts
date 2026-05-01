// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Product } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Parse product images from JSON string (stored in DB) to array
export function parseProductImages(product: {
  images: string;
  [key: string]: unknown;
}): Product {
  return {
    ...product,
    images: JSON.parse(product.images as string),
    dimensions: product.dimensions
      ? JSON.parse(product.dimensions as string)
      : null,
  } as Product;
}

// Generate slug from name
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[čć]/g, "c")
    .replace(/[šž]/g, "s")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Format price in EUR (Slovenian locale)
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("sl-SI", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(amount);
}

// Truncate text
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}

// Category display names
export const categoryNames: Record<string, string> = {
  posode: "Kristalne posode",
  kozarci: "Kozarci",
  dekoracija: "Dekoracija",
  "darilni-seti": "Darilni seti",
};

// Order status labels in Slovenian
export const orderStatusLabels: Record<string, string> = {
  PENDING: "V čakanju",
  PAID: "Plačano",
  PROCESSING: "V obdelavi",
  SHIPPED: "Poslano",
  DELIVERED: "Dostavljeno",
  CANCELLED: "Preklicano",
  REFUNDED: "Vrnjeno",
};

export const orderStatusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PAID: "bg-green-100 text-green-800",
  PROCESSING: "bg-blue-100 text-blue-800",
  SHIPPED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
  REFUNDED: "bg-gray-100 text-gray-800",
};
