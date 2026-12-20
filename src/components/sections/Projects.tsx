"use client";

import Link from "next/link";
import { SpriteIcon } from "@/components/ui/SpriteIcon";
import { liveProjects } from "@/content/caseStudies";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="section-container">
        <SectionHeading
          eyebrow="Selected work"
          title="Products and systems I’ve built"
          description="Live products and client projects. Open a case study for the work behind each one."
        />
        <div className="project-image-grid">
          {liveProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
        <Link href="/work" className="text-link" style={{ display: "inline-flex", marginTop: "2rem" }}>
          View all case studies <SpriteIcon name="arrow-right" size={16} />
        </Link>
      </div>
    </section>
  );
}
