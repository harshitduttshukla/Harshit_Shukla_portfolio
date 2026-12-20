"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { SpriteIcon } from "@/components/ui/SpriteIcon";
import { site } from "@/lib/site";

export function CtaButtons() {
  return (
    <div className="hero-actions">
      <Link href="/contact" className="btn btn-primary">
        Get a free quote <SpriteIcon name="arrow-up-right" size={17} />
      </Link>
      <a href={site.whatsapp} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={17} aria-hidden="true" /> WhatsApp me
      </a>
    </div>
  );
}

export function CtaBand({
  title = "Have a project in mind?",
  text = "Tell me what you're building. I reply within one working day with next steps — wherever you are in the world.",
}: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="section-container">
        <h2>{title}</h2>
        <p>{text}</p>
        <CtaButtons />
      </div>
    </section>
  );
}
