import type { Metadata } from "next";
import Link from "next/link";
import { PageShell, Section } from "@/components/pages/PageParts";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service | Harshit Shukla",
  description:
    "Terms governing website use, project scoping, milestone quotes, code ownership, and independent software services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <PageShell
      crumbs={[{ name: "Home", path: "/" }, { name: "Terms of Service", path: "/terms" }]}
      eyebrow="Legal"
      title="Terms of Service"
      intro={[
        "Last updated: 20 December 2026. These terms apply to using harshitshukla.dev and engaging Harshit Shukla for freelance development or technical consulting.",
      ]}
    >
      <Section title="Website content & estimates" label="General">
        <div className="section-copy">
          <p>
            Published starting prices on the <Link className="text-link" href="/pricing">pricing page</Link> and blog
            articles are indicative only. Every client engagement is governed by a separate written scope, milestone
            schedule, and fixed quote agreed before work begins.
          </p>
        </div>
      </Section>

      <Section title="Ownership & deliverables" label="Client work" surface>
        <div className="section-copy">
          <p>
            Domains, hosting accounts, and repositories for client projects are set up in the client&apos;s own name
            unless agreed otherwise in writing. Full intellectual property rights to custom project code transfer to the
            client upon cleared milestone payment.
          </p>
        </div>
      </Section>

      <Section title="Independence & disclaimers" label="Scope">
        <div className="section-copy">
          <p>
            Harshit Shukla operates as an independent freelance developer and is not affiliated with or endorsed by
            third-party vendors mentioned on this site (including OpenAI, Anthropic, Google, Vercel, or AWS).
          </p>
          <p>
            Technical guides and articles are provided &ldquo;as is&rdquo; for educational reference. Questions about
            these terms can be sent to{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
