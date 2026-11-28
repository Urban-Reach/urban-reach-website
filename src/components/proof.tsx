import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Container, Section, SectionHeading } from "@/components/ui";
import { caseStudies, googleReviews, stats, testimonials } from "@/data/proof";

export function StatBar() {
  if (stats.length === 0) return null;
  return (
    <Section tone="charcoal" space="tight" aria-label="Urban Reach by the numbers">
      <Container>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70} className="bg-charcoal px-6 py-8 text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl text-amber sm:text-5xl">
                  {stat.value}
                </span>
                <span aria-hidden="true" className="label-caps mt-3 block text-bone-dim">
                  {stat.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </Section>
  );
}

export function publishedCaseStudies() {
  return caseStudies.filter((c) => c.published);
}

export function CaseStudyGrid({
  heading = "Recent projects",
  city,
}: {
  heading?: string;
  city?: string;
}) {
  const items = publishedCaseStudies().filter((c) => !city || c.city === city);
  if (items.length === 0) return null;
  return (
    <Section tone="raised" space="base" aria-labelledby="case-studies">
      <Container>
        <SectionHeading eyebrow="Proof">
          <span id="case-studies">{heading}</span>
        </SectionHeading>
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 80}>
              <Link
                href={`/projects/${c.slug}`}
                className="glow-hover group block h-full overflow-hidden rounded-lg border border-rule bg-charcoal"
              >
                {c.photos[0] && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={c.photos[0].src}
                      alt={c.photos[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-7">
                  <p className="label-caps text-amber">{c.client}</p>
                  <h3 className="mt-3 font-display text-xl leading-snug group-hover:text-amber">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-sm text-bone-dim">
                    {c.scope} · {c.schedule}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <Section tone="walnut" space="base" aria-labelledby="testimonials">
      <Container>
        <SectionHeading eyebrow="From the GCs we work with" align="center">
          <span id="testimonials">What general contractors say</span>
        </SectionHeading>
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 80}>
              <figure className="h-full rounded-lg border border-rule bg-charcoal p-8">
                <blockquote className="font-display text-lg leading-relaxed text-bone">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-bone-dim">
                  <span className="text-bone">{t.name}</span>, {t.title}, {t.company}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        <GoogleReviewsLink />
      </Container>
    </Section>
  );
}

export function GoogleReviewsLink() {
  const { profileUrl, rating, count } = googleReviews;
  if (!profileUrl) return null;
  return (
    <Reveal>
      <p className="mt-12 text-center">
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="label-caps link-underline text-amber transition-colors hover:text-bone"
        >
          {rating && count
            ? `Rated ${rating.toFixed(1)} on Google from ${count} reviews`
            : "Read our Google reviews"}
        </a>
      </p>
    </Reveal>
  );
}

/** Shown on draft pages only: tells reviewers the page is hidden and what is missing. */
export function DraftBanner({ note }: { note?: string }) {
  return (
    <div className="border-b border-amber/40 bg-walnut">
      <Container className="py-3 text-sm text-bone">
        <strong className="label-caps mr-2 text-amber">Draft</strong>
        Hidden from search and not linked from the site.
        {note ? ` ${note}` : ""}
      </Container>
    </div>
  );
}

export function Tbd({ children }: { children?: React.ReactNode }) {
  return (
    <span className="rounded border border-dashed border-amber/60 px-1.5 py-0.5 text-amber">
      {children ?? "TBD"}
    </span>
  );
}
