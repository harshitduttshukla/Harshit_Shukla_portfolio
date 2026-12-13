import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { sentenceCase } from "@/lib/utils";

const services = [
  {
    icon: "code-block",
    color: "blue",
    slug: "full-stack-development",
    title: "Full-Stack Web Development",
    description:
      "Custom web apps with React, Next.js, and TypeScript.",
    capabilities: [
      "React",
      "Next.js",
      "TypeScript",
      "SaaS applications",
      "Custom business apps",
    ],
  },
  {
    icon: "database",
    color: "teal",
    slug: "backend-api-development",
    title: "Backend & API Development",
    description:
      "APIs, databases, authentication, and third-party integrations.",
    capabilities: [
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "JWT & RBAC",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    icon: "squares-four",
    color: "violet",
    slug: "saas-development",
    title: "SaaS & Admin Dashboards",
    description:
      "Admin dashboards, client portals, and tools for managing operations.",
    capabilities: [
      "Admin panels",
      "Client portals",
      "Role-based dashboards",
      "CRUD systems",
      "Analytics interfaces",
    ],
  },
  {
    icon: "robot",
    color: "rose",
    slug: "ai-app-development",
    title: "AI & LLM Applications",
    description:
      "AI features for processing documents and automating tasks.",
    capabilities: [
      "LLM integrations",
      "Anthropic Claude",
      "OpenRouter",
      "Agentic workflows",
      "Document processing",
    ],
  },
  {
    icon: "chart-line-up",
    color: "ochre",
    slug: "seo-services",
    title: "SEO Optimization",
    description:
      "Technical audits, on-page fixes, and Google Search Console reporting.",
    capabilities: [
      "Technical SEO audit",
      "On-page SEO",
      "Schema markup",
      "Keyword research",
      "Local SEO",
      "GSC & GA4",
    ],
  },
  {
    icon: "browser",
    color: "indigo",
    slug: "website-development",
    title: "Website Development",
    description:
      "Responsive websites for businesses and products.",
    capabilities: [
      "Business websites",
      "Product websites",
      "Responsive UI",
      "SEO architecture",
      "Performance optimization",
    ],
  },
  {
    icon: "cloud-arrow-up",
    color: "green",
    slug: "deployment-devops",
    title: "Deployment & DevOps",
    description:
      "Hosting, databases, and automated deployments.",
    capabilities: [
      "Docker",
      "AWS EC2/RDS",
      "PostgreSQL deployment",
      "CI/CD",
      "Domain & hosting setup",
    ],
  },
];

type Service = (typeof services)[number];

function ServiceRow({ service }: { service: Service }) {
  return (
    <details className="service-row" name="build-services">
      <summary className="service-row-summary">
        <span className="service-row-icon" data-color={service.color} aria-hidden="true">
          <Image src={`/icons/services/${service.icon}.svg`} alt="" width={24} height={24} unoptimized />
        </span>
        <span className="service-row-text">
          <strong>{service.title}</strong>
          <span className="service-row-description">{service.description}</span>
        </span>
        <ChevronDown className="service-row-chevron" size={17} aria-hidden="true" />
      </summary>
      <div className="service-row-content">
        <ul className="capability-list" aria-label={`${service.title} capabilities`}>
          {service.capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
        <Link href={`/services/${service.slug}`} className="text-link">
          Explore {sentenceCase(service.title)} <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </details>
  );
}

export function Services() {
  return (
    <section id="services" className="portfolio-section section-surface build-section" aria-labelledby="build-title">
      <div className="section-container">
        <h2 id="build-title">What I Can Build</h2>
        <div className="service-rows">
          {services.map((service) => (
            <ServiceRow key={service.slug} service={service} />
          ))}
        </div>
        <div className="build-section-actions">
          <Link href="/services" className="text-link">
            See all services <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a href={`tel:${site.phone.replace(/-/g, "")}`} className="build-section-call">
            <Phone size={14} aria-hidden="true" />
            Call {site.phone.replace("+91-", "+91 ")}
          </a>
        </div>
      </div>
    </section>
  );
}
