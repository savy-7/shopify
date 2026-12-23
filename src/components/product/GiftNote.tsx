"use client";

import { useCart } from "@/components/cart/CartProvider";

/**
 * The cart drawer's gift note, offered earlier on hamper pages. Both fields
 * edit the same draft, and it is saved on the cart when an item is added.
 */
export default function GiftNote({ className = "" }: { className?: string }) {
  const { cart, noteDraft, setNoteDraft } = useCart();
  const note = noteDraft ?? cart?.note ?? "";

  return (
    <details open={note !== "" || undefined} className={className}>
      <summary className="cursor-pointer text-sm text-ink/70">Add a gift note</summary>
      <label htmlFor="gift-note-product" className="sr-only">
        Gift note
      </label>
      <textarea
        id="gift-note-product"
        value={note}
        onChange={(event) => setNoteDraft(event.target.value)}
        maxLength={300}
        rows={2}
        placeholder="Your message to the person receiving this"
        className="mt-2 w-full resize-none rounded-2xl border border-ink/20 bg-paper px-4 py-3 text-base outline-none placeholder:text-ink/35 focus:border-ink/60 sm:text-sm"
      />
    </details>
  );
}
