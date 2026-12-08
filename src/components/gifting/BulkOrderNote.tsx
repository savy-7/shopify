import { SUPPORT_EMAIL } from "@/lib/brand/content";

/** No minimum quantity or discount is named: the brand has not set one. */
export default function BulkOrderNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed text-ink/70 ${className}`}>
      Ordering in bulk for a team, wedding or event? Email{" "}
      <a
        href={`mailto:${SUPPORT_EMAIL}?subject=Bulk%20hamper%20order`}
        className="underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink"
      >
        {SUPPORT_EMAIL}
      </a>{" "}
      for a quote.
    </p>
  );
}
