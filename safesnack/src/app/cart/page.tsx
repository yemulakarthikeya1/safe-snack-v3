"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCart, saveCart, cartTotal, type CartLine } from "@/lib/cart";
import { inr } from "@/lib/format";

const WHATSAPP = "919705316483";

export default function CartPage() {
  const [lines, setLines] = useState<CartLine[]>([]);
  useEffect(() => setLines(getCart()), []);
  const update = (next: CartLine[]) => { setLines(next); saveCart(next); };
  const total = cartTotal(lines);
  const waText = encodeURIComponent("Hi SafeSnack, I'd like to order:\n" + lines.map((line) => `${line.qty}x ${line.name} (${line.label})`).join("\n"));

  if (lines.length === 0) {
    return (
      <main className="relative w-full max-w-7xl mx-auto px-4 py-12 md:py-24">
        <div className="glass-panel mx-auto max-w-2xl px-6 py-20 text-center">
          <p className="inline-flex items-center rounded-full border border-clay/30 bg-clay/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-clay shadow-sm backdrop-blur-md mb-6">
            Your cart
          </p>
          <h1 className="mt-2 text-5xl md:text-6xl font-display font-bold leading-[1.05] tracking-tight text-white text-glow">
            Ready when you are.
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-white/70 font-light">
            Your cart is empty. Find a snack that fits your day.
          </p>
          <div className="mt-10">
            <Link href="/products" className="glass-button glass-button-primary px-8 py-4 text-base">
              Shop snacks
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative w-full max-w-7xl mx-auto px-4 py-12 md:py-16">
      <div>
        <p className="inline-flex items-center rounded-full border border-clay/30 bg-clay/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-clay shadow-sm backdrop-blur-md mb-4">
          Your selection
        </p>
        <h1 className="mt-2 text-5xl md:text-6xl font-display font-bold leading-[1.05] tracking-tight text-white text-glow">
          Cart.
        </h1>
        
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
          <ul className="space-y-4">
            {lines.map((line) => (
              <li key={line.variantId} className="glass-panel p-6 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-center transition-all hover:bg-white/10">
                <div>
                  <p className="text-xl font-display font-semibold text-white">{line.name}</p>
                  <p className="mt-2 text-sm font-medium text-white/60">{line.label} • {inr(line.price)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md overflow-hidden">
                    <button onClick={() => update(lines.map((item) => item.variantId === line.variantId ? { ...item, qty: Math.max(1, item.qty - 1) } : item))} className="h-10 w-10 text-xl font-light text-white/80 hover:bg-white/10 hover:text-white transition-colors" aria-label="Decrease quantity">−</button>
                    <span className="w-8 text-center font-bold text-white tabular-nums">{line.qty}</span>
                    <button onClick={() => update(lines.map((item) => item.variantId === line.variantId ? { ...item, qty: item.qty + 1 } : item))} className="h-10 w-10 text-xl font-light text-white/80 hover:bg-white/10 hover:text-white transition-colors" aria-label="Increase quantity">+</button>
                  </div>
                  <span className="min-w-20 text-right text-lg font-bold text-white tabular-nums">{inr(line.price * line.qty)}</span>
                  <button onClick={() => update(lines.filter((item) => item.variantId !== line.variantId))} className="min-h-11 px-3 text-sm font-bold text-clay hover:text-white transition-colors">Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <aside className="glass-panel h-fit p-8 lg:sticky lg:top-28">
            <h2 className="text-2xl font-display font-bold text-white mb-6">Order summary</h2>
            <div className="flex justify-between border-t border-white/10 pt-6">
              <span className="text-white/60 font-medium">Subtotal</span>
              <span className="text-2xl font-display font-bold text-white tabular-nums">{inr(total)}</span>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/50 font-light">Delivery and discounts are calculated at checkout.</p>
            <div className="mt-8 space-y-3">
              <Link href="/checkout" className="glass-button glass-button-primary w-full py-4 text-base flex justify-center">
                Checkout
              </Link>
              <a href={`https://wa.me/${WHATSAPP}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="glass-button w-full py-4 text-base flex justify-center">
                Order on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
