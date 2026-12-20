export type CaseStudy = {
  slug: string;
  name: string;
  /** Short lowercase-friendly name used in link text, e.g. "View the … case study". */
  shortName: string;
  category: string;
  status: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  previewImage?: string;
  challenge: string[];
  solution: string[];
  features: string[];
  highlights: { value: string; label: string }[];
  role: string;
  tech: string[];
  services: string[];
  links: { label: string; href: string }[];
  /** Blog post slugs shown under "Related guides". */
  relatedPosts?: string[];
  /** Last meaningful content change (YYYY-MM-DD), used for the sitemap. */
  updated?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "reelsave-instagram-reels-downloader",
    updated: "2026-12-04",
    shortName: "ReelSave",
    name: "ReelSave – Instagram Reels Downloader",
    previewImage: "/projects/reelsave-hero.webp",
    category: "SaaS web app",
    status: "Live in 11 languages",
    metaTitle: "ReelSave Instagram Reels Downloader Case Study | Harshit Shukla",
    metaDescription: "How I built ReelSave, a multilingual Next.js Instagram Reels downloader with a server-side media API, rate limiting and localized search pages.",
    summary: "A free browser tool for downloading public Instagram Reels as MP4 with audio, without an app or account.",
    challenge: ["Make a simple mobile download flow work across devices and languages.", "Keep media requests reliable while controlling abuse and server load."],
    solution: ["Built a Next.js interface and server-side media API with rate limiting.", "Localized the interface and guides for 11 languages with language-specific pages and hreflang."],
    features: ["Public Reel MP4 downloads with audio", "Localized interface and guides", "Mobile and desktop support", "Rate-limited server-side API"],
    highlights: [{ value: "11", label: "Supported languages" }, { value: "50+", label: "Localized landing pages" }],
    role: "Designed and built the downloader, API, multilingual content architecture and deployment.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    services: ["nextjs-development", "full-stack-development", "seo-services"],
    links: [{ label: "Live website", href: "https://reelsave.vrumo.in" }],
  },
  {
    slug: "apartment-booking-system",
    updated: "2026-12-13",
    shortName: "apartment booking system",
    name: "Apartment Booking & Reservation Management System",
    category: "SaaS platform",
    status: "Production application",
    metaTitle: "Case Study: Multi-Tenant Apartment Booking SaaS | Harshit Shukla",
    metaDescription:
      "How I built a multi-tenant apartment booking, reservation and billing SaaS with Next.js, Node.js, PostgreSQL, JWT/RBAC, UPI payments and AWS EC2/RDS.",
    summary:
      "A multi-tenant SaaS system for managing properties, clients, reservations, invoices and room availability across Host, Admin and Client roles.",
    challenge: [
      "Property operations were spread across separate tools, making reservations, invoices and availability hard to keep in sync.",
      "Concurrent booking requests risked double-booking the same room.",
      "Three different user roles needed strictly separated access to data.",
    ],
    solution: [
      "Architected a multi-tenant backend with secure JWT-based role access for Host, Admin and Client users.",
      "Engineered idempotent room-availability logic to prevent double bookings under concurrent requests.",
      "Built 10+ REST API endpoints and the role-based dashboards and booking workflows on top of them.",
      "Integrated a UPI payment gateway with dynamic QR codes.",
      "Deployed the backend on AWS EC2 with PostgreSQL on AWS RDS.",
    ],
    features: [
      "Host, property and client management",
      "Reservation and invoice workflows",
      "JWT authentication and RBAC",
      "Real-time room availability validation",
      "UPI payments with dynamic QR codes",
    ],
    highlights: [
      { value: "10+", label: "REST API endpoints" },
      { value: "3", label: "User roles (Host, Admin, Client)" },
      { value: "AWS", label: "EC2 + RDS deployment" },
    ],
    role: "Full-stack architecture, backend APIs, frontend workflows, PostgreSQL deployment and AWS setup.",
    tech: ["Next.js", "React", "TypeScript", "Node.js", "REST APIs", "PostgreSQL", "JWT / RBAC", "AWS EC2/RDS", "UPI"],
    services: ["saas-development", "backend-api-development", "full-stack-development", "deployment-devops"],
    links: [{ label: "Frontend source", href: "https://github.com/harshitduttshukla/pajasa_website_dashbord_frontend" }],
    relatedPosts: ["how-to-build-saas-mvp", "saas-mvp-development-cost"],
  },
  {
    slug: "obd-smart-dashboard",
    shortName: "OBD Smart dashboard",
    name: "OBD Smart Diagnostics Dashboard",
    previewImage: "/projects/obdsmart-hero.webp",
    category: "Data dashboard",
    status: "Production dashboard",
    metaTitle: "Case Study: OBD Smart Automotive Diagnostics Dashboard | Harshit Shukla",
    metaDescription:
      "React admin dashboard and Node.js APIs for an automotive diagnostics platform: 1,000+ records, bulk Excel ingestion, Docker and CI/CD supporting 500+ users.",
    summary:
      "An automotive diagnostics platform for managing large technical datasets, vehicle commands, products and uploaded records — built as an early engineer.",
    challenge: [
      "Diagnostic data arrived in large Excel files that had to be processed into a structured database.",
      "The team needed a fast admin view over a large and growing dataset.",
      "Setting up the development environment was slow for each new contributor.",
    ],
    solution: [
      "Architected a React admin dashboard managing 1,000+ real-time diagnostic records.",
      "Engineered Node.js and Express APIs for bulk Excel ingestion into PostgreSQL.",
      "Automated environment provisioning with GitHub Actions CI/CD and Docker Compose, reducing setup to around five minutes.",
      "Implemented API-level rate limiting to support growth from 0 to 500+ users.",
    ],
    features: [
      "1,000+ row diagnostic data views",
      "Excel upload and structured processing",
      "Automotive command and fault-code tools",
      "Containerised database tooling",
    ],
    highlights: [
      { value: "1,000+", label: "Diagnostic records managed" },
      { value: "500+", label: "Users supported" },
      { value: "~5 min", label: "Environment setup" },
    ],
    role: "Frontend dashboard, backend APIs, upload workflows, PostgreSQL integration and Docker/CI environments (3rd employee).",
    tech: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker", "GitHub Actions"],
    services: ["full-stack-development", "backend-api-development", "deployment-devops"],
    links: [
      { label: "Live website", href: "https://obdsmart.com/" },
      { label: "Frontend source", href: "https://github.com/ashishdev3355/Dashboard-1" },
      { label: "Backend source", href: "https://github.com/ashishdev3355/dashbordbackend" },
    ],
  },
  {
    slug: "vrumo-vehicle-care",
    shortName: "Vrumo vehicle care",
    name: "Vrumo Vehicle Care Platform",
    previewImage: "/projects/vrumo-vehicle-care-hero.webp",
    category: "Full-stack product",
    status: "Multi-platform build",
    metaTitle: "Case Study: Vrumo Doorstep Vehicle Care Platform | Harshit Shukla",
    metaDescription:
      "A doorstep vehicle-care platform with a React website, React Native app, FastAPI backend and admin dashboard for bookings, users and services.",
    summary:
      "A doorstep vehicle-care platform connecting customers with wash, maintenance, insurance and buy/sell services across web and mobile.",
    challenge: [
      "Customers needed to discover and book services from both the web and a phone app.",
      "Operations staff needed one place to manage bookings, users and services.",
    ],
    solution: [
      "Built customer booking experiences on the web (React) and mobile (React Native).",
      "Developed a FastAPI service layer shared by both clients.",
      "Created an admin dashboard for bookings, users and service management.",
    ],
    features: ["Service discovery and booking", "Phone and email authentication", "Customer mobile application", "Admin booking and service management"],
    highlights: [
      { value: "3", label: "Surfaces: web, mobile, admin" },
      { value: "1", label: "Shared FastAPI backend" },
    ],
    role: "Full-stack development across the customer website, React Native app, FastAPI backend and operations dashboard.",
    tech: ["React", "React Native", "TypeScript", "FastAPI", "Python", "REST APIs"],
    services: ["full-stack-development", "backend-api-development", "website-development"],
    links: [
      { label: "Live website", href: "https://vrumo-website.vercel.app" },
      { label: "GitHub", href: "https://github.com/harshitduttshukla/Vrumo_Website" },
    ],
  },
  {
    slug: "homeland-investment-platform",
    updated: "2026-12-13",
    shortName: "Homeland investment platform",
    name: "Homeland Investment Platform",
    category: "Client project",
    status: "Jul 2026 — Present",
    metaTitle: "Case Study: Homeland Investment Wealth-Management Platform | Harshit Shukla",
    metaDescription:
      "Full-stack rebuild of a wealth-management platform with admin and investor portals, React, FastAPI, PostgreSQL, JWT and granular role-based access.",
    summary:
      "A production wealth-management platform giving administrators and investors role-specific views of onboarding, portfolios, documents and financial activity.",
    challenge: [
      "The platform needed a full rebuild without breaking established workflows.",
      "Database compatibility had to be preserved through a backend migration.",
      "Administrators and investors required strictly separated capabilities.",
    ],
    solution: [
      "Rebuilt the admin and client portals in React and TypeScript.",
      "Migrated the backend from Java Spring Boot to FastAPI with SQLAlchemy while preserving business logic and database compatibility.",
      "Implemented JWT authentication and granular role-based access control.",
    ],
    features: ["Role-based admin and investor experiences", "Portfolio tracking and financial analytics dashboards", "Investor onboarding and document management", "JWT authentication and granular access control"],
    highlights: [
      { value: "2", label: "Portals: admin & investor" },
      { value: "Preserved", label: "Database compatibility through migration" },
    ],
    role: "Full-stack rebuild and system migration, focused on reliable financial workflows.",
    tech: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "JWT", "RBAC"],
    services: ["full-stack-development", "backend-api-development", "saas-development"],
    links: [],
  },
  {
    slug: "seo-content-intelligence",
    updated: "2026-12-13",
    shortName: "SEO Content Intelligence",
    name: "SEO Content Intelligence",
    category: "AI SaaS platform",
    status: "MVP platform",
    metaTitle: "Case Study: SEO Content Intelligence AI SaaS | Harshit Shukla",
    metaDescription:
      "A multi-tenant AI SEO platform with keyword clustering, cannibalisation controls, content maps, versioned briefs and a governed AI orchestrator.",
    summary:
      "A multi-tenant content operating system that connects business strategy, keyword intelligence, SEO rules, content architecture and governed AI workflows.",
    challenge: [
      "Content teams struggle to connect keyword research, site structure and writing in one place.",
      "Unchecked AI writing creates keyword cannibalisation and quality problems.",
    ],
    solution: [
      "Built keyword intent analysis, clustering and cannibalisation controls.",
      "Modelled pillar, topic, page and internal-link content maps.",
      "Added versioned briefs, a block-based editor and deterministic quality checks.",
      "Designed a governed AI orchestrator with typed tools and human approval gates.",
    ],
    features: ["Keyword intent, clustering and cannibalisation controls", "Pillar, topic, page and internal-link content maps", "Versioned content briefs and structured editing", "Governed AI orchestrator with human approval"],
    highlights: [
      { value: "Multi-tenant", label: "Workspace architecture" },
      { value: "Human-in-loop", label: "Approval-gated AI actions" },
    ],
    role: "Product architecture and full-stack implementation across Next.js, FastAPI, PostgreSQL, SEO algorithms, AI tooling, authorisation and automated tests.",
    tech: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Gemini"],
    services: ["seo-services", "ai-app-development", "saas-development"],
    links: [{ label: "GitHub", href: "https://github.com/harshitduttshukla/seo_content_agent" }],
    relatedPosts: ["ai-chatbot-for-business-website", "why-website-not-showing-on-google"],
  },
  {
    slug: "brainfry-app",
    shortName: "BrainFry",
    name: "BrainFry",
    category: "Mobile product",
    status: "In development",
    metaTitle: "Case Study: BrainFry Digital Wellness Android App | Harshit Shukla",
    metaDescription:
      "A React Native and Kotlin Android app that blocks YouTube Shorts and Instagram Reels using the Accessibility Service, with focus sessions and streaks.",
    summary:
      "A digital wellness product designed to reduce compulsive short-form video use on Android.",
    challenge: [
      "Blocking short-form video inside other apps requires OS-level integration, not just a regular app screen.",
      "Habit change needs motivation features, not only restrictions.",
    ],
    solution: [
      "Built a React Native app with native Kotlin modules.",
      "Integrated the Android Accessibility Service for OS-level blocking.",
      "Designed gamified streaks, wallet and fine mechanics plus subscription-ready flows.",
    ],
    features: ["YouTube Shorts and Instagram Reels blocking", "Focus sessions and screen-time analytics", "Gamified streak, wallet and fine mechanics", "Subscription-ready product flows"],
    highlights: [
      { value: "Native", label: "Kotlin + Accessibility Service" },
      { value: "2", label: "Platforms blocked (Shorts, Reels)" },
    ],
    role: "End-to-end mobile architecture, app UI, native Android integration and backend design.",
    tech: ["React Native", "Expo", "TypeScript", "Kotlin", "Node.js", "PostgreSQL"],
    services: ["full-stack-development", "saas-development"],
    links: [{ label: "GitHub", href: "https://github.com/harshitduttshukla/BrainFrymobile" }],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

const vrumoAi = {
  name: "Vrumo AI",
  category: "Real estate CRM",
  summary: "Qualify WhatsApp enquiries, assign leads, and track sales follow-ups.",
  previewImage: "/projects/vrumo-ai-hero.webp",
  links: [{ label: "Live website", href: "https://www.vrumo.in/" }],
};

const rankFixAi = {
  name: "RankFix AI",
  category: "SEO tool",
  summary: "Use Google Search Console data to find pages to improve and review suggested content drafts.",
  previewImage: "/projects/rankfix-ai-hero.webp",
  links: [{ label: "Live website", href: "https://rankfix.vrumo.in/" }],
};

export const liveProjects = [
  ...caseStudies.filter((project) => project.links.some((link) => /Live (website|application)/i.test(link.label))),
  vrumoAi,
  rankFixAi,
];
