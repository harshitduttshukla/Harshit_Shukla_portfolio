"use client";

import Link from "next/link";
import { Gauge, Layers3, Search } from "lucide-react";
import { SpriteIcon } from "@/components/ui/SpriteIcon";

const strengths = [
  { icon: Layers3, text: "From interface to deployment" },
  { icon: Gauge, text: "Responsive, fast interfaces" },
  { icon: Search, text: "Built for search visibility" },
];

export function WorkWithMe() {
  return (
    <section className="portfolio-section work-with-me" aria-labelledby="work-with-me-title">
      <div className="section-container">
        <div className="work-with-me-panel">
          <div className="work-with-me-copy">
            <h2 id="work-with-me-title">Why work with me?</h2>
            <ul className="work-strengths">
              {strengths.map(({ icon: Icon, text }) => (
                <li key={text}><Icon size={16} aria-hidden="true" /> {text}</li>
              ))}
            </ul>
          </div>
          <div className="work-engagement">
            <p className="work-engagement-status"><span className="status-dot" aria-hidden="true" /> Available for work</p>
            <p>Project builds, ongoing development, and full-time engineering roles.</p>
            <Link className="btn btn-primary work-contact" href="/contact">
              Discuss a project <SpriteIcon name="arrow-up-right" size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
