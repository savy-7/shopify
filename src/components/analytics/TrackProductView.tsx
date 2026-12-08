"use client";

import { useEffect } from "react";
import { trackProductView } from "@/lib/brand/track";
import { GA_MEASUREMENT_ID } from "@/lib/brand/analytics";

export default function TrackProductView({
  id,
  title,
  price,
}: {
  id: string;
  title: string;
  price: number;
}) {
  useEffect(() => {
    // The tags load after the page is interactive, so on a direct landing
    // they may not exist yet. Wait briefly rather than lose the view.
    let tries = 0;
    const timer = setInterval(() => {
      if ((window.fbq && (window.gtag || !GA_MEASUREMENT_ID)) || ++tries >= 10) {
        clearInterval(timer);
        trackProductView({ id, title, price });
      }
    }, 300);
    return () => clearInterval(timer);
  }, [id, title, price]);

  return null;
}
