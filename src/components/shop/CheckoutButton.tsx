"use client";
// src/components/shop/CheckoutButton.tsx
import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { Loader2, Lock } from "lucide-react";
import toast from "react-hot-toast";

export default function CheckoutButton() {
  const { items, total } = useCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
            price: i.product.price,
            name: i.product.name,
            image: i.product.images?.[0],
          })),
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Napaka pri plačilu");
      }

      const { url } = await res.json();
      window.location.href = url; // Redirect to Stripe Checkout
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Napaka pri plačilu. Poskusite znova.");
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleCheckout}
      disabled={loading || items.length === 0}
      className="w-full py-4 bg-stone-800 text-white font-jost text-sm tracking-[0.2em] uppercase hover:bg-gold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3"
    >
      {loading ? (
        <>
          <Loader2 size={18} className="animate-spin" />
          Preusmerjam...
        </>
      ) : (
        <>
          <Lock size={16} />
          Zaključi nakup
        </>
      )}
    </button>
  );
}
