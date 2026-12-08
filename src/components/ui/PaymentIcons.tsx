import Image from "next/image";
import { PAYMENT_METHODS } from "@/lib/brand/content";

/** The payment brands' own marks, used only to say "accepted here". */
export default function PaymentIcons({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={className}>
      {label && (
        <p className="mb-4 font-numeral text-[0.62rem] uppercase tracking-[0.22em] text-ink/40">
          {label}
        </p>
      )}
      <ul aria-label="Accepted payment methods" className="flex flex-wrap items-center gap-1.5">
        {PAYMENT_METHODS.map((method) => (
          <li
            key={method.name}
            className="flex h-8 w-13 items-center justify-center rounded-lg border border-ink/10 bg-white px-1.5"
          >
            {/* SVGs from /public: nothing for the optimiser to do. */}
            <Image
              src={method.logo}
              alt={method.name}
              width={40}
              height={20}
              unoptimized
              className="h-5 w-full object-contain"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
