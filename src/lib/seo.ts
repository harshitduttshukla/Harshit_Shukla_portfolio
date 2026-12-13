import type { Metadata } from "next";
import { SITE_URL, absoluteUrl, site } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function pageMetadata({ title, description, path, type = "website", publishedTime, modifiedTime }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: site.ogImage, width: 1200, height: 630, alt: `${site.name} — ${site.shortTitle}` }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_IN",
      images,
      ...(type === "article"
        ? { type: "article", publishedTime, modifiedTime: modifiedTime ?? publishedTime, authors: [SITE_URL] }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: site.twitter,
      images: [site.ogImage],
    },
  };
}

type Schema = Record<string, unknown>;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The site's one entity: Harshit Shukla, an individual freelance developer.
 * Deliberately a Person (not ProfessionalService/LocalBusiness): there is no
 * registered business or public office address to describe.
 */
export const personSchema: Schema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.name,
  url: SITE_URL,
  image: absoluteUrl("/harshit-shukla-portrait.png"),
  jobTitle: site.jobTitle,
  description:
    "Freelance full-stack developer in India building websites, Next.js applications, SaaS products, AI/LLM features and technical SEO for clients in India and worldwide, delivered remotely.",
  email: `mailto:${site.email}`,
  telephone: site.phone,
  homeLocation: { "@type": "Country", name: "India" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Lovely Professional University" },
  knowsAbout: [
    "Full-stack web development",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "SaaS development",
    "LLM application development",
    "Technical SEO",
    "Docker",
    "AWS",
  ],
  sameAs: [...site.sameAs],
};

export const websiteSchema: Schema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: site.name,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(items: Crumb[]): Schema {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export type Faq = { q: string; a: string };

export function faqSchema(faqs: Faq[]): Schema {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
