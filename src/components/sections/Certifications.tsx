"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Award, CloudCog, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const credentials = [
  {
    icon: GraduationCap,
    title: "B.Tech Computer Science",
    issuer: "Lovely Professional University",
    date: "2022–2026",
    tone: "blue",
  },
  {
    icon: Award,
    title: "Full Stack Web Development",
    issuer: "100xDevs by Harkirat Singh",
    date: "Aug 2025",
    tone: "violet",
  },
  {
    icon: CloudCog,
    title: "Complete DevOps",
    issuer: "100xDevs by Harkirat Singh",
    date: "May 2025",
    tone: "teal",
  },
];

function CredentialCard({ credential }: { credential: (typeof credentials)[number] }) {
  const { icon: Icon, title, issuer, date, tone } = credential;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(9rem circle at ${x}px ${y}px, var(--credential-glow), transparent)`;

  return (
    <article
      className="credential-card"
      data-tone={tone}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const { left, top } = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - left);
        y.set(event.clientY - top);
      }}
    >
      <motion.div className="credential-spotlight" style={{ backgroundImage: spotlight }} aria-hidden="true" />
      <div className="credential-top">
        <span className="credential-icon"><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></span>
        <span className="credential-date">{date}</span>
      </div>
      <div className="credential-copy">
        <h3>{title}</h3>
        <p>{issuer}</p>
      </div>
    </article>
  );
}

export function Certifications() {
  return (
    <section className="portfolio-section">
      <div className="section-container">
        <SectionHeading eyebrow="Credentials" title="Education & certifications" />
        <div className="credentials-grid">
          {credentials.map((credential) => <CredentialCard key={credential.title} credential={credential} />)}
        </div>
      </div>
    </section>
  );
}
