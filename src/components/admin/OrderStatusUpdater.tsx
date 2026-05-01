"use client";
// src/components/admin/OrderStatusUpdater.tsx
import { useState } from "react";
import { orderStatusLabels } from "@/lib/utils";
import toast from "react-hot-toast";

const ALL_STATUSES = [
  "PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED",
] as const;

interface Props {
  orderId: string;
  currentStatus: string;
}

export default function OrderStatusUpdater({ orderId, currentStatus }: Props) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const handleChange = async (newStatus: string) => {
    if (newStatus === status) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/narocila/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error();
      setStatus(newStatus);
      toast.success("Status posodobljen");
    } catch {
      toast.error("Napaka pri posodabljanju statusa");
    } finally {
      setLoading(false);
    }
  };

  return (
    <select
      value={status}
      onChange={(e) => handleChange(e.target.value)}
      disabled={loading}
      className="font-jost text-xs border border-stone-300 px-3 py-2 bg-white focus:outline-none focus:border-gold disabled:opacity-50"
    >
      {ALL_STATUSES.map((s) => (
        <option key={s} value={s}>
          {orderStatusLabels[s]}
        </option>
      ))}
    </select>
  );
}
