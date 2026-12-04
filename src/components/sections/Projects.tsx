import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/content/caseStudies";
import { LinkCard } from "@/components/pages/PageParts";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="section-container">
        <SectionHeading
          eyebrow="Selected work"
          title="Products and systems I’ve built"
          description="A few representative projects across SaaS, web, AI and data systems. Each case study explains the problem, my role and what I built."
        />
        <div className="card-grid">
          {caseStudies.slice(0, 4).map((project) => (
            <LinkCard
              key={project.slug}
              href={`/work/${project.slug}`}
              title={project.name}
              text={project.summary}
              meta={project.category}
            />
          ))}
        </div>
        <Link href="/work" className="text-link" style={{ display: "inline-flex", marginTop: "2rem" }}>
          View all case studies <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
