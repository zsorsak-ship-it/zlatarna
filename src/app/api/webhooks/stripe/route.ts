// src/app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as {
      id: string;
      payment_intent: string | null;
      amount_total: number | null;
      currency: string | null;
      metadata: { items?: string } | null;
      shipping_details: {
        address?: {
          line1?: string | null;
          line2?: string | null;
          city?: string | null;
          postal_code?: string | null;
          country?: string | null;
        } | null;
      } | null;
      customer_details: {
        name?: string | null;
        email?: string | null;
        phone?: string | null;
      } | null;
    };

    try {
      const existing = await prisma.order.findUnique({
        where: { stripeSessionId: session.id },
      });
      if (existing) return NextResponse.json({ received: true });

      const itemsMeta = session.metadata?.items;
      if (!itemsMeta) throw new Error("No items metadata");

      const items: { productId: string; quantity: number }[] = JSON.parse(itemsMeta);

      const products = await prisma.product.findMany({
        where: { id: { in: items.map((i) => i.productId) } },
      });

      const totalAmount = session.amount_total ? session.amount_total / 100 : 0;
      const shipping = session.shipping_details;
      const customer = session.customer_details;

      await prisma.order.create({
        data: {
          stripeSessionId: session.id,
          stripePaymentId: session.payment_intent ?? null,
          status: "PAID",
          totalAmount,
          currency: session.currency?.toUpperCase() ?? "EUR",
          customerName: customer?.name ?? "Neznan kupec",
          customerEmail: customer?.email ?? "",
          customerPhone: customer?.phone ?? null,
          addressLine1: shipping?.address?.line1 ?? "",
          addressLine2: shipping?.address?.line2 ?? null,
          city: shipping?.address?.city ?? "",
          postalCode: shipping?.address?.postal_code ?? "",
          country: shipping?.address?.country ?? "",
          items: {
            create: items.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              return {
                productId: item.productId,
                quantity: item.quantity,
                price: product?.price ?? 0,
              };
            }),
          },
        },
      });
    } catch (err) {
      console.error("Order processing error:", err);
      return NextResponse.json({ error: "Order processing failed" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}