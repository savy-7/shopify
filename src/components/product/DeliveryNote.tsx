import { DELIVERY } from "@/lib/brand/content";
import { formatMoney } from "@/lib/format";

/** Delivery time and the free-delivery threshold, at the point of purchase. */
export default function DeliveryNote({ className = "" }: { className?: string }) {
  const threshold = formatMoney({ amount: String(DELIVERY.freeAbove), currencyCode: "INR" });

  return (
    <ul className={`space-y-1 text-sm text-ink/70 ${className}`}>
      <li>Dispatched in {DELIVERY.dispatch}</li>
      <li>Delivered in {DELIVERY.time} after dispatch</li>
      <li>Free delivery above {threshold}</li>
      <li>Shipping charges shown at checkout</li>
    </ul>
  );
}
