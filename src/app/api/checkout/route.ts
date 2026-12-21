import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  const { amount, frequency } = await request.json();

  const parsedAmount = Number(amount);
  if (!Number.isFinite(parsedAmount) || parsedAmount < 1) {
    return NextResponse.json(
      { error: "Enter a donation amount of at least $1." },
      { status: 400 }
    );
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    // Payment processing isn't configured yet. Set STRIPE_SECRET_KEY (and
    // STRIPE_PRICE_MONTHLY for recurring donations) in the environment to
    // enable real checkout.
    return NextResponse.json(
      {
        error:
          "Online donations aren't set up yet. Add a STRIPE_SECRET_KEY environment variable to enable checkout.",
      },
      { status: 503 }
    );
  }

  const stripe = new Stripe(secretKey);
  const origin = request.headers.get("origin") ?? new URL(request.url).origin;

  const session = await stripe.checkout.sessions.create({
    mode: frequency === "monthly" ? "subscription" : "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: Math.round(parsedAmount * 100),
          product_data: { name: "Donation to Bedazzled Youth" },
          ...(frequency === "monthly" ? { recurring: { interval: "month" as const } } : {}),
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/donate?success=true`,
    cancel_url: `${origin}/donate?canceled=true`,
  });

  return NextResponse.json({ url: session.url });
}
