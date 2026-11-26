import { Star } from "lucide-react";

/**
 * Google reviews pulled live from the Google Places API (New).
 *
 * Setup (see .env.example):
 *   GOOGLE_PLACES_API_KEY  - API key with "Places API (New)" enabled
 *   GOOGLE_PLACE_ID        - your Google Business Profile Place ID
 *
 * If either variable is missing, or the request fails, this section renders
 * nothing, so the site never shows an empty or broken block.
 * Google returns at most the 5 most relevant reviews; results are cached
 * for 24 hours.
 */

interface PlaceReview {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  relativePublishTimeDescription?: string;
  googleMapsUri?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
}

interface PlaceResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlaceReview[];
}

async function getPlace(): Promise<PlaceResponse | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask":
            "rating,userRatingCount,googleMapsUri,reviews",
        },
        next: { revalidate: 60 * 60 * 24 },
      },
    );
    if (!res.ok) return null;
    return (await res.json()) as PlaceResponse;
  } catch {
    return null;
  }
}

function Stars({ value, className = "h-5 w-5" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={`${className} ${n <= Math.round(value) ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
        />
      ))}
    </span>
  );
}

export default async function GoogleReviews() {
  const place = await getPlace();
  const reviews = (place?.reviews ?? []).filter(
    (r) => r.text?.text || r.originalText?.text,
  );

  if (!place || reviews.length === 0) return null;

  const placeId = process.env.GOOGLE_PLACE_ID as string;
  const writeUrl = `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`;

  return (
    <section className="bg-slate-50 py-16 sm:py-24" aria-labelledby="google-reviews">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-blue-100 bg-white px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB]">
            Google Reviews
          </span>
          <h2 id="google-reviews" className="mt-6 text-2xl font-black text-slate-900 sm:text-4xl">
            What Our Customers Say on Google
          </h2>

          {place.rating ? (
            <p className="mt-5 flex flex-wrap items-center justify-center gap-3 text-slate-700">
              <span className="text-3xl font-black text-slate-900">
                {place.rating.toFixed(1)}
              </span>
              <Stars value={place.rating} />
              {place.userRatingCount ? (
                <span>
                  based on {place.userRatingCount} Google{" "}
                  {place.userRatingCount === 1 ? "review" : "reviews"}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => {
            const text = review.text?.text ?? review.originalText?.text ?? "";
            const name = review.authorAttribution?.displayName ?? "Google user";
            return (
              <figure
                key={`${name}-${i}`}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <Stars value={review.rating ?? 5} className="h-4 w-4" />
                <blockquote className="mt-4 flex-1 leading-7 text-slate-700">
                  {text.length > 320 ? `${text.slice(0, 317)}…` : text}
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  {review.authorAttribution?.photoUri ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={review.authorAttribution.photoUri}
                      alt=""
                      width={40}
                      height={40}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-bold text-[#2563EB]"
                    >
                      {name.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span>
                    {review.authorAttribution?.uri ? (
                      <a
                        href={review.authorAttribution.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-semibold text-slate-900 hover:text-[#2563EB]"
                      >
                        {name}
                      </a>
                    ) : (
                      <span className="block font-semibold text-slate-900">{name}</span>
                    )}
                    <span className="block text-sm text-slate-500">
                      {review.relativePublishTimeDescription}
                      {review.googleMapsUri ? (
                        <>
                          {" · "}
                          <a
                            href={review.googleMapsUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-[#2563EB]"
                          >
                            View on <span translate="no">Google Maps</span>
                          </a>
                        </>
                      ) : null}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          {place.googleMapsUri ? (
            <a
              href={place.googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2563EB] underline"
            >
              Read all reviews on <span translate="no">Google Maps</span>
            </a>
          ) : null}
          <a
            href={writeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Write a Review
          </a>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Reviews from <span translate="no">Google Maps</span>, shown in the order
          Google Maps ranks them by relevance. Google does not verify reviews but
          removes fake content when it finds it.
        </p>
      </div>
    </section>
  );
}
