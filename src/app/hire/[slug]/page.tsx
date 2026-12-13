import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DetailSection, LinkCard, PageShell, Section } from "@/components/pages/PageParts";
import { getCaseStudy } from "@/content/caseStudies";
import { getLocation, locations } from "@/content/locations";
import { getPost } from "@/content/posts";
import { services } from "@/content/services";
import { PERSON_ID, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { sentenceCase } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return pageMetadata({ title: loc.metaTitle, description: loc.metaDescription, path: `/hire/${slug}` });
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();
  const path = `/hire/${slug}`;
  const work = (loc.caseStudies ?? []).map(getCaseStudy).filter((c) => c !== undefined);
  const guides = (loc.guides ?? []).map(getPost).filter((p) => p !== undefined);

  const schema = {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: loc.h1,
    description: loc.metaDescription,
    url: absoluteUrl(path),
    serviceType: "Web development, AI app development and SEO",
    provider: { "@id": PERSON_ID },
    areaServed: loc.areaServed.map((a) => ({ "@type": a.type, name: a.name })),
  };

  // Sections alternate plain / surface backgrounds in order, so added content keeps the visual rhythm.
  const sections: ((surface: boolean) => ReactNode)[] = [
    (surface) => (
      <Section key="tz" title={loc.timeZone.heading} label="Time zone" surface={surface}>
        <p>{loc.timeZone.text}</p>
        <ul className="tag-row" style={{ marginTop: "1.25rem" }}>
          <li>{loc.timeZone.overlap}</li>
        </ul>
      </Section>
    ),
    (surface) => (
      <Section key="payment" title={loc.payment.heading} label="Pricing & payment" surface={surface}>
        <p>{loc.payment.text}</p>
        <ul className="tag-row" style={{ margin: "1.25rem 0" }}>
          {loc.payment.methods.map((m) => <li key={m}>{m}</li>)}
        </ul>
        <Link className="text-link" href="/pricing">See starting prices</Link>
      </Section>
    ),
    ...(loc.details ?? []).map((block) => function detailSection(surface: boolean) {
      return <DetailSection key={block.heading} block={block} surface={surface} />;
    }),
    (surface) => (
      <Section key="reasons" title="Why work with me" label="Benefits" surface={surface}>
        <div className="card-grid">
          {loc.reasons.map((r) => (
            <article className="info-card" key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </Section>
    ),
    (surface) => (
      <Section key="steps" title="How it works" label="Steps" surface={surface}>
        <ol className="step-list">
          {loc.steps.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    ),
    ...(work.length
      ? [(surface: boolean) => (
          <Section key="work" title="Relevant work" label="Case studies" surface={surface}>
            <div className="card-grid">
              {work.map((c) => (
                <LinkCard key={c.slug} href={`/work/${c.slug}`} title={c.name} text={c.summary} meta={c.category} cta={`View the ${c.shortName} case study`} />
              ))}
            </div>
          </Section>
        )]
      : []),
    (surface) => (
      <Section key="services" title="Services available" label="Services" surface={surface}>
        <div className="card-grid">
          {services.map((s) => (
            <LinkCard key={s.slug} href={`/services/${s.slug}`} title={s.name} text={s.short} cta={`Explore ${sentenceCase(s.name)}`} />
          ))}
        </div>
      </Section>
    ),
    ...(guides.length
      ? [(surface: boolean) => (
          <Section key="guides" title="Before you hire" label="Guides" surface={surface}>
            <div className="card-grid">
              {guides.map((g) => (
                <LinkCard key={g.slug} href={`/blog/${g.slug}`} title={g.title} text={g.description} />
              ))}
            </div>
          </Section>
        )]
      : []),
  ];

  return (
    <PageShell
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Hire", path: "/hire" },
        { name: loc.region, path },
      ]}
      eyebrow={`Clients in ${loc.region}`}
      title={loc.h1}
      intro={loc.intro}
      faqs={loc.faqs}
      schema={[schema]}
    >
      {sections.map((render, index) => render(index % 2 === 1))}
    </PageShell>
  );
}
