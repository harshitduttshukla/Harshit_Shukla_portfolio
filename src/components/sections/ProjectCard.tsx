import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/caseStudies";

type Project = Pick<CaseStudy, "name" | "category" | "summary" | "previewImage" | "links"> & { slug?: string };

export function ProjectCard({ project }: { project: Project }) {
  const liveLink = project.links.find((link) => /Live (website|application)/i.test(link.label));
  const caseStudyHref = project.slug ? `/work/${project.slug}` : undefined;
  const previewHref = project.previewImage && liveLink ? liveLink.href : caseStudyHref;
  const imageSrc = project.previewImage;
  if (!previewHref) return null;

  return (
    <article className="project-image-card">
      <Link href={previewHref} className="project-image-link" aria-label={previewHref === caseStudyHref ? `Read ${project.name} case study` : `Visit ${project.name}`}>
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={`${project.name} homepage hero`}
            loading="lazy"
          />
        ) : (
          <span className="project-image-fallback">{project.name}</span>
        )}
      </Link>
      <div className="project-image-meta">
        <span>{project.category}</span>
        {liveLink ? <a href={liveLink.href} target="_blank" rel="noopener noreferrer">{project.previewImage ? new URL(liveLink.href).hostname : "Live site"} <ArrowUpRight size={14} aria-hidden="true" /></a> : null}
      </div>
      <h3><Link href={caseStudyHref ?? previewHref}>{project.name}</Link></h3>
      <p>{project.summary}</p>
    </article>
  );
}
