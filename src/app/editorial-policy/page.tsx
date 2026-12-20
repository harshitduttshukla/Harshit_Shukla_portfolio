import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Section } from "@/components/pages/PageParts";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Editorial Policy & Disclaimers | Harshit Shukla",
  description:
    "How technical articles, case studies, pricing guides, and search recommendations are written, verified, and updated.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <PageShell
      crumbs={[{ name: "Home", path: "/" }, { name: "Editorial Policy", path: "/editorial-policy" }]}
      eyebrow="Transparency"
      title="Editorial Policy & Disclaimers"
      intro={[
        "Last updated: 20 December 2026. Every technical guide, case study, and pricing article on harshitshukla.dev is written directly by Harshit Shukla from production engineering work.",
      ]}
    >
      <Section title="Authorship & verification" label="Standards">
        <div className="section-copy">
          <p>
            Articles and case studies reflect hands-on implementation across Next.js, TypeScript, Node.js, FastAPI,
            PostgreSQL, AWS, and technical search audits. Author background and credentials are listed on the{" "}
            <Link className="text-link" href="/about">
              About page
            </Link>
            .
          </p>
          <p>
            Technical recommendations follow primary vendor documentation (such as web.dev and Google Search Central).
            Any hypothetical or illustrative cost examples are clearly labelled with their assumptions.
          </p>
        </div>
      </Section>

      <Section title="Corrections & updates" label="Maintenance" surface>
        <div className="section-copy">
          <p>
            Articles display both published and updated dates when meaningful revisions are made (for example, when Core
            Web Vitals metrics or framework defaults change). Report any technical error to{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>
      </Section>

      <Section title="Disclaimers" label="Important notice">
        <div className="section-copy">
          <p>
            All articles, cost breakdowns, and checklists are general informational resources and do not constitute
            legal, tax, compliance, or financial advice. Search visibility depends on competition and search-engine
            algorithms outside any developer&apos;s control, so no ranking position is ever guaranteed.
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
