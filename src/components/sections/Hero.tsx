"use client";

import { formatInr, startingPrices } from "@/lib/pricing";
import { BorderBeam } from "@/components/ui/BorderBeam";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SpriteIcon } from "@/components/ui/SpriteIcon";
import { Services } from "@/components/sections/Services";
import { site } from "@/lib/site";

const proofPoints = [
  "8+ shipped projects",
  "Next.js & React",
  "Technical SEO built in",
  "Fixed-price quotes",
  "Remote: India, USA, UK, UAE",
];

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="section-container hero-layout">
        <div className="hero-copy">
          <div className="hero-kicker">
            <BorderBeam size="line" colorVariant="colorful" strength={1}>
              <span className="hero-kicker-pill">Web Development | DevOps | SEO | AI</span>
            </BorderBeam>
          </div>
          <h1>
            <span>Websites &amp; Web Apps</span>
            <span>That <em className="hero-accent-line">Rank</em> and</span>
            <span>Bring Customers</span>
          </h1>
          <p className="hero-desc">
            I’m Harshit Shukla, a freelance web developer in India. I build business websites, SaaS products, and AI apps. I also handle SEO services from design to launch. Every site is fast, mobile-first, and built to rank on Google, with fixed quotes and a reply within one working day.
          </p>
          <div className="hero-actions">
            <BorderBeam size="line" colorVariant="colorful" strength={1}>
              <a href={`tel:${site.phone.replace(/-/g, "")}`} className="btn btn-primary">
                <Phone size={17} aria-hidden="true" /> Call {site.phone.replace("+91-", "+91 ")}
              </a>
            </BorderBeam>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <MessageCircle size={17} aria-hidden="true" /> WhatsApp
            </a>
            <Link href="/contact" className="btn btn-secondary">
              Get a Free Quote <SpriteIcon name="arrow-up-right" size={17} />
            </Link>
          </div>
          <div className="hero-availability">
            <span className="status-dot" aria-hidden="true" />
            <span>Taking new projects</span>
            <span className="availability-separator" aria-hidden="true">/</span>
            <span>Websites from {formatInr(startingPrices.starterWebsite)}</span>
          </div>
        </div>
      </div>

      <Services />

      <div className="section-container credibility-strip" aria-label="Core experience">
        <span className="credibility-label">Why clients hire me</span>
        <div className="credibility-items">
          {proofPoints.map((point) => <span key={point}>{point}</span>)}
        </div>
      </div>
    </section>
  );
}
