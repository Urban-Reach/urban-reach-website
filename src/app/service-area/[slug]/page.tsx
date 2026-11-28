import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Hero } from "@/components/hero";
import { Reveal } from "@/components/motion";
import { CaseStudyGrid, DraftBanner } from "@/components/proof";
import { CtaBand } from "@/components/sections";
import { Card, Container, JsonLd, PageShell, Section, SectionHeading } from "@/components/ui";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) return {};
  return buildMetadata({
    path: `/service-area/${c.slug}`,
    title: `Commercial Appliance Supplier in ${c.name}, TX | Urban Reach®`,
    description: `Commercial appliance sourcing, delivery, and installation for general contractors in ${c.name}, ${site.state} (${c.county}). Send your equipment schedule for a bid.`,
    draft: c.draft,
  });
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = cities.find((x) => x.slug === slug);
  if (!c) notFound();
  const visibleServices = services.filter((s) => !s.draft || c.draft);
  const nearby = cities.filter((x) => x.slug !== c.slug && (!x.draft || c.draft));

  return (
    <PageShell rhythm="contact">
      {c.draft && (
        <DraftBanner note="Publish once there is a real project or local detail for this city." />
      )}
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: `${c.name}, ${site.state}`, path: `/service-area/${c.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Commercial appliance supply and installation in ${c.name}, ${site.state}`,
            provider: { "@type": "LocalBusiness", name: site.brand, url: site.url },
            areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: site.stateName } },
          },
        ]}
      />

      <Hero
        page="contact"
        align="left"
        eyebrow={`${c.name}, ${site.state}`}
        headline={`Commercial appliance supplier in ${c.name}, TX`}
        lead={c.intro}
        primary={{ href: site.bid.href, label: site.bid.label }}
        secondary={{ href: site.phoneHref, label: site.phone, plain: true }}
      />

      <Section id="after-hero" tone="charcoal" space="base" aria-labelledby="local">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={c.county}>
                <span id="local">Working in {c.name}</span>
              </SectionHeading>
            </div>
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-lg leading-relaxed text-bone-dim">{c.context}</p>
                <p className="mt-6 text-lg leading-relaxed text-bone-dim">
                  Send us the equipment schedule for your {c.name} project. {site.bid.promise}
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <CaseStudyGrid heading={`Projects in ${c.name}`} city={c.name} />

      {visibleServices.length > 0 && (
        <Section tone="walnut" space="tight" aria-labelledby="services">
          <Container>
            <SectionHeading eyebrow="What we do here">
              <span id="services">Services in {c.name}</span>
            </SectionHeading>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visibleServices.map((s, i) => (
                <Reveal as="li" key={s.slug} delay={i * 60}>
                  <Link href={`/services/${s.slug}`} className="block h-full">
                    <Card>
                      <h3 className="font-display text-lg">{s.navLabel}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-bone-dim">{s.description}</p>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {nearby.length > 0 && (
        <Section tone="raised" space="tight" aria-label="Nearby cities">
          <Container>
            <p className="label-caps text-bone-dim">Also serving</p>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link href={`/service-area/${n.slug}`} className="link-underline font-display text-lg text-bone hover:text-amber">
                    {n.name}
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
