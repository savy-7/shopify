import { getReviews, numericId } from "@/lib/reviews/judgeme";
import ReviewForm from "./ReviewForm";

const stars = (rating: number) => "★".repeat(rating) + "☆".repeat(5 - rating);

/** Renders nothing until Judge.me is configured (or if it can't be reached). */
export default async function Reviews({ productId }: { productId: string }) {
  const reviews = await getReviews(productId);
  if (!reviews) return null;

  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

  return (
    <section id="reviews" className="mx-auto max-w-[110rem] px-5 pt-10 sm:px-8">
      <div className="border-b border-ink/10 pb-6">
        <h2 className="text-[2rem] leading-[0.95] font-semibold tracking-[-0.005em] sm:text-4xl">
          Reviews
        </h2>
        <p className="mt-3 text-ink/60">
          {reviews.length === 0
            ? "No reviews yet."
            : `${average.toFixed(1)} out of 5, from ${reviews.length} review${reviews.length === 1 ? "" : "s"}`}
        </p>
      </div>

      {reviews.length > 0 && (
        <ul className="divide-y divide-ink/10">
          {reviews.map((review) => (
            <li key={review.id} className="max-w-2xl py-6">
              <p aria-label={`${review.rating} out of 5`} role="img">
                {stars(review.rating)}
              </p>
              {review.title && <p className="mt-2 font-semibold">{review.title}</p>}
              <p className="mt-2 leading-relaxed whitespace-pre-line text-ink/70">{review.body}</p>
              <p className="mt-2 text-sm text-ink/45">
                {review.author} ·{" "}
                {new Date(review.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="pt-8">
        <ReviewForm productId={numericId(productId)} />
      </div>
    </section>
  );
}
