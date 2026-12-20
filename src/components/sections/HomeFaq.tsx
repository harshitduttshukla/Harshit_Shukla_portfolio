"use client";

import { homeFaqs } from "@/content/homeFaqs";

export function HomeFaq() {
  return (
    <section className="page-section home-faq" id="faq">
      <div className="section-container">
        <p className="section-label">FAQ</p>
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {homeFaqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
