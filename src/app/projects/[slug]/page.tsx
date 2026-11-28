import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Hero } from "@/components/hero";
import { DraftBanner } from "@/components/proof";
import { CtaBand } from "@/components/sections";
import { Container, JsonLd, PageShell, Section } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { caseStudies } from "@/data/proof";
import { site } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

function find(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  return buildMetadata({
    path: `/projects/${c.slug}`,
    title: `${c.title} | ${c.client} Case Study | ${site.brand}`,
    description: `${c.summary} ${c.scope}, ${c.schedule}.`.slice(0, 160),
    draft: !c.published,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const c = find((await params).slug);
  if (!c) notFound();

  const facts: [string, string][] = [
    ["Client", c.client],
    ["Project type", c.projectType],
    ["Location", `${c.city}, ${site.state}`],
    ["Scope", c.scope],
    ["Schedule", c.schedule],
    ["Brands", c.brands.join(", ")],
  ];

  return (
    <PageShell rhythm="about">
      {!c.published && <DraftBanner />}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: c.title, path: `/projects/${c.slug}` },
        ])}
      />

      <Hero
        page="about"
        align="left"
        eyebrow={`Case study · ${c.client}`}
        headline={c.title}
        lead={c.summary}
        primary={{ href: site.bid.href, label: site.bid.label }}
      />

      <Section id="after-hero" tone="charcoal" space="base">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12">
            <dl className="space-y-6 lg:col-span-4">
              {facts.map(([label, value]) => (
                <div key={label} className="border-b border-rule pb-5">
                  <dt className="label-caps text-bone-dim">{label}</dt>
                  <dd className="mt-2 font-display text-lg text-bone">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="space-y-12 lg:col-span-8">
              {[
                ["The challenge", c.challenge],
                ["What we did", c.approach],
                ["The result", c.result],
              ].map(([title, body]) => (
                <Reveal key={title}>
                  <h2 className="font-display text-2xl">{title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-bone-dim">{body}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {c.photos.length > 0 && (
            <ul className="mt-16 grid gap-4 sm:grid-cols-2">
              {c.photos.map((photo) => (
                <li key={photo.src} className="relative h-64 overflow-hidden rounded-lg sm:h-80">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </Section>

      <CtaBand />
    </PageShell>
  );
}
