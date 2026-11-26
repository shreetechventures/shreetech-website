/**
 * REAL client testimonials only.
 *
 * Add an entry here once a client has agreed to be quoted, for example:
 *
 *   {
 *     name: "Client Name",
 *     company: "Company / Industry",
 *     rating: 5,
 *     feedback: "Their exact words.",
 *   },
 *
 * While this list is empty the testimonial cards are hidden. Invented
 * reviews damage trust and can violate Google's review policies.
 */
export interface Testimonial {
  name: string;
  company: string;
  rating: 1 | 2 | 3 | 4 | 5;
  feedback: string;
}

export const testimonials: Testimonial[] = [];
