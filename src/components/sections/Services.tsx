"use client";

import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SpriteIcon } from "@/components/ui/SpriteIcon";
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
    title: "Search Engine Optimization",
    description:
      "Technical audits, on-page fixes, and Google Search Console reporting.",
    capabilities: [
      "Technical SEO audit",
      "On-page optimisation",
      "Schema markup",
      "Keyword research",
      "Local search visibility",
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
      "Search-ready architecture",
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

function ServiceRow({ service, isFirst }: { service: Service; isFirst: boolean }) {
  return (
    <details className="service-row" name="build-services">
      <summary className="service-row-summary">
        <span className="service-row-icon" data-color={service.color} aria-hidden="true">
          {isFirst ? (
            <Image
              src={`/icons/services/${service.icon}.svg`}
              alt=""
              width={24}
              height={24}
              loading="eager"
              priority
              fetchPriority="high"
              unoptimized
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/icons/services/${service.icon}.svg`}
              alt=""
              width={24}
              height={24}
              loading="eager"
              decoding="async"
            />
          )}
        </span>
        <span className="service-row-text">
          <strong>{service.title}</strong>
          <span className="service-row-description">{service.description}</span>
        </span>
        <SpriteIcon name="chevron-down" size={17} className="service-row-chevron" />
      </summary>
      <div className="service-row-content">
        <ul className="capability-list" aria-label={`${service.title} capabilities`}>
          {service.capabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
        <Link href={`/services/${service.slug}`} className="text-link">
          Explore {sentenceCase(service.title)} <SpriteIcon name="arrow-right" size={15} />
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
          {services.map((service, index) => (
            <ServiceRow key={service.slug} service={service} isFirst={index === 0} />
          ))}
        </div>
        <div className="build-section-actions">
          <Link href="/services" className="text-link">
            See all services <SpriteIcon name="arrow-right" size={15} />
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
