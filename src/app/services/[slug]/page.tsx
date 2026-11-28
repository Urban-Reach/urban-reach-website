import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Hero } from "@/components/hero";
import { Reveal } from "@/components/motion";
import { CaseStudyGrid, DraftBanner } from "@/components/proof";
import { CtaBand } from "@/components/sections";
import { Card, Container, JsonLd, PageShell, Section, SectionHeading } from "@/components/ui";
import { processSteps, site } from "@/data/site";
import { services } from "@/data/services";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return buildMetadata({
    path: `/services/${s.slug}`,
    title: s.title,
    description: s.description,
    draft: s.draft,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug && (!x.draft || s.draft));

  return (
    <PageShell rhythm="appliances">
      {s.draft && <DraftBanner note="Review the copy, then tell us to publish it." />}
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: s.navLabel, path: `/services/${s.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.headline,
            serviceType: s.navLabel,
            description: s.description,
            provider: { "@type": "LocalBusiness", name: site.brand, url: site.url },
            areaServed: { "@type": "State", name: site.stateName },
          },
        ]}
      />

      <Hero
        page={s.heroImage}
        align="left"
        eyebrow={s.eyebrow}
        headline={s.headline}
        lead={s.lead}
        primary={{ href: site.bid.href, label: site.bid.label }}
        secondary={{ href: site.phoneHref, label: site.phone, plain: true }}
      />

      <Section id="after-hero" tone="charcoal" space="base" aria-labelledby="supply">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="Typical spaces">
                <span id="spaces">Where we work on these projects</span>
              </SectionHeading>
              <ul className="mt-10 divide-y divide-rule border-y border-rule">
                {s.spaces.map((space) => (
                  <li key={space} className="py-4 font-display text-lg text-bone">
                    {space}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading eyebrow="What we supply">
                <span id="supply">Appliances and equipment</span>
              </SectionHeading>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2">
                {s.supply.map((item, i) => (
                  <Reveal as="li" key={item.title} delay={i * 70}>
                    <Card>
                      <h3 className="font-display text-lg">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-bone-dim">{item.body}</p>
                    </Card>
                  </Reveal>
                ))}
              </ul>
              <p className="mt-8 text-sm text-bone-dim">
                Partner brands for this work include {s.brands.join(", ")}.{" "}
                <a href={site.lineCard.href} download className="link-underline text-amber">
                  {site.lineCard.label}
                </a>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="walnut" space="tight" aria-labelledby="considerations">
        <Container>
          <SectionHeading eyebrow="What we plan for">
            <span id="considerations">What makes these projects go smoothly</span>
          </SectionHeading>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {s.considerations.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 70}>
                <Card>
                  <h3 className="font-display text-lg">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-dim">{item.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="charcoal" space="base" aria-labelledby="how">
        <Container>
          <SectionHeading eyebrow="How it works">
            <span id="how">Three steps, one point of contact</span>
          </SectionHeading>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 70}>
                <Card>
                  <span className="font-display text-3xl text-amber">{step.number}</span>
                  <h3 className="mt-4 font-display text-lg">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-dim">{step.body}</p>
                </Card>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <CaseStudyGrid heading="Related projects" />

      {others.length > 0 && (
        <Section tone="raised" space="tight" aria-label="Other services">
          <Container>
            <p className="label-caps text-bone-dim">Other services</p>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`} className="link-underline font-display text-lg text-bone hover:text-amber">
                    {o.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <CtaBand />
    </PageShell>
  );
}
