// src/lib/stripe.ts
import Stripe from "stripe";

// Server-side Stripe instance
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
  typescript: true,
});

// Currency formatting
export function formatPrice(amount: number, currency = "EUR"): string {
  return new Intl.NumberFormat("sl-SI", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

// Convert EUR to cents for Stripe
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}
