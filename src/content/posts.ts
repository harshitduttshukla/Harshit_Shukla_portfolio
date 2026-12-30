import { formatInr, startingPrices } from "@/lib/pricing";
import type { Faq } from "@/lib/seo";
import { plainText } from "@/components/content/RichText";
import { morePosts } from "./morePosts";
import { technicalSeoAuditPost } from "./technicalSeoAuditPost";

/** Ids of the article visuals rendered by components/content/ArticleCharts. */
export type ChartId =
  | "search-workflow"
  | "mobile-cwv-trend"
  | "page-weight-cwv"
  | "cwv-thresholds"
  | "seo-priorities"
  | "seo-roadmap";

/**
 * Ordered content blocks for long-form articles that need sub-headings, tables,
 * several code samples or charts within one section. Text supports RichText markup.
 * Code `content` is rendered as escaped text only — it is never executed.
 */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "code"; language: string; content: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][]; numeric?: number[] }
  | { type: "chart"; chart: ChartId };

/**
 * paragraphs/list items support inline [text](/link) and `code` markup.
 * Render order: paragraphs → list → code block → `after` paragraphs → blocks.
 */
export type PostSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  after?: string[];
  code?: { language: string; content: string };
  blocks?: PostBlock[];
};

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string;
  updated: string;
  tags: string[];
  /** Article category, shown as the eyebrow and emitted as articleSection. Defaults to tags[0] for display. */
  category?: string;
  intro: string;
  /** Opening paragraphs rendered at the top of the article body, before the table of contents. */
  lead?: string[];
  /** Render a table of contents linking to each section heading. */
  toc?: boolean;
  sections: PostSection[];
  relatedServices: string[];
  /** Visible FAQ (also emitted as FAQPage JSON-LD). Plain text only. */
  faqs?: Faq[];
  /** Hand-picked related guides; falls back to tag matching when omitted. */
  relatedPosts?: string[];
};

