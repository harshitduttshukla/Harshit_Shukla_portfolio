import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { DetailSection, LinkCard, PageShell, Section } from "@/components/pages/PageParts";
import { getService, services } from "@/content/services";
import { getCaseStudy } from "@/content/caseStudies";
import { getPost } from "@/content/posts";
import { PERSON_ID, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { sentenceCase } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/services/${slug}` });
}

const process = [
  { title: "Free discovery call", text: "We talk through goals, users, timeline and budget." },
  { title: "Written proposal", text: "Scope, milestones and a fixed price you can approve." },
  { title: "Build with regular demos", text: "Preview links and updates every week, async or live." },
  { title: "Launch & handover", text: "Deployment, documentation and optional ongoing support." },
];

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const path = `/services/${slug}`;
  const related = service.caseStudies.map(getCaseStudy).filter((c) => c !== undefined);
  const guides = (service.guides ?? []).map(getPost).filter((p) => p !== undefined);
  const others = services.filter((s) => s.slug !== slug);

  const schema = {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: absoluteUrl(path),
    provider: { "@id": PERSON_ID },
    areaServed: [{ "@type": "Country", name: "India" }, "Worldwide (remote)"],
  };

  // Sections alternate plain / surface backgrounds in order, so adding content keeps the visual rhythm.
  const sections: ((surface: boolean) => ReactNode)[] = [
    (surface) => (
      <Section key="problems" title="Sound familiar?" label="Common problems" surface={surface}>
        <ul className="check-list">
          {service.problems.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </Section>
    ),
    (surface) => (
      <Section key="deliverables" title="What you get" label="Deliverables" surface={surface}>
        <div className="card-grid">
          {service.deliverables.map((d) => (
            <article className="info-card" key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </article>
          ))}
        </div>
      </Section>
    ),
    ...(service.details ?? []).map((block) => function detailSection(surface: boolean) {
      return <DetailSection key={block.heading} block={block} surface={surface} />;
    }),
    (surface) => (
      <Section key="stack" title="Technology I use" label="Stack" surface={surface}>
        <ul className="tag-row">
          {service.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <p style={{ marginTop: "1.5rem" }}>
          <strong>Ideal for:</strong> {service.idealFor.join(" · ")}
        </p>
      </Section>
    ),
    (surface) => (
      <Section key="process" title="How we work together" label="Process" surface={surface}>
        <ol className="step-list">
          {process.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="text-link" href="/pricing">See starting prices for every service</Link>
        </p>
      </Section>
    ),
    ...(related.length
      ? [(surface: boolean) => (
          <Section key="work" title="Related work" label="Case studies" surface={surface}>
            <div className="card-grid">
              {related.map((c) => (
                <LinkCard key={c.slug} href={`/work/${c.slug}`} title={c.name} text={c.summary} meta={c.category} cta={`View the ${c.shortName} case study`} />
              ))}
            </div>
          </Section>
        )]
      : []),
    ...(guides.length
      ? [(surface: boolean) => (
          <Section key="guides" title="Practical guides" label="Learn more" surface={surface}>
            <div className="card-grid">
              {guides.map((guide) => (
                <LinkCard key={guide.slug} href={`/blog/${guide.slug}`} title={guide.title} text={guide.description} />
              ))}
            </div>
          </Section>
        )]
      : []),
    (surface) => (
      <Section key="others" title="Other services" label="Explore" surface={surface}>
        <div className="card-grid">
          {others.map((s) => (
            <LinkCard key={s.slug} href={`/services/${s.slug}`} title={s.name} text={s.short} cta={`Explore ${sentenceCase(s.name)}`} />
          ))}
        </div>
      </Section>
    ),
  ];

  return (
    <PageShell
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path },
      ]}
      eyebrow={service.name}
      title={service.h1}
      intro={service.intro}
      faqs={service.faqs}
      schema={[schema]}
    >
      {sections.map((render, index) => render(index % 2 === 1))}
    </PageShell>
  );
}
