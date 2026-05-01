// src/types/index.ts

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number | null;
  images: string[]; // parsed from JSON
  category: string;
  stock: number;
  featured: boolean;
  active: boolean;
  weight?: number | null;
  dimensions?: { width: number; height: number; depth: number } | null;
  material?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  count: number;
}

export interface Order {
  id: string;
  stripeSessionId?: string | null;
  stripePaymentId?: string | null;
  status: OrderStatus;
  totalAmount: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string | null;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  postalCode: string;
  country: string;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
  items: OrderItemWithProduct[];
}

export interface OrderItemWithProduct {
  id: string;
  quantity: number;
  price: number;
  product: Product;
}

export type OrderStatus =
  | "PENDING"
  | "PAID"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED"
  | "REFUNDED";

export const CATEGORIES = [
  { slug: "posode", name: "Kristalne posode", icon: "🫙" },
  { slug: "kozarci", name: "Kozarci", icon: "🥂" },
  { slug: "dekoracija", name: "Dekoracija", icon: "✨" },
  { slug: "darilni-seti", name: "Darilni seti", icon: "🎁" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
