import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const companies = [
  {
    name: "Autoplaced.ai",
    logo: "autoplaced",
    detail: "AI tools for job search and applications.",
    href: "https://autoplaced.ai/",
  },
  {
    name: "Pajasa Apartments",
    logo: "pajasa",
    detail: "Apartment booking and property operations software.",
    href: "https://www.pajasaapartments.com/",
  },
  {
    name: "OBD Smart",
    logo: "obdsmart",
    detail: "Automotive diagnostics dashboard and APIs.",
    href: "https://obdsmart.com/",
  },
  {
    name: "Homeland Investments",
    logo: "homeland",
    detail: "Investor and admin portals for wealth management.",
    href: "https://homelandinvestments.in/",
  },
  {
    name: "Aaizel Tech",
    logo: "aaizel",
    detail: "Web development internship in Gurugram.",
    href: "https://aaizeltech.com/",
  },
];

export function Companies() {
  return (
    <section className="portfolio-section companies-section" aria-labelledby="companies-title">
      <div className="section-container">
        <h2 id="companies-title">Companies I’ve worked with</h2>
        <ul className="companies-grid">
          {companies.map((company) => (
            <li key={company.name}>
              <a className="company-item" href={company.href}>
                <span className="company-heading">
                  <Image className="company-mark" src={`/companies/${company.logo}.webp`} alt="" width={34} height={34} unoptimized />
                  <strong className="company-name">{company.name}</strong>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
                <span className="company-description">{company.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
