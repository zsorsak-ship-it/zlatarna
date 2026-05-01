// src/app/api/checkout/route.ts
import { NextRequest, NextResponse } from "next/server";
import { stripe, toCents } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const CheckoutItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive(),
  price: z.number().positive(),
  name: z.string(),
  image: z.string().optional(),
});

const CheckoutBodySchema = z.object({
  items: z.array(CheckoutItemSchema).min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items } = CheckoutBodySchema.parse(body);

    // Verify products exist and prices match (security: never trust client prices)
    const productIds = items.map((i) => i.productId);
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds }, active: true },
    });

    if (dbProducts.length !== productIds.length) {
      return NextResponse.json(
        { message: "Nekateri izdelki niso na voljo" },
        { status: 400 }
      );
    }

    // Build line items using DB prices (not client-provided prices)
    const lineItems = items.map((item) => {
      const product = dbProducts.find((p) => p.id === item.productId)!;
      const images = JSON.parse(product.images as string) as string[];
      const imageUrl = images?.[0];

      return {
        price_data: {
          currency: "eur",
          product_data: {
            name: product.name,
            description: product.description.slice(0, 300),
            ...(imageUrl && imageUrl.startsWith("http") ? { images: [imageUrl] } : {}),
            metadata: { productId: product.id },
          },
          unit_amount: toCents(product.price),
        },
        quantity: item.quantity,
      };
    });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${baseUrl}/narocilo/uspeh?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/kosarica?canceled=true`,
      locale: "sl",
      shipping_address_collection: {
        allowed_countries: ["SI", "AT", "HR", "IT", "HU", "DE"],
      },
      phone_number_collection: { enabled: true },
      custom_fields: [
        {
          key: "notes",
          label: { type: "custom", custom: "Opomba k naročilu" },
          type: "text",
          optional: true,
        },
      ],
      metadata: {
        items: JSON.stringify(
          items.map((i) => ({ productId: i.productId, quantity: i.quantity }))
        ),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { message: "Neveljavni podatki" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { message: "Napaka strežnika" },
      { status: 500 }
    );
  }
}
