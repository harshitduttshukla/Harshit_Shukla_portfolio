"use client";

import { Bot, Braces, Cloud, Code2, Database, Server, Terminal } from "lucide-react";
import { SpriteIcon } from "@/components/ui/SpriteIcon";

const skillGroups = [
  {
    icon: Code2,
    color: "blue",
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "React Native", "Tailwind CSS", "Expo", "HTML / CSS"],
  },
  {
    icon: Server,
    color: "teal",
    title: "Backend",
    skills: ["Node.js", "Express", "FastAPI", "Python", "REST APIs", "JWT", "RBAC"],
  },
  {
    icon: Bot,
    color: "rose",
    title: "AI",
    skills: ["Anthropic Claude", "OpenRouter", "LLM APIs", "Agentic workflows", "Document processing"],
  },
  {
    icon: Database,
    color: "violet",
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "SQLAlchemy"],
  },
  {
    icon: Cloud,
    color: "green",
    title: "Cloud & DevOps",
    skills: ["Docker", "Docker Compose", "AWS EC2", "AWS RDS", "AWS S3 & CloudFront", "Nginx", "Let's Encrypt SSL", "PM2 & systemd", "GitHub Actions", "Linux & Bash", "DNS & Domains", "Rate limiting & DDoS hardening", "Vercel"],
  },
  {
    icon: Braces,
    color: "indigo",
    title: "Languages & Tools",
    skills: ["TypeScript", "JavaScript", "Python", "C++", "Kotlin", "Git", "Linux"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="portfolio-section skills-section" aria-labelledby="skills-title">
      <div className="section-container">
        <h2 id="skills-title">Technical toolkit</h2>
        <div className="service-rows">
          {skillGroups.map(({ icon: Icon, color, title, skills }) => (
            <details className="service-row" name="technical-toolkit" key={title}>
              <summary className="service-row-summary">
                <span className="service-row-icon" data-color={color} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className="service-row-text">
                  <strong>{title}</strong>
                  <span className="service-row-description">{skills.slice(0, 3).join(", ")}</span>
                </span>
                <SpriteIcon name="chevron-down" size={17} className="service-row-chevron" />
              </summary>
              <div className="service-row-content">
                <ul className="capability-list" aria-label={`${title} skills`}>
                  {skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </details>
          ))}
          <details className="service-row" name="technical-toolkit">
            <summary className="service-row-summary">
              <span className="service-row-icon" data-color="ochre" aria-hidden="true">
                <Terminal size={20} />
              </span>
              <span className="service-row-text">
                <strong>Data Structures &amp; Algorithms</strong>
                <span className="service-row-description">C++ · 250+ problems solved</span>
              </span>
              <SpriteIcon name="chevron-down" size={17} className="service-row-chevron" />
            </summary>
            <div className="service-row-content">
              <p className="toolkit-note">Practice includes Striver&apos;s A2Z DSA Sheet.</p>
              <div className="toolkit-links">
                <a className="text-link" href="https://leetcode.com/u/harshitshukla6388/" target="_blank" rel="noopener noreferrer">
                  LeetCode <SpriteIcon name="arrow-up-right" size={14} />
                </a>
                <a className="text-link" href="https://codeforces.com/profile/shukla.ji" target="_blank" rel="noopener noreferrer">
                  Codeforces <SpriteIcon name="arrow-up-right" size={14} />
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
