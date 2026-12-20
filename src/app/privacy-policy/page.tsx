import type { Metadata } from "next";
import { PageShell, Section } from "@/components/pages/PageParts";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Harshit Shukla",
  description:
    "How harshitshukla.dev handles contact enquiries, analytics, and local theme preferences, plus how to request data deletion.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PageShell
      crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }]}
      eyebrow="Legal"
      title="Privacy Policy"
      intro={[
        "Last updated: 20 December 2026. This policy explains what information is collected when you visit harshitshukla.dev or send a project enquiry.",
      ]}
    >
      <Section title="Information you provide" label="Enquiries">
        <div className="section-copy">
          <p>
            When you submit the contact form, email {site.email}, or message on WhatsApp, I collect the details you
            choose to share — such as your name, email address, company name, project type, budget range, and project
            description.
          </p>
          <p>
            Form submissions may be processed via Web3Forms solely to deliver your message to my inbox. I use these
            details only to respond to your enquiry and discuss potential work, never for unsolicited mailing lists or
            resale to third parties.
          </p>
        </div>
      </Section>

      <Section title="Analytics & browser storage" label="Technical data" surface>
        <div className="section-copy">
          <p>
            Your light or dark theme preference is saved locally in your browser via <code>localStorage</code> and is
            never transmitted to a server.
          </p>
          <p>
            When Google Analytics 4 is enabled, aggregated usage statistics (such as page views and outbound contact
            clicks) are recorded to understand site performance. No sensitive personal data or form contents are sent
            to analytics events.
          </p>
        </div>
      </Section>

      <Section title="Your rights & contact" label="Data requests">
        <div className="section-copy">
          <p>
            You can request access to, correction of, or deletion of any enquiry details you have sent at any time by
            emailing{" "}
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
