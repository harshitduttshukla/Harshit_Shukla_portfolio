import { formatInr, startingPrices } from "@/lib/pricing";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Companies } from "@/components/sections/Companies";
import { WorkWithMe } from "@/components/sections/WorkWithMe";
import { Certifications } from "@/components/sections/Certifications";
import { CtaBand } from "@/components/pages/PageParts";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema, type Faq } from "@/lib/seo";

const homeFaqs: Faq[] = [
  {
    q: "Do you work with clients outside Lucknow and India?",
    a: "Yes. Lucknow is just my home base — I work remotely with clients across India and in the USA, UK, UAE, Europe and Australia, with overlap hours planned around your time zone.",
  },
  {
    q: "What services do you offer?",
    a: "Full-stack and Next.js development, backend APIs, SaaS and MVP development, AI and LLM apps, business websites, deployment and DevOps, and SEO services including technical audits, on-page SEO and schema markup.",
  },
  {
    q: "How much does a project cost?",
    a: `Starter websites start at ${formatInr(startingPrices.starterWebsite)}, business websites with SEO at ${formatInr(startingPrices.businessWebsite)}, and web apps or MVPs at ${formatInr(startingPrices.webApp)}. International projects are quoted in USD, GBP or AED. You get a fixed quote after a short call.`,
  },
  {
    q: "Can you help my website rank on Google?",
    a: "Yes. I fix technical SEO issues directly in the code, optimise pages for the right keywords and add structured data. No honest SEO can guarantee a #1 ranking, but I remove the barriers and track progress in Search Console.",
  },
  {
    q: "How do we get started?",
    a: "Send a message through the contact form, email or WhatsApp with a few details about your project. I'll reply within one working day to set up a free call.",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <Projects />
      <Companies />
      <Skills />
      <WorkWithMe />
      <Certifications />
      <section className="page-section home-faq" id="faq">
        <div className="section-container">
          <p className="section-label">FAQ</p>
          <h2>Frequently asked questions</h2>
          <div className="faq-list">
            {homeFaqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title="Have a project in mind?"
        text="Tell me what you're building. I reply within one working day with next steps."
      />
      <Footer />
      <JsonLd data={[faqSchema(homeFaqs)]} />
    </main>
  );
}
