/**
 * Proof shown on the homepage and case study pages.
 *
 * Every section renders only when its list has entries, so nothing appears on
 * the live site until real numbers, quotes, and projects are filled in here.
 */

export type Stat = { value: string; label: string };

/** Example: { value: "40+", label: "Commercial projects delivered" } */
export const stats: Stat[] = [];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
};

/** Only add quotes the person has approved for the website. */
export const testimonials: Testimonial[] = [];

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  city: string;
  projectType: string;
  /** e.g. "212 units" or "14 breakrooms across 3 floors" */
  scope: string;
  /** e.g. "6 weeks from schedule to final install" */
  schedule: string;
  brands: string[];
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  photos: { src: string; alt: string }[];
  /** false = page exists for review but is hidden from search and not linked. */
  published: boolean;
};

/** Add only projects the client has cleared us to name publicly. */
export const caseStudies: CaseStudy[] = [];

/**
 * Google Business Profile. Fill in once the profile is live and has reviews;
 * the review block on the homepage stays hidden until then.
 */
export const googleReviews: {
  profileUrl: string | null;
  rating: number | null;
  count: number | null;
} = {
  profileUrl: null,
  rating: null,
  count: null,
};
