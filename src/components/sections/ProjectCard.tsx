import Link from "next/link";
import { SpriteIcon } from "@/components/ui/SpriteIcon";
import type { CaseStudy } from "@/content/caseStudies";

type Project = Pick<CaseStudy, "name" | "category" | "summary" | "previewImage" | "links"> & { slug?: string };

export function ProjectCard({ project }: { project: Project }) {
  const liveLink = project.links.find((link) => /Live (website|application)/i.test(link.label));
  const caseStudyHref = project.slug ? `/work/${project.slug}` : undefined;
  const previewHref = project.previewImage && liveLink ? liveLink.href : caseStudyHref;
  const imageSrc = project.previewImage;
  if (!previewHref) return null;

  const previewLabel = previewHref === caseStudyHref ? `Read ${project.name} case study` : `Visit ${project.name}`;

  return (
    <article className="project-image-card">
      <Link href={previewHref} className="project-image-link">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            srcSet={`${imageSrc.replace(/\.webp$/, "-640w.webp")} 640w, ${imageSrc} 1200w`}
            sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 860px) 46vw, 300px"
            alt={`${project.name} homepage hero`}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="project-image-fallback">{project.name}</span>
        )}
        <span className="sr-only">{previewLabel}</span>
      </Link>
      <div className="project-image-meta">
        <span>{project.category}</span>
        {liveLink ? <a href={liveLink.href} target="_blank" rel="noopener noreferrer">{project.previewImage ? new URL(liveLink.href).hostname : "Live site"} <SpriteIcon name="arrow-up-right" size={14} /></a> : null}
      </div>
      <h3><Link href={caseStudyHref ?? previewHref}>{project.name}</Link></h3>
      <p>{project.summary}</p>
    </article>
  );
}
