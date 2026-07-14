"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const presetAmounts = [25, 50, 100, 250];

export function DonateForm() {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [amount, setAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const effectiveAmount = customAmount ? Number(customAmount) : amount;

  async function handleDonate() {
    setNotice(null);

    if (!effectiveAmount || effectiveAmount < 1) {
      setNotice("Enter a donation amount of at least $1.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: effectiveAmount, frequency }),
      });
      const data = await res.json();

      if (!res.ok) {
        setNotice(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      window.location.href = data.url;
    } catch {
      setNotice("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        role="radiogroup"
        aria-label="Donation frequency"
        className="grid grid-cols-2 gap-2 rounded-lg bg-plum-50 p-1"
      >
        {(["once", "monthly"] as const).map((f) => (
          <button
            key={f}
            type="button"
            role="radio"
            aria-checked={frequency === f}
            onClick={() => setFrequency(f)}
            className={cn(
              "rounded-md py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer",
              frequency === f
                ? "bg-white text-plum-900 shadow-sm"
                : "text-plum-900/60 hover:text-plum-900"
            )}
          >
            {f === "once" ? "One-time" : "Monthly"}
          </button>
        ))}
      </div>

      <div>
        <p className="text-sm font-medium text-plum-900">Choose an amount</p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {presetAmounts.map((preset) => (
            <button
              key={preset}
              type="button"
              aria-pressed={amount === preset && !customAmount}
              onClick={() => {
                setAmount(preset);
                setCustomAmount("");
              }}
              className={cn(
                "rounded-md border py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer",
                amount === preset && !customAmount
                  ? "border-berry-600 bg-berry-600 text-ivory"
                  : "border-plum-100 text-plum-900 hover:border-berry-600/50"
              )}
            >
              ${preset}
            </button>
          ))}
        </div>

        <label htmlFor="custom-amount" className="mt-3 block text-sm font-medium text-plum-900">
          Or enter a custom amount
        </label>
        <div className="mt-1.5 flex items-center rounded-md border border-plum-100 bg-white px-3 focus-within:border-berry-600 focus-within:ring-2 focus-within:ring-berry-600/20">
          <span className="text-sm text-plum-900/60">$</span>
          <input
            id="custom-amount"
            type="number"
            inputMode="decimal"
            min={1}
            placeholder="75"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            className="h-11 w-full bg-transparent px-2 text-sm text-plum-900 outline-none"
          />
        </div>
      </div>

      {notice && (
        <p role="alert" className="text-sm text-berry-600">
          {notice}
        </p>
      )}

      <button
        type="button"
        onClick={handleDonate}
        disabled={loading}
        className="inline-flex items-center justify-center rounded-md bg-berry-600 px-6 py-3 text-sm font-medium text-ivory transition-colors duration-200 cursor-pointer hover:bg-plum-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading
          ? "Redirecting..."
          : `Donate $${effectiveAmount || 0}${frequency === "monthly" ? "/month" : ""}`}
      </button>
    </div>
  );
}
