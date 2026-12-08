"use client";

import { useActionState, useState } from "react";
import { submitReview, type ReviewState } from "./actions";

const INITIAL: ReviewState = { status: "idle", message: "" };

const FIELD =
  "w-full rounded-2xl border border-ink/20 bg-paper px-4 py-3 text-base outline-none placeholder:text-ink/35 focus:border-ink/60 sm:text-sm";

export default function ReviewForm({ productId }: { productId: string }) {
  const [state, formAction, pending] = useActionState(submitReview, INITIAL);
  // Held in state so a rejected submission doesn't wipe what was typed.
  const [values, setValues] = useState({ rating: "", name: "", email: "", title: "", body: "" });

  const bind = (key: keyof typeof values) => ({
    name: key,
    value: values[key],
    onChange: (event: { target: { value: string } }) =>
      setValues((v) => ({ ...v, [key]: event.target.value })),
  });

  if (state.status === "ok") {
    return (
      <p role="status" className="text-ink/70">
        {state.message}
      </p>
    );
  }

  return (
    <details>
      <summary className="cursor-pointer font-numeral text-[0.68rem] uppercase tracking-[0.2em]">
        Write a review
      </summary>
      <form action={formAction} className="mt-5 max-w-lg space-y-3">
        <input type="hidden" name="productId" value={productId} />
        <select {...bind("rating")} required aria-label="Rating" className={FIELD}>
          <option value="">Choose a rating</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} out of 5
            </option>
          ))}
        </select>
        <input {...bind("name")} required aria-label="Name" placeholder="Name" autoComplete="name" className={FIELD} />
        <input
          {...bind("email")}
          type="email"
          required
          aria-label="Email (not published)"
          placeholder="Email (not published)"
          autoComplete="email"
          className={FIELD}
        />
        <input {...bind("title")} aria-label="Title" placeholder="Title (optional)" className={FIELD} />
        <textarea {...bind("body")} required rows={4} aria-label="Review" placeholder="Your review" className={FIELD} />
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-ink px-7 py-3.5 font-numeral text-[0.68rem] uppercase tracking-[0.2em] text-paper disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send review"}
        </button>
        <p aria-live="polite" className="text-sm text-mix">
          {state.message}
        </p>
      </form>
    </details>
  );
}
