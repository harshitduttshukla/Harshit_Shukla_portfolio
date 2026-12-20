import { formatInr, startingPrices } from "@/lib/pricing";
import type { Faq } from "@/lib/seo";

export const homeFaqs: Faq[] = [
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I work remotely with clients in India, the USA, UK, UAE, Europe, and Australia. We plan overlap hours around your time zone.",
  },
  {
    q: "What services do you offer?",
    a: "I build full-stack Next.js apps, backend APIs, SaaS MVPs, AI apps, and business websites. I also handle DevOps and SEO services like technical audits, on-page fixes, and schema markup.",
  },
  {
    q: "How much does a project cost?",
    a: `Starter websites start at ${formatInr(startingPrices.starterWebsite)}. Business websites with search setup start at ${formatInr(startingPrices.businessWebsite)}, and web apps or MVPs start at ${formatInr(startingPrices.webApp)}. I quote global clients in USD, GBP, or AED after a short call.`,
  },
  {
    q: "Can you help my website rank on Google?",
    a: "Yes. I fix technical SEO issues in the code, refine page content, and add schema markup. No specialist can promise a #1 rank, so I remove site blocks and track results in Search Console.",
  },
  {
    q: "How do we get started?",
    a: "Send a message through the contact form, email, or WhatsApp with your project details. I'll reply within one working day to set up a free call.",
  },
];
