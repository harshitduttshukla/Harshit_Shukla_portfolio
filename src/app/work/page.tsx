import type { Metadata } from "next";
import { LinkCard, PageShell, Section } from "@/components/pages/PageParts";
import { Companies } from "@/components/sections/Companies";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { caseStudies, liveProjects } from "@/content/caseStudies";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Work & Case Studies — SaaS, Dashboards, AI Apps | Harshit Shukla",
  description:
    "Case studies from Harshit Shukla: multi-tenant SaaS, booking platforms, data dashboards, AI agents, production Next.js websites and mobile apps.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <PageShell
      crumbs={[{ name: "Home", path: "/" }, { name: "Work", path: "/work" }]}
      eyebrow="Work"
      title="Work"
      intro={[
        "Web products, dashboards and client projects I’ve built. Each case study shows my role and the work involved.",
      ]}
    >
      <Section title="Live products" label="Selected work">
        <div className="project-image-grid">
          {liveProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </Section>
      <Section title="More case studies" label="Other work">
        <div className="card-grid">
          {caseStudies.filter((c) => !c.links.some((link) => /Live (website|application)/i.test(link.label))).map((c) => (
            <LinkCard key={c.slug} href={`/work/${c.slug}`} title={c.name} text={c.summary} meta={c.category} cta={`View the ${c.shortName} case study`} />
          ))}
        </div>
      </Section>
      <Companies />
    </PageShell>
  );
}
