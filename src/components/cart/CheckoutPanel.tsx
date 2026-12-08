"use client";

import { useState, type MouseEvent } from "react";
import { useCart } from "./CartProvider";
import { formatMoney } from "@/lib/format";
import { trackBeginCheckout } from "@/lib/brand/track";
import type { Cart } from "@/lib/shopify/types";

/**
 * Subtotal, gift note and the checkout button.
 *
 * Shopify's hosted checkout can't take an extra field without Shopify Plus or
 * an app, so the gift note is written on the cart just before handing over.
 * It arrives on the order in Shopify admin under "Notes".
 */
export default function CheckoutPanel({ cart }: { cart: Cart }) {
  const { isPending, saveNote } = useCart();
  // Null until the buyer types, so a note saved earlier shows through.
  const [draft, setDraft] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const saved = cart.note ?? "";
  const note = draft ?? saved;

  const checkout = async (event: MouseEvent<HTMLAnchorElement>) => {
    trackBeginCheckout(Number(cart.cost.totalAmount.amount));
    if (note.trim() === saved) return;

    // Leaving straight away would cancel the save, so wait for it.
    event.preventDefault();
    if (leaving) return;
    setLeaving(true);
    if (await saveNote(note)) window.location.assign(cart.checkoutUrl);
    setLeaving(false);
  };

  return (
    <div className="border-t border-ink/10 px-6 py-5">
      <details open={saved !== "" || undefined} className="mb-4">
        <summary className="cursor-pointer text-sm text-ink/70">Add a gift note</summary>
        <label htmlFor="gift-note" className="sr-only">
          Gift note
        </label>
        <textarea
          id="gift-note"
          value={note}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={300}
          rows={2}
          placeholder="Your message to the person receiving this"
          className="mt-2 w-full resize-none rounded-2xl border border-ink/20 bg-paper px-4 py-3 text-base outline-none placeholder:text-ink/35 focus:border-ink/60 sm:text-sm"
        />
      </details>

      <div className="flex items-center justify-between font-numeral text-sm">
        <span className="text-ink/50 uppercase tracking-[0.15em]">Subtotal</span>
        <span className="text-base font-bold tabular-nums">
          {formatMoney(cart.cost.subtotalAmount)}
        </span>
      </div>
      <p className="mt-1.5 text-xs text-ink/40">
        Shipping and taxes calculated at checkout. Ships within India only.
      </p>

      <a
        href={cart.checkoutUrl}
        onClick={checkout}
        className="mt-5 block rounded-full bg-ink px-7 py-4 text-center font-numeral text-[0.7rem] uppercase tracking-[0.2em] text-paper transition-opacity hover:opacity-90"
        aria-disabled={isPending || leaving}
      >
        {leaving ? "Saving your note…" : `Checkout — ${formatMoney(cart.cost.totalAmount)}`}
      </a>
    </div>
  );
}
