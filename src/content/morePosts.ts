import { formatInr, startingPrices } from "@/lib/pricing";
import type { Post } from "./posts";

const d = "2026-11-22";

export const morePosts: Post[] = [
  {
    slug: "cost-to-hire-web-developer-usa-vs-offshore",
    title: "Cost to hire a web developer in the US vs a remote developer from India",
    metaTitle: "Cost to Hire a Web Developer: US vs Remote India (2026 Guide)",
    description:
      "Compare the real cost of hiring a US-based web developer, a US agency or a remote freelance developer from India, and how US startups get senior work for less.",
    published: d,
    updated: "2026-12-13",
    tags: ["USA", "Hiring", "Remote work", "Cost"],
    intro:
      "Short answer: a remote senior freelancer from India usually costs a fraction of a US agency for the same scope. Hiring in-house in the US is the most expensive option once salary, benefits and recruiting are included. What matters is choosing the option that gives you reliable, accountable delivery.",
    sections: [
      {
        heading: "The three main options for US businesses",
        paragraphs: [],
        list: [
          "In-house US developer: highest cost (salary, benefits, taxes, recruiting), full-time availability",
          "US agency: high hourly rates, a full team and formal process",
          "Remote freelance developer from India: lower rates, direct communication, one person owning the build",
        ],
      },
      {
        heading: "What you actually pay for",
        paragraphs: [
          "With an agency, part of the price covers sales, account management and office overheads. With a freelancer, almost all of it goes into design, development and testing. The quality depends on the person, not the country, which is why reviewing live work matters more than location.",
        ],
      },
      {
        heading: "Making the time difference work",
        paragraphs: [
          "India is 9.5 to 12.5 hours ahead of the US. A short overlap call in your morning plus written updates means work moves forward while you sleep. Many US startups find this speeds projects up rather than slowing them down.",
        ],
      },
      {
        heading: "How to hire safely",
        paragraphs: [],
        list: [
          "Review live projects and ask about the developer's exact role",
          "Agree a fixed USD price per milestone, paid via Wise, PayPal or bank transfer",
          "Sign an NDA and contractor agreement with IP assigned to you",
          "Keep the domain, hosting and code repository under your accounts",
        ],
      },
      {
        heading: "Get a quote",
        paragraphs: [
          "If you're a US founder or business, I can scope your website, SaaS MVP or AI feature on a short call and send a fixed USD quote. See [how I work with US clients](/hire/remote-developer-for-usa), or read the full guide to [hiring a remote developer from India](/blog/hire-remote-developer-from-india).",
        ],
      },
    ],
    relatedServices: ["full-stack-development", "saas-development"],
  },
  {
    slug: "why-website-not-showing-on-google",
    title: "Why is my website not showing on Google? 9 common reasons and fixes",
    metaTitle: "Website Not Showing on Google? 9 Reasons & Fixes | Harshit Shukla",
    description:
      "Your new website isn't appearing in Google search? Here are the nine most common causes, from noindex tags to missing sitemaps, and exactly how to fix each one.",
    published: d,
    updated: "2026-12-13",
    tags: ["SEO", "Google Search Console", "Indexing"],
    intro:
      "It's one of the most common messages I get: “My website is live, but I can't find it on Google.” In most cases the cause is one of a short list of technical problems, and almost all of them can be fixed in an afternoon. Here's how to work through them.",
    sections: [
      {
        heading: "1. Google simply hasn't found it yet",
        paragraphs: [
          "A brand-new domain can take anywhere from a few days to a few weeks to be crawled. Search “site:yourdomain.com” on Google. If nothing appears, Google hasn't indexed any page yet.",
          "Fix: add the site to Google Search Console, submit your sitemap and use the URL Inspection tool to request indexing for your homepage and key service pages.",
        ],
      },
      {
        heading: "2. A noindex tag is blocking it",
        paragraphs: [
          "Many website builders and WordPress themes have a “discourage search engines” option that is switched on during development and forgotten at launch. It adds a noindex tag that tells Google not to list the page.",
          "Fix: view the page source and search for “noindex”. Remove it, then request indexing again in Search Console.",
        ],
      },
      {
        heading: "3. robots.txt is blocking Google",
        paragraphs: [
          "A single line in robots.txt, “Disallow: /”, blocks crawlers from the whole site. Open yourdomain.com/robots.txt and check what it says.",
        ],
      },
      {
        heading: "4–6. Sitemap, duplicate URLs and canonicals",
        paragraphs: ["These three problems often appear together:"],
        list: [
          "No XML sitemap, or one that lists old or broken URLs",
          "The same page reachable at www and non-www, or http and https, without redirects",
          "Canonical tags pointing to the wrong page, so Google ignores the one you want",
        ],
      },
      {
        heading: "7. The content is too thin to rank",
        paragraphs: [
          "A homepage with a logo, a slogan and a contact form gives Google almost nothing to understand. Each service you offer should have its own page that explains what you do, who it's for, where you work and how much it roughly costs.",
        ],
      },
      {
        heading: "8. The site is very slow or broken on mobile",
        paragraphs: [
          "Google indexes the mobile version of your site. If it loads slowly or the layout breaks on a phone, users leave and rankings can suffer. Run the page through PageSpeed Insights and fix the biggest issues first, usually oversized images and heavy scripts. My [Core Web Vitals guide](/blog/core-web-vitals-guide) explains what to look for.",
        ],
      },
      {
        heading: "9. You're targeting keywords that are too competitive",
        paragraphs: [
          "A new site will not rank for “web developer” on day one. Start with specific, local or long-tail searches such as “website developer for clinics in your city”, then build authority over time with helpful content and real backlinks.",
        ],
      },
      {
        heading: "When to get help",
        paragraphs: [
          "If you've checked all of this and still don't appear, a [technical SEO audit](/services/seo-services) will find the cause. I fix these issues directly in the code rather than just sending a report.",
        ],
      },
    ],
    relatedServices: ["seo-services", "website-development"],
  },
  {
    slug: "freelance-developer-vs-agency",
    title: "Freelance developer vs agency: which should you hire?",
    metaTitle: "Freelance Developer vs Agency: Which to Hire? (Honest Guide)",
    description:
      "Comparing a freelance web developer with a development agency on cost, speed, communication, risk and quality, so you can choose the right fit for your project.",
    published: d,
    updated: "2026-12-13",
    tags: ["Hiring", "Freelancing", "Business websites"],
    intro:
      "Both freelancers and agencies can build great websites and apps. The right choice depends on your project size, budget and how involved you want to be. As a freelancer I'm obviously biased, so I've tried to be fair about where agencies are the better choice.",
    sections: [
      {
        heading: "Cost",
        paragraphs: [
          "Freelancers usually cost less because there are no account managers, sales teams or office overheads built into the price. For the same budget, you often get more senior hands-on work.",
        ],
      },
      {
        heading: "Communication",
        paragraphs: [
          "With a freelancer you talk directly to the person writing the code. Questions get answered quickly and nothing is lost between a project manager and a developer. With an agency, you get a structured process but more layers.",
        ],
      },
      {
        heading: "When an agency is the better choice",
        paragraphs: ["Choose an agency if:"],
        list: [
          "You need a large team working in parallel (design, mobile, backend, QA) on a tight deadline",
          "Your company requires formal vendor contracts, SLAs and 24/7 support",
          "The project is large enough that one person would become a bottleneck",
        ],
      },
      {
        heading: "When a freelancer is the better choice",
        paragraphs: ["Choose a freelancer if:"],
        list: [
          "You're building a business website, MVP or a focused web app",
          "You want one accountable person from planning to launch",
          "Budget matters and you'd rather pay for development than overheads",
          "You value speed and direct communication",
        ],
      },
      {
        heading: "How to reduce risk with either option",
        paragraphs: [
          "Ask to see live projects, not just screenshots. Agree milestones and pay in stages. Make sure the domain, hosting and code repository are in your name, and get a written scope before work starts. These [12 questions to ask before hiring a web developer](/blog/questions-to-ask-before-hiring-web-developer) cover the rest.",
          "Considering a freelancer in another country? My guide to [hiring a remote developer from India](/blog/hire-remote-developer-from-india) covers contracts, payments and time zones, and you can see [how I work with clients in India](/hire/freelance-web-developer-india).",
        ],
      },
    ],
    relatedServices: ["full-stack-development", "website-development"],
  },
  {
    slug: "questions-to-ask-before-hiring-web-developer",
    title: "12 questions to ask before hiring a web developer",
    metaTitle: "12 Questions to Ask Before Hiring a Web Developer | Harshit Shukla",
    description:
      "A practical checklist of questions to ask any web developer before you hire them, covering portfolio, ownership, SEO, timelines, payments and support.",
    published: d,
    updated: "2026-12-13",
    tags: ["Hiring", "Checklist", "Business websites"],
    intro:
      "Hiring the wrong developer is expensive: missed deadlines, a site you can't edit, or code nobody else can maintain. These twelve questions will quickly separate professionals from people who will leave you stuck.",
    sections: [
      {
        heading: "About their experience",
        paragraphs: [],
        list: [
          "Can you show me live websites or apps you've built, and what exactly you did on each?",
          "Have you built something similar to my project before?",
          "Which technologies will you use, and why are they right for my project?",
        ],
      },
      {
        heading: "About ownership and access",
        paragraphs: [],
        list: [
          "Will the domain, hosting and code be registered in my name?",
          "Will I get access to the code repository?",
          "Can I edit content myself after launch, and how?",
        ],
      },
      {
        heading: "About SEO and performance",
        paragraphs: [],
        list: [
          "What SEO setup is included (titles, meta descriptions, sitemap, schema)?",
          "How will you make sure the site is fast on mobile?",
          "Will you set up Google Search Console and Analytics?",
        ],
      },
      {
        heading: "About the process",
        paragraphs: [],
        list: [
          "What's the timeline, and how will I see progress along the way?",
          "How are payments split into milestones?",
          "What support do you offer after launch, and what does it cost?",
        ],
      },
      {
        heading: "Red flags to watch for",
        paragraphs: [
          "Be careful if a developer won't show live work, asks for 100% payment upfront, refuses to put the domain in your name, or promises a guaranteed #1 ranking on Google. Nobody honest can promise that. If you're still deciding between hiring styles, compare a [freelance developer and an agency](/blog/freelance-developer-vs-agency).",
        ],
      },
    ],
    relatedServices: ["website-development", "full-stack-development"],
  },
  {
    slug: "core-web-vitals-guide",
    title: "Core Web Vitals explained: LCP, INP and CLS (and how to fix them)",
    metaTitle: "Core Web Vitals Explained: LCP, INP, CLS & How to Fix Them",
    description:
      "A plain-English guide to Core Web Vitals: what LCP, INP and CLS measure, Google's thresholds, field vs lab data, and practical fixes with a debugging workflow.",
    published: d,
    updated: "2026-12-13",
    tags: ["Performance", "Technical SEO", "Core Web Vitals"],
    intro:
      "Core Web Vitals are Google's way of measuring whether a page feels fast and stable to real visitors. Short answer: LCP measures loading, INP measures responsiveness and CLS measures visual stability, and a page passes when at least 75% of real visits are within the “good” threshold for all three. They're part of Google's page experience signals, but more importantly, slow pages lose customers. Here's what each metric means, how to test it and how to fix it.",
    sections: [
      {
        heading: "Core Web Vitals at a glance",
        paragraphs: [
          "Google assesses each metric at the 75th percentile of page loads, separately for mobile and desktop. These are the thresholds documented on [web.dev](https://web.dev/articles/vitals):",
        ],
        list: [
          "Largest Contentful Paint (LCP): good at 2.5 seconds or less; poor above 4 seconds",
          "Interaction to Next Paint (INP): good at 200 milliseconds or less; poor above 500 milliseconds",
          "Cumulative Layout Shift (CLS): good at 0.1 or less; poor above 0.25",
        ],
        after: [
          "INP replaced First Input Delay (FID) as a Core Web Vital in March 2024, so older guides that mention FID are out of date.",
        ],
      },
      {
        heading: "LCP: how quickly the main content appears",
        paragraphs: [
          "[Largest Contentful Paint](https://web.dev/articles/lcp) measures how long it takes for the biggest visible element, usually a hero image or headline, to render. Common causes of slow LCP:",
        ],
        list: [
          "A slow server response (high Time to First Byte), often from uncached server rendering or distant hosting",
          "Render-blocking CSS and JavaScript in the page head",
          "A hero image that is oversized, in an old format, or lazy-loaded when it shouldn't be",
          "Main content that only appears after client-side JavaScript runs",
        ],
      },
      {
        heading: "How to fix a slow LCP",
        paragraphs: [
          "Serve pre-rendered HTML from a CDN, resize and compress images, use WebP or AVIF, never lazy-load the LCP image, and give it a high fetch priority so the browser downloads it early:",
        ],
        code: {
          language: "html",
          content: "<img src=\"/hero.webp\" width=\"1200\" height=\"630\" fetchpriority=\"high\" alt=\"Team at work\">",
        },
      },
      {
        heading: "INP: how quickly the page responds",
        paragraphs: [
          "[Interaction to Next Paint](https://web.dev/articles/inp) measures the delay between a tap, click or key press and the page visibly responding, across the whole visit. Poor INP usually comes from the browser's main thread being busy:",
        ],
        list: [
          "Long JavaScript tasks, often from large bundles or heavy hydration",
          "Third-party scripts such as chat widgets, tag managers and ad scripts",
          "Event handlers that do too much work before updating the screen",
          "Very large pages where every update re-renders thousands of elements",
        ],
        after: [
          "Common fixes: remove scripts you don't need, load third-party widgets later, split large bundles, break long tasks into smaller pieces, and update the screen first before doing slower work.",
        ],
      },
      {
        heading: "CLS: whether the layout jumps around",
        paragraphs: [
          "[Cumulative Layout Shift](https://web.dev/articles/cls) measures unexpected movement, like a button moving just as you try to tap it. The usual causes are images and embeds without dimensions, banners or cookie notices injected above content, and web fonts that change text size when they load.",
          "Common fixes: set width and height (or a CSS aspect ratio) on images, videos and iframes; reserve space for anything that loads later; and load fonts with `font-display: swap` and a closely matched fallback.",
        ],
        code: {
          language: "css",
          content: [
            "/* Reserve space for a responsive video embed before it loads */",
            ".video-embed { aspect-ratio: 16 / 9; width: 100%; }",
          ].join("\n"),
        },
      },
      {
        heading: "Field data vs lab data",
        paragraphs: [
          "Field data comes from real Chrome users through the Chrome User Experience Report (CrUX), aggregated over the previous 28 days. It is what Google uses for Core Web Vitals. Lab data, such as a Lighthouse test, is a single simulated page load on a fixed device and network. It is ideal for diagnosing problems, but it can't measure INP directly because nobody interacts with the page.",
          "This is why a page can score well in Lighthouse and still fail Core Web Vitals in the field, or the other way round. Always check field data first, then use lab tools to find the cause.",
        ],
      },
      {
        heading: "Tools for measuring Core Web Vitals",
        paragraphs: [],
        list: [
          "Google Search Console's Core Web Vitals report groups similar URLs and shows which pass, need improvement or are poor. New or low-traffic sites often see “not enough data” until enough real visits are collected.",
          "[PageSpeed Insights](https://pagespeed.web.dev/) shows field data for a URL or the whole origin when it's available, plus a Lighthouse lab test with specific suggestions.",
          "Chrome DevTools' Performance panel shows live LCP, INP and CLS as you use the page, and records traces that show exactly which script or element is responsible.",
          "Real-user monitoring with the open-source `web-vitals` JavaScript library, or `useReportWebVitals` in Next.js, sends your own visitors' metrics to analytics.",
        ],
      },
      {
        heading: "A practical debugging workflow",
        paragraphs: [],
        list: [
          "Open the Core Web Vitals report in Search Console and note which metric fails, on which device, for which group of URLs",
          "Pick one representative URL from the failing group and run it through PageSpeed Insights",
          "Reproduce the problem in Chrome DevTools with mobile CPU and network throttling",
          "Identify the cause: which element is the LCP, which interaction is slow, which element shifts",
          "Fix the cause on the shared template, so every page in the group benefits",
          "Deploy, confirm the fix in lab tests, then click “Validate fix” in Search Console and wait for the 28-day field window to update",
        ],
      },
      {
        heading: "Next.js optimisation techniques",
        paragraphs: ["Next.js gives you good tools, but they only help when used deliberately:"],
        list: [
          "Render marketing pages statically (SSG) so HTML is served instantly from a CDN",
          "Keep components as React Server Components unless they need interactivity, to reduce the JavaScript sent to the browser",
          "Use `next/image` with correct `sizes` so phones don't download desktop-sized images, and don't lazy-load the hero image",
          "Self-host fonts with `next/font` or a preloaded WOFF2 file to avoid layout shifts and extra connections",
          "Load third-party scripts with `next/script` and a later strategy such as `lazyOnload` when they aren't needed immediately",
          "Load heavy widgets, such as maps or chat, with dynamic imports only when they're needed",
        ],
        after: [
          "If your site needs this kind of work, my [Next.js development service](/services/nextjs-development) and [technical SEO service](/services/seo-services) both include Core Web Vitals fixes in the code.",
        ],
      },
      {
        heading: "How much do Core Web Vitals affect rankings?",
        paragraphs: [
          "Core Web Vitals are part of the page experience signals Google uses, but [Google's documentation](https://developers.google.com/search/docs/appearance/core-web-vitals) is clear that relevant, helpful content matters more. Treat passing Core Web Vitals as a baseline for a good experience and better conversions, not as a shortcut to rankings.",
          "Performance is only one part of a site's technical health. My [technical SEO audit checklist](/blog/technical-seo-audit-checklist) covers the crawling, indexing, rendering and canonical checks to run alongside it.",
        ],
      },
      {
        heading: "Why framework choice matters less than you think",
        paragraphs: [
          "Framework choice alone does not guarantee good results. A Next.js site can still ship too much JavaScript, and a WordPress site can pass with careful theme and plugin choices. Prioritise the largest image or headline for LCP, reduce long main-thread tasks for INP, and reserve space for images, fonts and embeds for CLS. The [Next.js vs WordPress comparison](/blog/nextjs-vs-wordpress-business-website) covers the wider trade-offs.",
        ],
      },
      {
        heading: "References",
        paragraphs: [],
        list: [
          "[Web Vitals overview — web.dev](https://web.dev/articles/vitals)",
          "[Largest Contentful Paint — web.dev](https://web.dev/articles/lcp)",
          "[Interaction to Next Paint — web.dev](https://web.dev/articles/inp)",
          "[Cumulative Layout Shift — web.dev](https://web.dev/articles/cls)",
          "[Understanding Core Web Vitals and Google search results — Google Search Central](https://developers.google.com/search/docs/appearance/core-web-vitals)",
        ],
      },
    ],
    faqs: [
      { q: "What are good Core Web Vitals scores?", a: "LCP of 2.5 seconds or less, INP of 200 milliseconds or less and CLS of 0.1 or less, measured at the 75th percentile of real page visits." },
      { q: "Why does Search Console say there isn't enough data?", a: "The report relies on real Chrome user data. New or low-traffic sites often don't have enough visits yet. Use PageSpeed Insights lab tests and Chrome DevTools in the meantime." },
      { q: "Did INP replace FID?", a: "Yes. Interaction to Next Paint replaced First Input Delay as a Core Web Vital in March 2024." },
      { q: "Does my Lighthouse score affect rankings?", a: "Not directly. Google uses field data from real users for Core Web Vitals. Lighthouse is a lab tool for finding and fixing problems." },
    ],
    relatedServices: ["seo-services", "nextjs-development"],
    relatedPosts: ["wordpress-to-nextjs-migration-seo", "why-website-not-showing-on-google", "nextjs-vs-wordpress-business-website"],
  },
  {
    slug: "ai-chatbot-for-business-website",
    title: "AI chatbot for business websites: cost, benefits and setup",
    metaTitle: "AI Chatbot for Business Websites: Cost, Benefits & Setup",
    description:
      "What an AI chatbot for a business website costs, how it works (RAG), free vs custom options, worked cost examples in INR and USD, and when it isn't worth it.",
    published: d,
    updated: "2026-12-13",
    tags: ["AI", "Chatbots", "AI chatbot for website", "LLM apps"],
    intro:
      "Short answer: an AI chatbot is worth adding to a business website when it answers a steady stream of repeat questions from your own content and hands genuine leads to a person. It usually isn't worth it for a low-traffic site whose questions a clear FAQ page already answers. This guide explains how these chatbots work, what they cost to build and run, and how to add one without hurting your site.",
    sections: [
      {
        heading: "What is an AI chatbot for a business website?",
        paragraphs: [
          "An AI chatbot is a chat widget on your website that uses a large language model (LLM) to understand a visitor's question in their own words and reply in natural language. Set up properly, it answers from your services, prices, policies and FAQs, collects contact details and passes the conversation to you when a person is needed.",
        ],
      },
      {
        heading: "Traditional chatbots vs LLM-powered chatbots",
        paragraphs: ["The word “chatbot” covers two very different tools:"],
        list: [
          "Rule-based chatbots follow buttons and keyword trees you design. They are predictable and cheap to run, but break as soon as a visitor phrases something unexpectedly.",
          "LLM-powered chatbots understand free-text questions, including spelling mistakes, Hindi and Hinglish. They are far more flexible, but each message has a usage cost, and without grounding in your content they can produce confident, wrong answers.",
        ],
        after: [
          "Many good setups combine both: fixed buttons for common actions such as “See prices” or “Book a call”, and AI for everything typed in free text.",
        ],
      },
      {
        heading: "How it works: retrieval-augmented generation (RAG), explained simply",
        paragraphs: [
          "Instead of letting the AI guess, a well-built chatbot looks things up first. This approach is called retrieval-augmented generation, or RAG:",
        ],
        list: [
          "Your approved content (service pages, prices, policies, FAQs and PDFs) is split into short passages and indexed for search.",
          "When a visitor asks something, the system finds the passages most relevant to the question.",
          "Those passages and the question are sent to the language model with instructions to answer only from that material.",
          "If nothing relevant is found, the bot says it doesn't know and offers WhatsApp, a call or email instead of inventing an answer.",
        ],
        after: [
          "RAG doesn't make mistakes impossible, but it ties answers to your own content, makes them easier to check and keeps them on-brand. When your prices or policies change, you update the source content rather than retraining anything.",
        ],
      },
      {
        heading: "Realistic business use cases",
        paragraphs: ["A chatbot earns its place when it does one clear job well. Common examples:"],
        list: [
          "A clinic website that answers timing and fee questions and books appointments",
          "A real-estate site that asks for budget and location, then shares matching listings or passes the lead to an agent on WhatsApp",
          "A service business that explains packages and sends a qualified enquiry with the visitor's requirements",
          "A SaaS product that answers setup questions from its help documentation",
          "An online store that answers delivery and return-policy questions (order tracking needs an integration with your store system)",
        ],
      },
      {
        heading: "Benefits — and the limits",
        paragraphs: [
          "The benefits are real: answers outside business hours, consistent replies to repeat questions, multilingual support and leads captured before the visitor leaves. The limits are just as real: answers are only as good as your content, the bot can still be wrong, every conversation has a small usage cost, and you take on responsibility for the personal data it collects.",
        ],
      },
      {
        heading: "Free chatbot tools, SaaS builders or a custom chatbot?",
        paragraphs: [
          "A free chatbot for your website (the free plans of Tidio, Crisp or similar widgets) is a good way to test demand. The limits show up fast: branding you can't remove, a cap on conversations, generic answers and little control over where leads go.",
          "AI chatbot builders for business (ChatBot.com, Zoho SalesIQ's Zobot, Tidio and similar) let you launch quickly on a monthly subscription. They suit standard use cases and teams that want a no-code dashboard. Their plans and prices change often, so compare current pricing pages against the number of conversations you expect.",
          "A custom chatbot costs more upfront but answers from your own content, matches your brand, has no per-seat fees and connects to the systems you already use, from WhatsApp to a custom CRM. If a builder does what you need, use it; if you keep hitting its limits, a custom build pays off.",
        ],
      },
      {
        heading: "How much does an AI chatbot cost?",
        paragraphs: ["Budget for three separate costs:"],
        list: [
          "One-time setup: planning the questions it should handle, preparing content, building or configuring the bot, integrations and testing",
          "Monthly AI model usage: billed by the AI provider per amount of text processed, so it grows with the number of conversations",
          "Hosting, maintenance and content upkeep — or a monthly subscription if you use a chatbot builder",
        ],
        after: [
          `For reference, my own [AI feature builds](/services/ai-app-development) start at ${formatInr(startingPrices.aiFeature)} for scoping and development. Model usage is billed separately by the provider, and I set spending limits so it stays predictable. Other developers and platforms price differently, so treat this as one data point rather than a market average.`,
        ],
      },
      {
        heading: "Worked example: estimating monthly AI usage cost",
        paragraphs: [
          "AI providers charge per token, which is roughly three-quarters of an English word. Here is an illustrative calculation. The prices are hypothetical, chosen to show the method, so check your provider's current pricing page before budgeting:",
        ],
        list: [
          "Traffic assumption: 1,000 chatbot conversations a month, averaging 4 visitor messages each, gives 4,000 model calls",
          "Size assumption: each call sends about 2,000 input tokens (instructions, retrieved passages and recent messages) and receives about 250 output tokens",
          "Monthly volume: 4,000 × 2,000 = 8 million input tokens, and 4,000 × 250 = 1 million output tokens",
          "Hypothetical price for a small, low-cost model: US$0.50 per million input tokens and US$2.00 per million output tokens",
          "Monthly usage cost: (8 × $0.50) + (1 × $2.00) = $6, or about ₹510 at an assumed ₹85 per US dollar",
        ],
        after: [
          "A larger model priced at ten times those rates would cost about $60 (≈ ₹5,100) for the same traffic. In most small-business projects, model usage is the smallest line item; setup, content upkeep and integrations cost more. Whatever you choose, set a monthly spending cap with the provider.",
        ],
      },
      {
        heading: "WhatsApp, CRM and human handover",
        paragraphs: [
          "For many Indian businesses, the most useful thing a chatbot can do is start a WhatsApp conversation with the details already collected. Leads can also go to email, a Google Sheet or a CRM. The simplest route is a click-to-chat link with a pre-filled message; deeper automation uses the WhatsApp Business Platform.",
          "Decide in advance when the bot should hand over to a person: when it can't find an answer, when a visitor asks about custom pricing or a complaint, and whenever someone asks for a human.",
        ],
      },
      {
        heading: "Data privacy considerations",
        paragraphs: ["A chatbot collects personal data, so treat it like any other form on your site:"],
        list: [
          "Tell visitors they are chatting with an AI assistant and link to your privacy policy",
          "Collect only what you need, such as name, phone number and requirement",
          "Check whether your AI provider uses API data for training and how long it keeps it",
          "Don't feed confidential documents or other customers' data into the bot's knowledge base",
          "If you serve customers in India, review your obligations under the Digital Personal Data Protection Act, 2023 with a qualified advisor",
        ],
      },
      {
        heading: "When a chatbot isn't worth building",
        paragraphs: [
          "If your site gets very little traffic or your questions are simple enough for a clear FAQ page, a chatbot may add cost without much benefit. Start with good service pages and a WhatsApp button, then add AI once enquiry volume justifies it. A [landing page that converts](/blog/landing-page-that-converts) often does more for leads than a chatbot.",
        ],
      },
      {
        heading: "How to choose the best AI chatbot for your business website",
        paragraphs: [],
        list: [
          "It answers from your own content, not from general internet knowledge",
          "It hands over to a human (WhatsApp, call or email) when it isn't sure",
          "It captures name, phone and requirement before the visitor leaves",
          "It loads without slowing the page down or hurting Core Web Vitals",
          "You can see every conversation and improve the answers over time",
        ],
      },
      {
        heading: "AI chatbot, AI assistant or AI agent: which does your website need?",
        paragraphs: [
          "An AI support chatbot answers questions and hands tricky ones to your team. An AI assistant goes a step further: it remembers the conversation, collects details and books calls. AI agents can also take actions, such as checking stock, creating a CRM entry or sending a quote. For anything that affects customers or money, keep a human approval step.",
          "Most small businesses should start with a support chatbot, then add assistant or agent features once they see which questions come up most.",
        ],
      },
      {
        heading: "Implementation checklist",
        paragraphs: [],
        list: [
          "List the 20 questions visitors ask most often, using emails, calls and WhatsApp chats",
          "Make sure your website answers each of them accurately; the bot can't be better than its sources",
          "Choose a free tool, a builder or a custom build based on volume and integrations",
          "Define handover rules and where leads should go",
          "Set a monthly spending cap and a limit on messages per visitor",
          "Load the chat widget after the main content so it doesn't slow the page ([how Core Web Vitals work](/blog/core-web-vitals-guide))",
          "Test with real and awkward questions, including ones it should refuse",
          "Review conversation logs weekly for the first month and fix the gaps in your content",
        ],
      },
      {
        heading: "Getting help",
        paragraphs: [
          "If you'd like a chatbot that answers from your own content and sends leads to WhatsApp, see my [AI chatbot and LLM development service](/services/ai-app-development). If the website itself needs work first, start with [business website development](/services/website-development), or [send me your questions](/contact) for a quote.",
        ],
      },
    ],
    faqs: [
      { q: "How much does an AI chatbot cost for a small business?", a: `There are three parts: a one-time setup cost, monthly AI usage that grows with the number of conversations, and hosting or subscription fees. For moderate traffic, model usage can be a few dollars a month on a low-cost model; setup and content upkeep usually cost more. My custom AI feature builds start at ${formatInr(startingPrices.aiFeature)}.` },
      { q: "Can I add a free AI chatbot to my website?", a: "Yes. Free plans from chat-widget providers are a good way to test demand. Expect conversation caps, provider branding and limited control over answers and lead routing." },
      { q: "Will a chatbot slow down my website?", a: "It can if the widget loads early with heavy scripts. Load it after the main content, or only when a visitor opens the chat, and check your Core Web Vitals after adding it." },
      { q: "Can an AI chatbot reply in Hindi or Hinglish?", a: "Yes. Modern language models handle Hindi and Hinglish well. Test answers with real questions in each language before launch." },
      { q: "Will a chatbot replace my support team?", a: "No. A good chatbot handles repeat questions and collects details, then hands conversations that need judgement to a person." },
    ],
    relatedServices: ["ai-app-development", "website-development"],
    relatedPosts: ["core-web-vitals-guide", "landing-page-that-converts", "website-development-cost-india"],
  },
  {
    slug: "schema-markup-guide-small-business",
    title: "Schema markup for small businesses: a practical guide",
    metaTitle: "Schema Markup Guide for Small Businesses (JSON-LD Examples)",
    description:
      "What schema markup is, which types matter for small business websites (LocalBusiness, Service, FAQ, Review), and how structured data helps search visibility.",
    published: d,
    updated: d,
    tags: ["Schema", "Technical SEO", "Local SEO"],
    intro:
      "Schema markup is extra code that tells search engines exactly what your page is about: your business name, address, services, opening hours and FAQs. It doesn't change how the page looks, but it helps Google and AI assistants understand and present your business.",
    sections: [
      {
        heading: "The schema types most businesses need",
        paragraphs: [],
        list: [
          "Organization or LocalBusiness: name, logo, address, phone, opening hours",
          "Service: each service you offer, with the area you serve",
          "FAQPage: questions and answers on your service pages",
          "BreadcrumbList: helps Google show your site structure",
          "Article: for blog posts, with author and dates",
        ],
      },
      {
        heading: "Why it matters now",
        paragraphs: [
          "Structured data can make your listings eligible for rich results and helps AI search tools like Google's AI Overviews, ChatGPT and Perplexity understand who you are. Consistent business details across your site and Google Business Profile build trust.",
        ],
      },
      {
        heading: "How to add it",
        paragraphs: [
          "The recommended format is JSON-LD, a small script block in the page. On WordPress, SEO plugins can generate basic schema; on custom sites like Next.js, it's added directly in the code so it can be generated from your real content.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [],
        list: [
          "Marking up reviews or ratings that aren't visible on the page",
          "Different phone numbers or addresses in schema and on the page",
          "Copy-pasted schema from another site that still has their details",
        ],
      },
      {
        heading: "Test before you publish",
        paragraphs: ["Use Google's Rich Results Test and the Schema.org validator to check for errors before going live."],
      },
    ],
    relatedServices: ["seo-services"],
  },
  {
    slug: "website-maintenance-checklist",
    title: "Website maintenance checklist: what to check every month",
    metaTitle: "Website Maintenance Checklist (Monthly & Yearly) | Harshit Shukla",
    description:
      "A simple monthly and yearly website maintenance checklist covering backups, security updates, speed, SEO, broken links and forms, so your site keeps working.",
    published: d,
    updated: "2026-12-13",
    tags: ["Maintenance", "Security", "Business websites"],
    intro:
      "A website isn't a one-time project. Without basic maintenance, forms quietly stop working, plugins become security risks and rankings slip. Here's the checklist I use for client sites.",
    sections: [
      {
        heading: "Every month",
        paragraphs: [],
        list: [
          "Test every contact form, WhatsApp link and phone link",
          "Check Google Search Console for errors and coverage issues",
          "Apply security updates to CMS, plugins and dependencies",
          "Confirm backups are running and can actually be restored",
          "Look for broken links and 404 errors",
        ],
      },
      {
        heading: "Every quarter",
        paragraphs: [],
        list: [
          "Run PageSpeed Insights on your key pages",
          "Update prices, services, team and opening hours",
          "Review analytics: which pages bring enquiries, which don't",
          "Refresh or expand your best-performing blog posts",
        ],
      },
      {
        heading: "Every year",
        paragraphs: [],
        list: [
          "Renew your domain and SSL (or enable auto-renew)",
          "Review hosting costs and performance",
          "Check accessibility and mobile layout on new devices",
          "Decide whether the design still represents your business",
        ],
      },
      {
        heading: "Why maintenance matters for SEO",
        paragraphs: [
          "Broken pages, slow loading and accidental `noindex` tags can quietly remove pages from Google. A monthly look at Search Console's Pages report catches most of these early; my guide to [why a website isn't showing on Google](/blog/why-website-not-showing-on-google) lists the usual causes, and the [Core Web Vitals guide](/blog/core-web-vitals-guide) covers speed checks.",
          "After a redesign, migration or framework upgrade, a monthly check isn't enough; work through a [full technical audit walkthrough](/blog/technical-seo-audit-checklist) instead.",
        ],
      },
      {
        heading: "WordPress vs static sites",
        paragraphs: [
          "WordPress sites need frequent core, theme and plugin updates because each plugin is a possible security hole. Static sites, such as many Next.js business websites, have no public admin panel or database to attack, so maintenance is mostly dependency updates, content changes and checking forms and integrations. Either way, someone needs to own the checklist.",
        ],
      },
      {
        heading: "DIY or monthly support?",
        paragraphs: [
          "If you're comfortable with the checklist, you can handle most of it yourself. If not, a small monthly support plan is usually cheaper than fixing a hacked or broken site later. I offer ongoing support covering updates, backups, monitoring and fixes through my [deployment & DevOps service](/services/deployment-devops), and the [website cost guide](/blog/website-development-cost-india) explains how maintenance fits into your yearly budget.",
        ],
      },
    ],
    relatedServices: ["deployment-devops", "website-development"],
  },
  {
    slug: "saas-mvp-development-cost",
    title: "How much does it cost to build a SaaS MVP?",
    metaTitle: "SaaS MVP Development Cost in 2026 (India & Remote) | Harshit Shukla",
    description:
      "What determines the cost of building a SaaS MVP: features, user roles, payments, integrations and AI. Typical budget ranges and how to keep the first version lean.",
    published: d,
    updated: "2026-12-13",
    tags: ["SaaS", "MVP", "Startup"],
    intro:
      "Founders often ask what an MVP costs before they've decided what the MVP is. The cost depends far more on scope than on technology, so the best way to control the budget is to control the feature list.",
    sections: [
      {
        heading: "What every SaaS MVP needs",
        paragraphs: [],
        list: [
          "Sign-up, login and password reset",
          "The one core workflow that solves your customer's problem",
          "A simple dashboard",
          "Payments or subscriptions (often Stripe or Razorpay)",
          "Basic admin tools so you can support users",
        ],
      },
      {
        heading: "What drives cost up",
        paragraphs: [],
        list: [
          "Multiple user roles and permissions",
          "Third-party integrations (CRMs, calendars, accounting tools)",
          "AI features such as document processing or chat",
          "Real-time features: chat, notifications, live updates",
          "Mobile apps in addition to the web app",
        ],
      },
      {
        heading: "Typical budget ranges",
        paragraphs: [
          `My web apps and MVPs start at ${formatInr(startingPrices.webApp)}, and multi-tenant SaaS products start at ${formatInr(startingPrices.saas)}. More user roles, integrations, or AI features can increase the cost. I quote international projects in USD, GBP or AED and provide a fixed quote after a short call. See my [SaaS & MVP development service](/services/saas-development).`,
        ],
      },
      {
        heading: "How to keep the MVP lean",
        paragraphs: [
          "Write down the single outcome a user should achieve in their first session. Anything that doesn't support that outcome can wait for version two. Launching sooner means learning sooner. My step-by-step guide on [how to build a SaaS MVP](/blog/how-to-build-saas-mvp) shows how to scope it.",
        ],
      },
    ],
    relatedServices: ["saas-development", "full-stack-development"],
  },
  {
    slug: "hire-remote-developer-from-india",
    title: "How to hire a remote developer from India: a practical guide",
    metaTitle: "How to Hire a Remote Developer from India: A Practical Guide",
    description:
      "How to hire a remote developer from India: evaluating skills and portfolios, freelancer vs agency, contracts, IP ownership, payments, time zones and handover.",
    published: d,
    updated: "2026-12-13",
    tags: ["Remote work", "Hiring", "International"],
    intro:
      "Hiring a developer in India can give you senior-level skills at a sensible cost, but only if the working arrangement is set up well. Short answer: define the scope first, verify real work rather than trusting a CV, start with a small paid milestone, keep the code, domain and hosting in your own accounts, and agree a written contract that assigns intellectual property to you. Here's how to do each step, whether you're in India or hiring from the US, UK, UAE or Europe.",
    sections: [
      {
        heading: "Start with the scope, not the hire",
        paragraphs: [
          "Write down what you need built, who will use it, what “done” looks like and your launch date. A one-page brief lets you compare developers on the same work, and it shows quickly whether you need one developer or a team.",
        ],
      },
      {
        heading: "Freelancer, agency or marketplace?",
        paragraphs: [
          "A freelancer gives you direct access to the person writing the code and usually costs less. An agency gives you a team, formal processes and cover for holidays. Marketplaces make it easy to find people, but you still have to vet them yourself. My [freelancer vs agency comparison](/blog/freelance-developer-vs-agency) covers when each makes sense.",
        ],
      },
      {
        heading: "How to evaluate a developer",
        paragraphs: ["Credentials matter less than evidence. Before you hire:"],
        list: [
          "Open their live projects and ask exactly which parts they built",
          "Read case studies for the problem, their role and the technical decisions, not just screenshots",
          "Look at public code on GitHub, if there is any, for structure and commit history",
          "Ask them to explain a past technical problem and how they solved it",
          "Check how clearly they write, since most remote communication is written",
        ],
      },
      {
        heading: "Technical screening that respects everyone's time",
        paragraphs: [
          "Avoid large unpaid test projects; strong candidates often decline them. Better options are a short technical conversation about your project, a review of a piece of your existing code, or a small paid first milestone with a clear deliverable. A paid trial tells you more about communication and reliability than any interview.",
        ],
      },
      {
        heading: "Project-based, hourly or monthly?",
        paragraphs: [],
        list: [
          "Fixed price per milestone: best for well-defined builds such as a website or MVP; you know the cost upfront",
          "Hourly: flexible for unclear or exploratory work, but needs tracking and trust",
          "Monthly retainer: suits ongoing features, maintenance and SEO, with a set number of days or hours each month",
        ],
      },
      {
        heading: "Communication and time zones",
        paragraphs: [
          "India Standard Time (IST) overlaps with UK mornings, almost the whole UAE working day, and US early mornings or evenings. A few hours of overlap is enough for calls, and work continues while you sleep. Within India, of course, you share the full working day.",
        ],
        list: [
          "A weekly demo call with a short written update",
          "One shared channel (Slack, WhatsApp or email) for quick questions",
          "A shared board or document listing tasks and status",
          "Preview links so you can review work in progress",
        ],
      },
      {
        heading: "Contracts, IP ownership and milestone payments",
        paragraphs: [
          "Agree a written scope, timeline and milestone schedule before work starts, and pay in stages linked to delivered work. A typical structure is an advance to start, then payments as agreed milestones are delivered and approved. The contract should state that intellectual property in the code transfers to you on payment, and an NDA can cover your idea before you share details.",
          "International clients usually pay Indian freelancers by international bank transfer, Wise or PayPal; clients in India commonly use UPI or bank transfer. Agree the currency and any invoicing requirements up front.",
        ],
      },
      {
        heading: "Security and access",
        paragraphs: [],
        list: [
          "Register the domain, hosting, code repository and analytics in your own accounts, then invite the developer",
          "Give the minimum access needed and use separate accounts rather than sharing passwords",
          "Keep secrets in environment variables or a password manager, never in chat messages",
          "Remove access when the engagement ends",
        ],
      },
      {
        heading: "Code handover and maintenance",
        paragraphs: [
          "Ask for the handover to be part of the scope: the code in your repository, setup instructions, a list of environment variables and third-party services, deployment and rollback notes, and a walkthrough call. Then decide who maintains the site. A simple [website maintenance checklist](/blog/website-maintenance-checklist) shows what ongoing care involves.",
        ],
      },
      {
        heading: "Common hiring mistakes",
        paragraphs: [],
        list: [
          "Choosing on the lowest quote without checking past work",
          "Paying 100% upfront, or paying for time with no defined deliverable",
          "Letting the developer register the domain or hosting in their name",
          "Starting without a written scope, then arguing about what was included",
          "No handover plan, so nobody else can maintain the code",
        ],
        after: [
          "My list of [questions to ask before hiring a web developer](/blog/questions-to-ask-before-hiring-web-developer) helps you catch most of these early.",
        ],
      },
      {
        heading: "Hiring me",
        paragraphs: [
          "I'm a freelance full-stack developer based in India. See how I work with [clients in India](/hire/freelance-web-developer-india) and [clients in the USA](/hire/remote-developer-for-usa), browse my [case studies](/work), or check the [starting prices](/pricing). US businesses comparing options may also find the [US vs offshore cost comparison](/blog/cost-to-hire-web-developer-usa-vs-offshore) useful.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to hire a remote developer from India?", a: "Yes, when the arrangement is set up properly: verify live work, start with a small paid milestone, pay in stages, sign a contract with IP assignment and keep the domain, hosting and code in your own accounts." },
      { q: "How much does it cost to hire a developer from India?", a: "Rates vary widely with experience and scope, so compare fixed quotes for the same written brief rather than hourly rates alone. My starting prices are listed on the pricing page." },
      { q: "Which time zones overlap with India?", a: "IST overlaps with UK mornings and early afternoons, almost all of the UAE working day, and US early mornings or evenings. A short daily or weekly overlap window is usually enough." },
      { q: "Who owns the code when I hire a freelancer?", a: "Agree this in writing. A good contract transfers intellectual property to you on payment, and the code should live in a repository you own." },
    ],
    relatedServices: ["full-stack-development", "saas-development"],
    relatedPosts: ["freelance-developer-vs-agency", "questions-to-ask-before-hiring-web-developer", "cost-to-hire-web-developer-usa-vs-offshore"],
  },
  {
    slug: "landing-page-that-converts",
    title: "How to build a landing page that converts visitors into enquiries",
    metaTitle: "How to Build a High-Converting Landing Page (Checklist)",
    description:
      "The essential elements of a landing page that converts: clear headline, proof, a single call to action, speed and mobile design, with a practical checklist.",
    published: d,
    updated: d,
    tags: ["Conversion", "Landing pages", "Marketing"],
    intro:
      "Traffic is only useful if visitors take action. A good landing page makes it obvious what you offer, why someone should trust you, and what to do next. Here's the structure I use.",
    sections: [
      {
        heading: "Above the fold",
        paragraphs: [],
        list: [
          "A headline that states the result the customer wants, not your company name",
          "One sentence explaining what you do and for whom",
          "One primary action: call, WhatsApp or a short form",
        ],
      },
      {
        heading: "Build trust",
        paragraphs: [],
        list: [
          "Real testimonials with names and photos where possible",
          "Examples of past work or results",
          "Clear pricing or a starting price",
          "Answers to the objections people actually have (FAQ)",
        ],
      },
      {
        heading: "Remove friction",
        paragraphs: [
          "Ask for as little information as possible. A name and phone number converts better than a ten-field form. On mobile, a tap-to-call or WhatsApp button often outperforms forms entirely.",
        ],
      },
      {
        heading: "Speed and mobile",
        paragraphs: [
          "Most visitors arrive on a phone. A page that takes more than a few seconds to load loses a large share of them before they see anything. Keep images optimised and scripts minimal.",
        ],
      },
      {
        heading: "Measure and improve",
        paragraphs: [
          "Track calls, form submissions and WhatsApp clicks as conversions in Google Analytics. Change one thing at a time, such as the headline or button text, and compare results.",
        ],
      },
    ],
    relatedServices: ["website-development", "seo-services"],
  },
  {
    slug: "wordpress-to-nextjs-migration-seo",
    title: "WordPress to Next.js migration: a practical SEO checklist",
    metaTitle: "WordPress to Next.js Migration: Complete SEO Checklist",
    description:
      "A step-by-step WordPress to Next.js migration checklist: URL inventory, redirect mapping, metadata, sitemaps, structured data, launch checks and rollback planning.",
    published: d,
    updated: "2026-12-13",
    tags: ["WordPress", "Next.js", "Migration", "SEO"],
    intro:
      "A WordPress to Next.js migration is more than rebuilding the design. Search traffic depends on preserving the content, URLs and signals that already work. Short answer: inventory every URL before you write code, keep valuable URLs unchanged, permanently redirect the ones that must change, carry over metadata and structured data, and monitor Search Console closely after launch. Here is the process in detail.",
    sections: [
      {
        heading: "When to migrate — and when not to",
        paragraphs: [
          "Move when you need a custom application, tighter control over rendering and performance, or a different publishing workflow. A well-maintained WordPress site can also be fast and search-friendly, so compare the cost of rebuilding and of ongoing editing before committing. My [Next.js vs WordPress comparison](/blog/nextjs-vs-wordpress-business-website) covers the trade-offs.",
        ],
        list: [
          "Good reasons: the site is turning into an app, plugins are slowing it down or creating security work, or you need precise control over rendering and Core Web Vitals",
          "Weak reasons: “Next.js ranks better” on its own (rankings depend on content and relevance), or a redesign that could be done within WordPress",
          "Wait if: many non-technical editors publish daily and you have no budget for a headless CMS setup",
        ],
      },
      {
        heading: "Run a pre-migration SEO audit",
        paragraphs: ["Capture a baseline before anything changes, so you can compare after launch:"],
        list: [
          "Crawl the live site with an SEO crawler and export every URL, status code, title, meta description, H1, canonical and indexability setting",
          "Export the Performance report from Google Search Console by page and by query, covering at least the last three months",
          "List pages with external backlinks, from Search Console's Links report or a backlink tool",
          "Record Core Web Vitals and the Pages (indexing) report, so you know which problems already existed",
          "Note structured data types produced by your SEO plugin (for example Yoast or Rank Math)",
        ],
        after: [
          "Run the same checks on the staging build before launch. My [developer's guide to auditing crawling, indexing and rendering](/blog/technical-seo-audit-checklist) lists them in priority order, with Next.js examples.",
        ],
      },
      {
        heading: "Build a URL inventory and redirect map",
        paragraphs: [
          "Every old URL gets a row with its new URL and an action. Keep valuable slugs unchanged where possible; a URL that doesn't change needs no redirect at all. A simple spreadsheet works:",
        ],
        code: {
          language: "csv",
          content: [
            "old_url,new_url,action,notes",
            "/about-us/,/about,301,slug shortened",
            "/services/web-design/,/services/website-development,301,service renamed",
            "/2023/05/seo-tips/,/blog/seo-tips,301,dates removed from post URLs",
            "/seo-tips/amp/,/blog/seo-tips,301,AMP retired",
            "/category/news/,/blog,301,category merged into blog index",
            "/sample-page/,,404,thin page retired deliberately",
          ].join("\n"),
        },
        after: [
          "Include PDFs, image URLs that get search traffic, category and tag archives, pagination and feeds. Redirect each old URL to its closest relevant replacement; sending everything to the homepage is treated like a 404 by Google.",
        ],
      },
      {
        heading: "Decide on trailing slashes early",
        paragraphs: [
          "WordPress URLs usually end with a slash (`/about-us/`), while Next.js defaults to no trailing slash and redirects `/about/` to `/about`. Either keep WordPress-style URLs by setting `trailingSlash: true` in `next.config.ts`, or accept the change and make sure the redirect is a single permanent hop. Use the same format in canonicals, the sitemap and internal links.",
        ],
      },
      {
        heading: "Implement permanent redirects",
        paragraphs: [
          "When Next.js runs on a server or on Vercel, redirects live in `next.config.ts`. `permanent: true` sends a 308 status, which Google treats the same way as a 301:",
        ],
        code: {
          language: "ts",
          content: [
            "// next.config.ts",
            "import type { NextConfig } from \"next\";",
            "",
            "const nextConfig: NextConfig = {",
            "  async redirects() {",
            "    return [",
            "      { source: \"/about-us\", destination: \"/about\", permanent: true },",
            "      { source: \"/:year(\\\\d{4})/:month(\\\\d{2})/:slug\", destination: \"/blog/:slug\", permanent: true },",
            "      { source: \"/category/:name\", destination: \"/blog\", permanent: true },",
            "    ];",
            "  },",
            "};",
            "",
            "export default nextConfig;",
          ].join("\n"),
        },
        after: [
          "If you use static export (`output: \"export\"`), Next.js redirects don't apply; configure them on the host instead, for example in `vercel.json`, a Netlify `_redirects` file or an Nginx config. Test every row of the redirect map: each old URL should reach a 200 page in one hop, with no chains or loops.",
        ],
      },
      {
        heading: "Recreate metadata in Next.js",
        paragraphs: [
          "Carry over titles and meta descriptions that already perform, and give every indexable page a self-referencing canonical. With the App Router, `generateMetadata` builds them from the same content as the page:",
        ],
        code: {
          language: "tsx",
          content: [
            "// app/blog/[slug]/page.tsx",
            "import type { Metadata } from \"next\";",
            "import { getPost } from \"@/lib/posts\";",
            "",
            "type Props = { params: Promise<{ slug: string }> };",
            "",
            "export async function generateMetadata({ params }: Props): Promise<Metadata> {",
            "  const { slug } = await params;",
            "  const post = await getPost(slug);",
            "  return {",
            "    title: post.seoTitle,",
            "    description: post.metaDescription,",
            "    alternates: { canonical: `/blog/${slug}` },",
            "    openGraph: { title: post.seoTitle, url: `/blog/${slug}`, type: \"article\" },",
            "  };",
            "}",
          ].join("\n"),
        },
        after: [
          "Relative canonical and Open Graph URLs resolve against `metadataBase`, which you set once in the root layout (for example `metadataBase: new URL(\"https://example.com\")`).",
        ],
      },
      {
        heading: "Migrate content and images",
        paragraphs: [],
        list: [
          "Convert WordPress HTML and shortcodes into clean components, keeping the headings and body copy that rank",
          "Update internal links to point straight at the new URLs instead of relying on redirects",
          "Keep image alt text and file names; images under `/wp-content/uploads/` that get search traffic need redirects or must stay at the same path",
          "Serve images with explicit dimensions and modern formats, for example through `next/image`",
          "Move authors, publish dates and updated dates, which matter for articles",
        ],
      },
      {
        heading: "Canonicals, sitemap and robots",
        paragraphs: [
          "Generate the XML sitemap from your content so it only lists canonical, indexable URLs that return 200. In the App Router, `app/sitemap.ts` does this. Keep the staging site behind authentication or `noindex`, and make sure neither setting reaches production. Use real modification dates in the sitemap rather than the build date.",
        ],
      },
      {
        heading: "Migrate structured data",
        paragraphs: [
          "SEO plugins often output Organization, Article, BreadcrumbList and FAQ schema automatically. Rebuild the types you actually need as JSON-LD generated from page content, and make sure every value matches what visitors can see. Test with Google's Rich Results Test and the Schema.org validator. The [schema markup guide](/blog/schema-markup-guide-small-business) lists the types most sites need.",
        ],
      },
      {
        heading: "Headless CMS options",
        paragraphs: ["Your editors still need a way to publish. Common choices:"],
        list: [
          "Keep WordPress as a headless CMS and fetch content through its REST API or WPGraphQL",
          "Move to a hosted headless CMS such as Sanity or Contentful, or a self-hosted one such as Strapi or Payload",
          "Use Markdown or MDX files in Git when developers or a small team publish infrequently",
        ],
      },
      {
        heading: "Test performance before launch",
        paragraphs: [
          "Run Lighthouse on the staging build for key templates on mobile, and compare with the old site's baseline. Lab tests are only a diagnosis; real-user field data appears in PageSpeed Insights and Search Console weeks after launch, once there is enough traffic. My [Core Web Vitals guide](/blog/core-web-vitals-guide) explains the difference.",
        ],
      },
      {
        heading: "Pre-launch checklist",
        paragraphs: [],
        list: [
          "Every row of the redirect map tested: one hop, correct destination, permanent status",
          "Titles, descriptions, H1s and canonicals checked on every template",
          "No `noindex` or staging robots rules on production",
          "XML sitemap lists only final, indexable URLs; robots.txt references it",
          "Structured data validates and matches visible content",
          "Forms, phone links, WhatsApp links and analytics events tested",
          "Custom 404 page returns a real 404 status",
          "DNS TTL lowered a day before switching, so a rollback propagates quickly",
        ],
      },
      {
        heading: "Post-launch monitoring",
        paragraphs: [
          "In the first 48 hours, crawl the full list of old URLs again and fix any that return errors. Submit the new sitemap in Search Console and inspect the most important pages. Over the following weeks, compare impressions, clicks and indexed pages against your baseline using equal date ranges, and watch the Pages report for new 404s and “crawled — not indexed” URLs. Some ranking movement is normal during a migration; no migration can guarantee unchanged rankings.",
        ],
      },
      {
        heading: "Plan a rollback",
        paragraphs: [
          "Keep the old WordPress site and database intact until the new site is stable. Agree in advance what would trigger a rollback, such as a broken checkout, widespread 404s or a severe traffic drop that redirects can't explain, and who makes the decision. With a low DNS TTL, switching back takes minutes instead of hours.",
        ],
      },
      {
        heading: "Common migration mistakes",
        paragraphs: [],
        list: [
          "Changing URLs that didn't need to change",
          "Redirecting everything to the homepage",
          "Launching with the staging `noindex` still in place",
          "Dropping category pages or PDFs that brought traffic",
          "Rendering main content only in client-side JavaScript",
          "Leaving internal links pointing at old URLs, creating redirect chains",
          "Changing design, URLs and content all at once, so problems are hard to diagnose",
        ],
      },
      {
        heading: "What affects the cost?",
        paragraphs: [
          "The main cost drivers are the number of unique templates, the amount of content to migrate, custom WordPress features, integrations, CMS requirements and redirect complexity. A short audit and URL inventory are needed before a reliable fixed quote. If you'd like help, see my [Next.js development](/services/nextjs-development) and [technical SEO](/services/seo-services) services.",
        ],
      },
    ],
    faqs: [
      { q: "Will I lose Google rankings when I move from WordPress to Next.js?", a: "Some movement is normal while Google processes the change, but planned migrations usually recover. Keeping URLs, content and metadata the same and redirecting changed URLs one-to-one reduces the risk. Nobody can guarantee unchanged rankings." },
      { q: "How long does Google take to process a site migration?", a: "Important pages are often recrawled within days, but a full site can take weeks or longer depending on its size. Keep redirects in place permanently and monitor Search Console." },
      { q: "Can I keep WordPress for editing and use Next.js for the frontend?", a: "Yes. WordPress can run as a headless CMS, with Next.js fetching content through the REST API or WPGraphQL." },
      { q: "Do I need to redirect every old URL?", a: "Redirect every URL that has traffic, backlinks or a relevant replacement. Thin pages with no value can return 404 or 410 deliberately." },
    ],
    relatedServices: ["nextjs-development", "seo-services"],
    relatedPosts: ["nextjs-vs-wordpress-business-website", "core-web-vitals-guide", "why-website-not-showing-on-google"],
  },
  {
    slug: "google-business-profile-optimization",
    title: "How to optimise your Google Business Profile to get more calls",
    metaTitle: "Google Business Profile Optimisation Guide (More Calls & Visits)",
    description:
      "Step-by-step tips to optimise your Google Business Profile: categories, services, photos, reviews, posts and consistency with your website for better local rankings.",
    published: d,
    updated: d,
    tags: ["Local SEO", "Google Business Profile"],
    intro:
      "For local businesses, the Google Business Profile often brings more calls than the website itself. It's free, and a well-maintained profile can make you stand out in the map results.",
    sections: [
      {
        heading: "Get the basics exactly right",
        paragraphs: [],
        list: [
          "Choose the most specific primary category, then relevant secondary ones",
          "Use your real business name, with no added keywords",
          "Keep name, address and phone identical to your website",
          "Add accurate opening hours, including holidays",
        ],
      },
      {
        heading: "Fill every section",
        paragraphs: [
          "Add your services with short descriptions, upload real photos of your work, team and premises, and write a clear business description. Complete profiles tend to perform better.",
        ],
      },
      {
        heading: "Reviews matter",
        paragraphs: [
          "Ask happy customers for reviews with a direct link, and reply to every review, positive or negative, politely and specifically. Never buy or fake reviews; it can get your profile suspended.",
        ],
      },
      {
        heading: "Connect it to your website",
        paragraphs: [
          "Link to a relevant page on your site, not just the homepage, and make sure that page has matching LocalBusiness schema and your service area. The profile and website reinforce each other.",
        ],
      },
    ],
    relatedServices: ["seo-services", "website-development"],
  },
];