const basePosts: Post[] = [
  {
    slug: "website-development-cost-india",
    title: "How much does website development cost in India?",
    metaTitle: "Website Development Cost in India (2026 Guide) | Harshit Shukla",
    description:
      "A practical guide to website development costs in India: what drives the price, starting prices by type, hosting, maintenance and SEO costs, and how to budget.",
    published: "2026-11-22",
    updated: "2026-12-13",
    tags: ["Website cost", "India", "Business websites"],
    intro:
      "“How much will my website cost?” is the first question almost every client asks. Short answer: it depends mainly on how many unique page designs and custom features you need, plus recurring costs for hosting, maintenance and SEO. Below I explain what drives the price and share my own published starting prices, clearly separated from general advice, so you can budget sensibly.",
    sections: [
      {
        heading: "What actually drives the cost",
        paragraphs: ["The price of a website is mostly the time it takes to plan, build and test it. These factors move that time up or down:"],
        list: [
          "Number of unique page designs (not just number of pages)",
          "Custom functionality: bookings, payments, logins, dashboards",
          "Content: whether you provide copy and images or need help",
          "SEO setup: metadata, schema, speed and analytics",
          "Integrations: CRM, WhatsApp, email tools, payment gateways",
        ],
      },
      {
        heading: "My starting prices by type of website",
        paragraphs: [
          "These are my own published starting prices as a freelance developer, not market averages. Other developers and agencies price differently, and every project gets a fixed quote after scoping:",
        ],
        list: [
          `Starter website (up to 5 pages, mobile-friendly, contact form and WhatsApp button, basic on-page optimisation): from ${formatInr(startingPrices.starterWebsite)}`,
          `Business website with search optimisation (service and location pages, technical SEO and schema, analytics setup): from ${formatInr(startingPrices.businessWebsite)}`,
          `Web app or MVP (logins, roles, custom backend and database, admin dashboard): from ${formatInr(startingPrices.webApp)}`,
          `SaaS product (multi-tenant architecture, subscription-ready billing, role-based dashboards): from ${formatInr(startingPrices.saas)}`,
          `AI feature such as a chatbot or document workflow: from ${formatInr(startingPrices.aiFeature)}`,
        ],
        after: ["The [pricing page](/pricing) lists what each package includes."],
      },
      {
        heading: "Basic vs custom business websites",
        paragraphs: [
          "A basic website uses a simple layout to present who you are, what you do and how to contact you. A custom business website is planned around what customers search for: a separate page for each service, stronger calls to action, structured data and speed work, so it can bring in enquiries from Google. The difference in price is mostly the extra planning, page designs and search optimisation work.",
        ],
      },
      {
        heading: "E-commerce websites",
        paragraphs: [
          "Online stores vary more than any other type of site, so I quote them after scoping. The main cost drivers are the number of products and variants, the platform (a hosted store builder, WooCommerce or a custom build), payment gateways such as Razorpay, shipping and tax rules, inventory sync and order notifications. Hosted store builders also add monthly platform and app fees.",
        ],
      },
      {
        heading: "SaaS applications and AI-enabled websites",
        paragraphs: [
          "If visitors need to log in, manage data or pay a subscription, you are building a web application rather than a website, and the scope drives the price. My guides on [what a SaaS MVP costs](/blog/saas-mvp-development-cost) and [AI chatbots for business websites](/blog/ai-chatbot-for-business-website) explain those budgets, including the ongoing AI usage costs that a normal website doesn't have.",
        ],
      },
      {
        heading: "Hosting, domain and other recurring costs",
        paragraphs: ["Budget for these every year, separately from the build:"],
        list: [
          "Domain name renewal; compare the renewal price, not just the discounted first-year price",
          "Hosting; small static sites can often run on free or low-cost tiers, while web apps with databases need paid servers",
          "Business email, if you want addresses on your own domain",
          "Paid themes, plugins or app subscriptions, mainly on WordPress and store builders",
          "Third-party services such as SMS, WhatsApp messaging, maps or AI model usage",
        ],
        after: [
          "SSL certificates are usually free through your host or Let's Encrypt. Make sure the domain and hosting are registered in your name.",
        ],
      },
      {
        heading: "Maintenance costs",
        paragraphs: [
          "Websites need updates, backups, form checks and occasional fixes. WordPress sites need regular plugin and core updates; static Next.js sites need less, but still need dependency updates and content changes. I quote monthly support based on how much you expect to change. My [website maintenance checklist](/blog/website-maintenance-checklist) shows what's involved, so you can decide what to do yourself.",
        ],
      },
      {
        heading: "SEO costs",
        paragraphs: [
          `Building a search-ready site is a one-time cost; growing organic traffic is ongoing work. My [SEO services](/services/seo-services) start at ${formatInr(startingPrices.seoAudit)} for a technical audit with priority fixes, and ${formatInr(startingPrices.monthlySeo)} per month for ongoing search optimisation. Be wary of anyone who guarantees a #1 ranking.`,
        ],
      },
      {
        heading: "One-time vs recurring expenses",
        paragraphs: [],
        list: [
          "One-time: planning, design, development, content entry, initial search setup, launch",
          "Yearly: domain renewal, hosting (often billed monthly or yearly), paid plugins or licences",
          "Monthly (optional): maintenance and support, ongoing search growth, AI or messaging usage",
        ],
      },
      {
        heading: "Where cheap websites cost more later",
        paragraphs: ["Very low quotes often skip the things that make a website useful for business:"],
        list: [
          "No mobile optimisation, so most Indian visitors get a poor experience",
          "Heavy themes and plugins that make the site slow",
          "No search groundwork, so the site never appears on Google",
          "The domain or hosting registered in the developer's name, not yours",
        ],
      },
      {
        heading: "How to get an accurate quote",
        paragraphs: [
          "Write down the pages you need, three websites you like, the actions you want visitors to take (call, WhatsApp, form, purchase), and your launch date. With that, any developer can give you a fixed, meaningful quote instead of a guess. If you'd like one from me, see [how I work with businesses in India](/hire/freelance-web-developer-india) or [send your brief](/contact).",
        ],
      },
    ],
    faqs: [
      { q: "How much does a basic website cost in India?", a: `Prices vary widely between freelancers and agencies. My starter websites begin at ${formatInr(startingPrices.starterWebsite)} for up to five pages with a contact form, WhatsApp button and basic on-page optimisation.` },
      { q: "Is a website a one-time cost?", a: "The build is usually a one-time cost, but domain renewal and hosting recur every year, and maintenance or search support is ongoing if you choose it." },
      { q: "Do I pay for hosting separately?", a: "Usually yes. Hosting and the domain should be registered in your name and billed by the provider, so you keep full control. Small static sites can often use free or low-cost hosting tiers." },
    ],
    relatedServices: ["website-development", "seo-services"],
    relatedPosts: ["website-maintenance-checklist", "nextjs-vs-wordpress-business-website", "saas-mvp-development-cost"],
  },
  {
    slug: "nextjs-vs-wordpress-business-website",
    title: "Next.js vs WordPress for a business website",
    metaTitle: "Next.js vs WordPress for a Business Website | Harshit Shukla",
    description:
      "Should your business website be built with Next.js or WordPress? A developer's comparison of speed, SEO, security, editing and cost.",
    published: "2026-11-22",
    updated: "2026-12-13",
    tags: ["Next.js", "WordPress", "SEO"],
    intro:
      "WordPress powers a huge share of the web, and Next.js has become the default for modern React websites. Both can work well. The right choice depends on how your business will actually use the site.",
    sections: [
      {
        heading: "Speed and Core Web Vitals",
        paragraphs: [
          "Next.js sites can be pre-rendered to static HTML and served from a CDN, which makes them fast by default. WordPress can be fast too, but it usually needs caching plugins, careful theme choice and regular maintenance to stay that way. Either way, measure real-user results; my [Core Web Vitals guide](/blog/core-web-vitals-guide) explains how.",
        ],
      },
      {
        heading: "SEO",
        paragraphs: [
          "Both can rank well. WordPress makes basic SEO easy with plugins. Next.js gives developers precise control over metadata, structured data, rendering and performance — which matters most on competitive keywords.",
        ],
      },
      {
        heading: "Security and maintenance",
        paragraphs: ["WordPress sites need ongoing updates to core, themes and plugins. A statically exported Next.js site has a much smaller attack surface because there's no database or admin panel exposed publicly."],
      },
      {
        heading: "Editing content",
        paragraphs: ["WordPress wins on out-of-the-box editing for non-technical teams. With Next.js you either connect a headless CMS, keep WordPress as a headless backend, or have a developer update content."],
      },
      {
        heading: "My recommendation",
        paragraphs: ["Choose WordPress if you publish frequently, have non-technical editors, and need many plugins. Choose Next.js if speed, security and SEO control matter most, or if the site will grow into a web application."],
        list: ["Blog-heavy, many editors → WordPress (or headless CMS + Next.js)", "Lead-generation business site → Next.js", "Site that will grow into an app → Next.js"],
        after: [
          "Already on WordPress and planning to move? Follow my [WordPress to Next.js migration checklist](/blog/wordpress-to-nextjs-migration-seo) to protect your rankings, or see my [Next.js development service](/services/nextjs-development).",
        ],
      },
    ],
    relatedServices: ["nextjs-development", "website-development", "seo-services"],
  },
  {
    slug: "how-to-build-saas-mvp",
    title: "How to build a SaaS MVP without wasting months",
    metaTitle: "How to Build a SaaS MVP (Step-by-Step) | Harshit Shukla",
    description:
      "A practical, step-by-step approach to building a SaaS MVP: scoping, multi-tenant foundations, auth, billing and launching to real users quickly.",
    published: "2026-11-22",
    updated: "2026-12-13",
    tags: ["SaaS", "MVP", "Startups"],
    intro:
      "The point of an MVP is to learn whether people will use and pay for your product — as quickly and cheaply as possible. Here's the approach I use with founders.",
    sections: [
      {
        heading: "1. Define the one job",
        paragraphs: ["Write a single sentence: “[User] uses [product] to [do job] instead of [current workaround].” Every feature in the MVP must serve that sentence."],
      },
      {
        heading: "2. Cut the feature list in half — twice",
        paragraphs: ["List everything you want, then keep only what a user needs to complete the core job once. Settings pages, advanced reports and integrations can usually wait."],
      },
      {
        heading: "3. Get the foundations right",
        paragraphs: ["Some things are expensive to change later, so it's worth doing them properly from day one:"],
        list: ["A relational database such as PostgreSQL", "Tenant-aware data so customers never see each other's records", "Authentication and roles", "A clean API boundary between frontend and backend"],
        after: [
          "In the [multi-tenant apartment booking system](/work/apartment-booking-system) I built, these foundations meant Host, Admin and Client roles each saw only their own data, and availability checks were idempotent so concurrent requests couldn't double-book a room. Getting that right early is far cheaper than retrofitting it.",
        ],
      },
      {
        heading: "4. Charge early",
        paragraphs: ["Add billing (Stripe or Razorpay) as soon as the core workflow works. Willingness to pay is the most honest feedback you'll get."],
      },
      {
        heading: "5. Launch, measure, iterate",
        paragraphs: ["Put the MVP in front of real users, add basic analytics, talk to them weekly, and plan version two from what they do — not what they say they might do."],
      },
      {
        heading: "Budget and next steps",
        paragraphs: [
          "Scope drives cost far more than technology. My guide to [SaaS MVP development cost](/blog/saas-mvp-development-cost) explains the main budget drivers, and my [SaaS & MVP development service](/services/saas-development) describes how I help founders get from idea to first paying users.",
        ],
      },
    ],
    relatedServices: ["saas-development", "full-stack-development", "backend-api-development"],
  },
  {
    slug: "local-seo-checklist-small-business",
    title: "Local SEO checklist for small businesses",
    metaTitle: "Local SEO Checklist for Small Businesses | Harshit Shukla",
    description:
      "A practical local SEO checklist: Google Business Profile, consistent NAP details, local landing pages, schema markup, reviews and tracking.",
    published: "2026-11-22",
    updated: "2026-11-22",
    tags: ["Local SEO", "Google Business Profile", "Small business"],
    intro:
      "If customers search for “[service] near me” or “[service] in [city]”, local SEO decides whether they find you or a competitor. Work through this checklist in order.",
    sections: [
      {
        heading: "Google Business Profile",
        paragraphs: ["This is the most important local ranking asset you have."],
        list: ["Claim and verify your profile", "Choose the most accurate primary category", "Set service areas if you visit customers", "Add real photos, hours and services", "Post updates regularly"],
      },
      {
        heading: "Consistent NAP details",
        paragraphs: ["Your business Name, Address and Phone number should be identical on your website, Google profile, social profiles and directories."],
      },
      {
        heading: "Local landing pages",
        paragraphs: ["Create a page for each city or area you genuinely serve, with unique content about how you serve it. Avoid copying the same page with the city name swapped — Google treats that as thin content."],
      },
      {
        heading: "Schema markup",
        paragraphs: ["Add LocalBusiness or ProfessionalService JSON-LD with your address, phone, opening hours and service area so search engines understand your business."],
      },
      {
        heading: "Reviews",
        paragraphs: ["Ask happy customers for honest Google reviews and reply to every review. Never buy or fake reviews — it violates Google's policies and can get your profile suspended."],
      },
      {
        heading: "Track progress",
        paragraphs: ["Use Google Search Console for search queries and Google Business Profile insights for calls, direction requests and website clicks."],
      },
    ],
    relatedServices: ["seo-services", "website-development"],
  },
];

export const posts: Post[] = [...basePosts, ...morePosts, technicalSeoAuditPost];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Stable anchor id for a section heading (used by the table of contents). */
export function headingId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Readable prose in a block. Code samples are excluded: they are scanned, not read word by word. */
function blockText(block: PostBlock): string[] {
  switch (block.type) {
    case "p":
    case "h3":
      return [block.text];
    case "list":
      return block.items;
    case "table":
      return [block.caption, ...block.head, ...block.rows.flat()];
    default:
      return [];
  }
}

export function readingTime(post: Post): number {
  const text = plainText(
    [
      post.intro,
      ...(post.lead ?? []),
      ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? []), ...(s.after ?? []), ...(s.blocks ?? []).flatMap(blockText)]),
      ...(post.faqs ?? []).flatMap((f) => [f.q, f.a]),
    ].join(" "),
  );
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}
