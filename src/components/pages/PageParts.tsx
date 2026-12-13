import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, type Crumb, type Faq } from "@/lib/seo";
import { site } from "@/lib/site";
import { RichText } from "@/components/content/RichText";
import type { DetailBlock } from "@/content/types";

export function CtaButtons() {
  return (
    <div className="hero-actions">
      <Link href="/contact" className="btn btn-primary">
        Get a free quote <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
      <a href={site.whatsapp} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={17} aria-hidden="true" /> WhatsApp me
      </a>
    </div>
  );
}

type SectionProps = { title: string; label?: string; children: ReactNode; surface?: boolean; id?: string };

export function Section({ title, label, children, surface, id }: SectionProps) {
  return (
    <section className={`page-section${surface ? " section-surface" : ""}`} id={id}>
      <div className="section-container">
        {label ? <p className="section-label">{label}</p> : null}
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function FaqSection({ faqs, title = "Frequently asked questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <Section title={title} label="FAQ">
      <div className="faq-list">
        {faqs.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function CtaBand({
  title = "Have a project in mind?",
  text = "Tell me what you're building. I reply within one working day with next steps — wherever you are in the world.",
}: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="section-container">
        <h2>{title}</h2>
        <p>{text}</p>
        <CtaButtons />
      </div>
    </section>
  );
}

/** Default call-to-action text that matches the destination type. */
function defaultCta(href: string): string {
  if (href.startsWith("/work/")) return "Read case study";
  if (href.startsWith("/services/")) return "Explore this service";
  if (href.startsWith("/blog/")) return "Read the guide";
  if (href.startsWith("/hire/")) return "See hiring details";
  return "Learn more";
}

export function LinkCard({ href, title, text, meta, cta }: { href: string; title: string; text: string; meta?: string; cta?: string }) {
  return (
    <article className="info-card service-card">
      {meta ? <span className="badge">{meta}</span> : null}
      <h3>
        <Link href={href}>{title}</Link>
      </h3>
      <p>{text}</p>
      <Link href={href} className="text-link">
        {cta ?? defaultCta(href)} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  );
}

/** Copy block for service / hire / case-study pages. Paragraphs support RichText links. */
export function DetailSection({ block, surface }: { block: DetailBlock; surface?: boolean }) {
  return (
    <Section title={block.heading} label={block.label} surface={surface}>
      {block.paragraphs.length ? (
        <div className="section-copy">
          {block.paragraphs.map((p) => <p key={p}><RichText text={p} /></p>)}
        </div>
      ) : null}
      {block.list ? (
        <ul className="check-list">
          {block.list.map((li) => <li key={li}><RichText text={li} /></li>)}
        </ul>
      ) : null}
    </Section>
  );
}

type PageShellProps = {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  intro: string[];
  children?: ReactNode;
  faqs?: Faq[];
  schema?: Record<string, unknown>[];
  cta?: { title?: string; text?: string };
  heroExtra?: ReactNode;
};

export function PageShell({ crumbs, eyebrow, title, intro, children, faqs, schema = [], cta, heroExtra }: PageShellProps) {
  const graph = [breadcrumbSchema(crumbs), ...schema, ...(faqs && faqs.length ? [faqSchema(faqs)] : [])];
  return (
    <main>
      <header className="page-hero">
        <div className="section-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((crumb, index) => (
                <li key={crumb.path}>
                  {index === crumbs.length - 1 ? (
                    <span aria-current="page">{crumb.name}</span>
                  ) : (
                    <Link href={crumb.path}>{crumb.name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="section-label">{eyebrow}</p>
          <h1>{title}</h1>
          <div className="page-lead">
            {intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          {heroExtra}
          <CtaButtons />
        </div>
      </header>
      {children}
      {faqs && faqs.length ? <FaqSection faqs={faqs} /> : null}
      <CtaBand {...cta} />
      <Footer />
      <JsonLd data={graph} />
    </main>
  );
}
