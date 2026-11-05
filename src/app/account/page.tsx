import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { readSession } from "@/lib/auth/session";
import { getCustomerAccount, type OrderLineItem } from "@/lib/shopify/customer-account";
import { formatMoney } from "@/lib/format";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Your account" };

export default async function AccountPage({ searchParams }: PageProps<"/account">) {
  const { error } = await searchParams;
  const session = await readSession();

  if (session.status === "signed-out") {
    return <SignedOut notConfigured={error === "not_configured"} />;
  }

  if (session.status === "expired") {
    // Can't refresh from here — a Server Component can't set cookies mid
    // render. This redirect does the refresh and sends the visitor straight
    // back once it's done.
    redirect("/api/auth/refresh?next=/account");
  }

  const result = await getCustomerAccount(session.accessToken);

  if (!result.ok) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
        <p className="text-ink/60">
          We couldn&rsquo;t load your account right now. Please try again shortly.
        </p>
        {/* Shopify's own error text — safe to show, no secrets in it — so
            this is diagnosable without needing to read server logs. */}
        <p className="mt-3 font-numeral text-xs text-ink/35">{result.detail}</p>
      </div>
    );
  }

  const customer = result.customer;

  const orders = customer.orders.edges.map((edge) => edge.node);

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="flex items-start justify-between gap-6 border-b border-ink/10 pb-8">
        <Reveal>
          <p className="font-numeral text-[0.66rem] uppercase tracking-[0.28em] text-ink/45">
            Account
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.005em]">
            {customer.firstName ? `Hi, ${customer.firstName}` : "Your account"}
          </h1>
          {customer.emailAddress && (
            <p className="mt-2 text-ink/60">{customer.emailAddress.emailAddress}</p>
          )}
        </Reveal>

        <a
          href="/account/logout"
          className="shrink-0 font-numeral text-[0.68rem] uppercase tracking-[0.2em] text-ink/45 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
        >
          Sign out
        </a>
      </div>

      <Reveal delay={100} className="mt-12">
        <h2 className="text-xl font-bold tracking-[-0.008em]">Order history</h2>

        {orders.length === 0 ? (
          <p className="mt-4 text-ink/50">No orders yet.</p>
        ) : (
          <ul className="mt-6 divide-y divide-ink/10">
            {orders.map((order) => {
              // Usually one fulfillment per order; more if Shopify ships it
              // in separate packages. Only entries with a tracking number
              // in Shopify admin carry a url — see the doc comment on
              // getCustomerAccount for how that gets set.
              const tracking = order.fulfillments.edges
                .map((edge) => edge.node.trackingInformation)
                .flat()
                .filter((t): t is { company: string | null; number: string | null; url: string } =>
                  Boolean(t.url)
                );

              const lineItems = order.lineItems.edges.map((edge) => edge.node);

              return (
                <li key={order.id} className="py-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium">{order.name}</p>
                      <p className="mt-0.5 text-sm text-ink/50">
                        {new Date(order.processedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                        {order.fulfillmentStatus ? ` · ${order.fulfillmentStatus.toLowerCase()}` : ""}
                      </p>
                    </div>
                    <p className="shrink-0 font-numeral tabular-nums">
                      {formatMoney(order.totalPrice)}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-3">
                    {lineItems.map((item, i) => (
                      <OrderLineItemRow key={i} item={item} />
                    ))}
                  </ul>

                  {tracking.length > 0 && (
                    <div className="mt-4 space-y-2 border-t border-ink/5 pt-4">
                      {tracking.map((t, i) => (
                        <div key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <a
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-numeral text-[0.68rem] uppercase tracking-[0.15em] text-ink/60 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
                          >
                            Track order{t.company ? ` · ${t.company}` : ""}
                            <span aria-hidden="true">&#8599;</span>
                          </a>
                          {/* Always shown, and selectable: some carriers' links
                              land on their homepage rather than this shipment,
                              and then the number is the only way through. */}
                          {t.number && (
                            <span className="font-numeral text-[0.68rem] text-ink/45">
                              No.{" "}
                              <span className="tabular-nums text-ink/70 select-all">
                                {t.number}
                              </span>
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Reveal>
    </div>
  );
}

function OrderLineItemRow({ item }: { item: OrderLineItem }) {
  // The Customer Account API gives a line item a product id, not its
  // collections, so there's no way to ask whether it's a hamper. Packs are
  // photographed tall and hampers wide, which is enough to choose the right
  // treatment: multiply only suits a cut-out pack on white.
  const wide = Boolean(
    item.image?.width && item.image?.height && item.image.width > item.image.height * 1.2
  );

  return (
    <li className="flex items-center gap-3">
      <span className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-stone">
        {item.image && (
          <Image
            src={item.image.url}
            alt={item.image.altText ?? item.title}
            fill
            sizes="56px"
            // Shopify product photos ship on an opaque near-white backdrop;
            // multiply drops it out against the thumbnail's own background.
            // `fill` rather than width/height: the Customer Account API's
            // Image type allows both to come back null.
            className={`${wide ? "" : "pack-blend"} object-contain p-1.5`}
          />
        )}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">
          {item.title}
          {item.variantTitle && item.variantTitle !== "Default Title" && (
            <span className="text-ink/50"> · {item.variantTitle}</span>
          )}
        </p>
        <p className="text-xs text-ink/45">Qty {item.quantity}</p>
      </div>
    </li>
  );
}

function SignedOut({ notConfigured }: { notConfigured: boolean }) {
  return (
    <div className="mx-auto max-w-md px-5 py-24 text-center sm:px-8">
      <Reveal>
        <h1 className="text-4xl font-semibold tracking-[-0.005em]">Sign in</h1>
        <p className="mt-4 text-ink/60">View your orders and manage your account.</p>

        {notConfigured ? (
          <p className="mt-9 rounded-2xl bg-mix/10 px-5 py-4 text-sm text-mix">
            Customer accounts aren&rsquo;t set up yet — this needs the site deployed
            and a Customer Account API client configured in Shopify admin.
          </p>
        ) : (
          <Link
            href="/account/login"
            className="mt-9 inline-block rounded-full bg-ink px-8 py-4 font-numeral text-[0.7rem] uppercase tracking-[0.2em] text-paper transition-transform duration-500 ease-[var(--ease-brand)] hover:scale-[1.04]"
          >
            Sign in
          </Link>
        )}
      </Reveal>
    </div>
  );
}
