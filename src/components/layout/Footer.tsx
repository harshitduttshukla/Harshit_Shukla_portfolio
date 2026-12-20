"use client";

import Link from "next/link";
import { ArrowUp, BriefcaseBusiness, Mail } from "lucide-react";
import { site } from "@/lib/site";

const serviceLinks = [
  { slug: "full-stack-development", name: "Full-Stack Development" },
  { slug: "nextjs-development", name: "Next.js Development" },
  { slug: "backend-api-development", name: "Backend & API Development" },
  { slug: "saas-development", name: "SaaS & MVP Development" },
  { slug: "ai-app-development", name: "AI App Development" },
  { slug: "seo-services", name: "SEO Services" },
  { slug: "website-development", name: "Business Website Development" },
  { slug: "deployment-devops", name: "Deployment & DevOps" },
];

const regionLinks = [
  { slug: "freelance-web-developer-india", region: "India" },
  { slug: "remote-developer-for-usa", region: "USA" },
  { slug: "remote-developer-for-uk", region: "UK" },
  { slug: "remote-developer-for-uae", region: "UAE" },
  { slug: "remote-developer-for-australia", region: "Australia" },
  { slug: "remote-developer-for-canada", region: "Canada" },
];

const links = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="section-container">
        <div className="footer-main">
          <div>
            <Link className="footer-brand" href="/">Harshit Shukla<span>.</span></Link>
            <p>{site.jobTitle}</p>
            <span className="footer-availability">Working remotely with clients across India and worldwide.</span>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {links.map((link) => <Link href={link.href} key={link.label}>{link.label}</Link>)}
          </nav>
          <div className="footer-socials" aria-label="Social links">
            <a href="https://www.linkedin.com/in/harshitshukla2/" target="_blank" rel="noopener noreferrer">
              <BriefcaseBusiness size={18} aria-hidden="true" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={`mailto:${site.email}`}>
              <Mail size={18} aria-hidden="true" />
              <span className="sr-only">Email Harshit</span>
            </a>
          </div>
        </div>
        <div className="footer-directory">
          <nav aria-label="Services">
            <p>Services</p>
            <ul>
              {serviceLinks.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Regions">
            <p>Hire remotely</p>
            <ul>
              {regionLinks.map((l) => (
                <li key={l.slug}><Link href={`/hire/${l.slug}`}>{`Developer for ${l.region}`}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Harshit Shukla · Disclaimer: guides &amp; starting prices are informational only.</span>
          <nav className="footer-legal" aria-label="Legal and policies">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/editorial-policy">Editorial Policy</Link>
            <a href="/llms.txt">llms.txt</a>
          </nav>
          <a href="#main-content">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
