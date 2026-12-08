"use server";

import { createReview, reviewsEnabled } from "@/lib/reviews/judgeme";
import { SUPPORT_EMAIL } from "@/lib/brand/content";

export type ReviewState = { status: "idle" | "ok" | "error"; message: string };

const THANKS: ReviewState = {
  status: "ok",
  message: "Thank you. Your review will appear once it has been processed.",
};

export async function submitReview(
  _previous: ReviewState,
  formData: FormData
): Promise<ReviewState> {
  // Honeypot, as on the hamper waitlist.
  if (formData.get("company")) return THANKS;

  const text = (key: string, max: number) =>
    String(formData.get(key) ?? "").trim().slice(0, max);

  const productId = text("productId", 30);
  const name = text("name", 80);
  const email = text("email", 200);
  const title = text("title", 120);
  const body = text("body", 2000);
  const rating = Number(formData.get("rating"));

  if (!reviewsEnabled || !/^\d+$/.test(productId)) {
    return { status: "error", message: "Reviews are not available right now." };
  }
  if (!name || !body || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return { status: "error", message: "Please add your name, email and review." };
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { status: "error", message: "Please choose a rating." };
  }

  const failed: ReviewState = {
    status: "error",
    message: `Your review couldn't be sent. Please email it to ${SUPPORT_EMAIL}.`,
  };
  try {
    return (await createReview({ productId, name, email, rating, title, body })) ? THANKS : failed;
  } catch (error) {
    console.error("[reviews] create failed:", error);
    return failed;
  }
}
