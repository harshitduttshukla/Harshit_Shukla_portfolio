import type { CSSProperties, ReactNode } from "react";
import type { ChartId } from "@/content/posts";

/*
 * Lightweight, static article visuals. Server-rendered HTML/CSS only (no client JS,
 * no chart library). Every value is present as text, so the figures are readable by
 * screen readers, crawlers and with CSS disabled. Bars are decorative (aria-hidden).
 */

type Source = { label: string; href: string };

function Figure({ id, title, note, source, children }: { id: string; title: string; note?: string; source?: Source; children: ReactNode }) {
  const titleId = `${id}-title`;
  return (
    <figure className="article-figure" aria-labelledby={titleId}>
      <p className="figure-title" id={titleId}>{title}</p>
      {children}
      {note || source ? (
        <figcaption className="figure-caption">
          {note ? <span>{note}</span> : null}
          {source ? (
            <span>
              Source:{" "}
              <a className="inline-link" href={source.href} target="_blank" rel="noopener noreferrer">
                {source.label}
              </a>
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Horizontal bar chart on a fixed 0–100% scale (percentages are never rescaled). */
function PercentBars({ rows, label }: { rows: { label: string; value: number }[]; label: string }) {
  return (
    <ul className="bar-chart" aria-label={label}>
      {rows.map((row) => (
        <li key={row.label} className="bar-row">
          <span className="bar-label">{row.label}</span>
          <span className="bar-track" aria-hidden="true">
            <span className="bar-fill" style={{ width: `${row.value}%` } as CSSProperties} />
          </span>
          <span className="bar-value">{row.value}%</span>
        </li>
      ))}
    </ul>
  );
}

const almanacPerformance: Source = { label: "HTTP Archive, Web Almanac 2025 — Performance chapter", href: "https://almanac.httparchive.org/en/2025/performance" };
const almanacPageWeight: Source = { label: "HTTP Archive, Web Almanac 2025 — Page Weight chapter", href: "https://almanac.httparchive.org/en/2025/page-weight" };

function SearchWorkflow() {
  const steps = [
    { name: "Crawl", text: "Discover URLs through links and sitemaps, then request them." },
    { name: "Render", text: "Run JavaScript to see the page content users see." },
    { name: "Index", text: "Process eligible content and store it for search." },
    { name: "Rank", text: "Select and order indexed pages for each query." },
  ];
  return (
    <Figure
      id="search-workflow"
      title="How a page reaches search results"
      note="Simplified model for auditing. A failure at any stage stops the stages after it."
      source={{ label: "Google Search Central — JavaScript SEO basics", href: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" }}
    >
      <ol className="flow-steps">
        {steps.map((step, index) => (
          <li key={step.name} className="flow-step">
            <span className="flow-index" aria-hidden="true">{index + 1}</span>
            <strong>{step.name}</strong>
            <span>{step.text}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

function MobileCwvTrend() {
  return (
    <Figure
      id="mobile-cwv-trend"
      title="Mobile websites passing all three Core Web Vitals"
      note="Web-wide benchmark from Chrome UX Report data, not a measurement of this website."
      source={almanacPerformance}
    >
      <PercentBars
        label="Share of mobile websites with good Core Web Vitals, by year"
        rows={[
          { label: "2023", value: 36 },
          { label: "2024", value: 44 },
          { label: "2025", value: 48 },
        ]}
      />
    </Figure>
  );
}

function PageWeightCwv() {
  return (
    <Figure
      id="page-weight-cwv"
      title="Mobile homepage weight vs Core Web Vitals pass rate (2025)"
      note="Correlation across the web, not proof that weight alone causes poor performance. Not a measurement of this website."
      source={almanacPageWeight}
    >
      <PercentBars
        label="Share of mobile homepages passing all Core Web Vitals, by page weight"
        rows={[
          { label: "Up to 1 MB", value: 57 },
          { label: "1–2 MB", value: 52 },
          { label: "2–3 MB", value: 45 },
          { label: "3–4 MB", value: 38 },
          { label: "4–5 MB", value: 34 },
          { label: "5 MB or more", value: 30 },
        ]}
      />
    </Figure>
  );
}

/** Each metric drawn on its own scale: good / needs improvement / poor zones. */
function CwvThresholds() {
  const metrics = [
    { abbr: "LCP", name: "Largest Contentful Paint", measures: "Main content loading", good: "2.5 s", poor: "4 s", max: 6, goodAt: 2.5, poorAt: 4, unit: "s" },
    { abbr: "INP", name: "Interaction to Next Paint", measures: "Interaction responsiveness", good: "200 ms", poor: "500 ms", max: 700, goodAt: 200, poorAt: 500, unit: "ms" },
    { abbr: "CLS", name: "Cumulative Layout Shift", measures: "Unexpected layout movement", good: "0.1", poor: "0.25", max: 0.35, goodAt: 0.1, poorAt: 0.25, unit: "" },
  ];
  return (
    <Figure
      id="cwv-thresholds"
      title="Core Web Vitals thresholds"
      note="Assessed at the 75th percentile of real-user visits, separately for mobile and desktop."
      source={{ label: "web.dev — Web Vitals", href: "https://web.dev/articles/vitals" }}
    >
      <div className="threshold-grid">
        {metrics.map((m) => {
          const goodPct = (m.goodAt / m.max) * 100;
          const midPct = ((m.poorAt - m.goodAt) / m.max) * 100;
          return (
            <div key={m.abbr} className="threshold-card">
              <p className="threshold-metric">
                <strong>{m.abbr}</strong> <span>{m.name}</span>
              </p>
              <p className="threshold-good">Good: {m.good} or less</p>
              <p className="threshold-measures">{m.measures}</p>
              <div className="threshold-scale" aria-hidden="true">
                <span className="zone zone-good" style={{ width: `${goodPct}%` }} />
                <span className="zone zone-mid" style={{ width: `${midPct}%` }} />
                <span className="zone zone-poor" />
              </div>
              <p className="threshold-legend">
                <span>Good ≤ {m.good}</span>
                <span>Poor &gt; {m.poor}</span>
              </p>
            </div>
          );
        })}
      </div>
    </Figure>
  );
}

function SeoPriorities() {
  const tiers = [
    { level: "Critical", weight: 4, example: "Important pages inaccessible or accidentally noindexed", response: "Investigate immediately" },
    { level: "High", weight: 3, example: "Incorrect canonicals, rendering failures, broken navigation", response: "Resolve during the next available release" },
    { level: "Medium", weight: 2, example: "Duplicate metadata, poor performance, weak internal linking", response: "Schedule targeted improvements" },
    { level: "Low", weight: 1, example: "Optional schema enhancements and minor refinements", response: "Address when resources permit" },
  ];
  return (
    <Figure id="seo-priorities" title="Technical SEO issue prioritization">
      <ol className="priority-list">
        {tiers.map((tier) => (
          <li key={tier.level} className="priority-row">
            <span className="priority-level">
              <span className="priority-pips" aria-hidden="true">
                {[1, 2, 3, 4].map((n) => (
                  <span key={n} className={n <= tier.weight ? "pip on" : "pip"} />
                ))}
              </span>
              <strong>{tier.level}</strong>
            </span>
            <span className="priority-example">{tier.example}</span>
            <span className="priority-response">{tier.response}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

function SeoRoadmap() {
  const phases = [
    { days: "Days 1–5", name: "Collect evidence", start: 1, end: 5 },
    { days: "Days 6–12", name: "Resolve discovery and indexing problems", start: 6, end: 12 },
    { days: "Days 13–20", name: "Improve rendering and user experience", start: 13, end: 20 },
    { days: "Days 21–26", name: "Improve website structure", start: 21, end: 26 },
    { days: "Days 27–30", name: "Validate and monitor", start: 27, end: 30 },
  ];
  return (
    <Figure id="seo-roadmap" title="30-day technical SEO implementation roadmap" note="Illustrative plan; real timelines depend on site size and findings.">
      <ol className="roadmap">
        {phases.map((phase) => (
          <li key={phase.days} className="roadmap-row">
            <span className="roadmap-label">
              <strong>{phase.days}</strong> {phase.name}
            </span>
            <span className="roadmap-track" aria-hidden="true">
              <span
                className="roadmap-bar"
                style={{ marginLeft: `${((phase.start - 1) / 30) * 100}%`, width: `${((phase.end - phase.start + 1) / 30) * 100}%` }}
              />
            </span>
          </li>
        ))}
      </ol>
      <p className="roadmap-axis" aria-hidden="true">
        <span>Day 1</span>
        <span>Day 15</span>
        <span>Day 30</span>
      </p>
    </Figure>
  );
}

const charts: Record<ChartId, () => ReactNode> = {
  "search-workflow": SearchWorkflow,
  "mobile-cwv-trend": MobileCwvTrend,
  "page-weight-cwv": PageWeightCwv,
  "cwv-thresholds": CwvThresholds,
  "seo-priorities": SeoPriorities,
  "seo-roadmap": SeoRoadmap,
};

export function ArticleChart({ chart }: { chart: ChartId }) {
  const Chart = charts[chart];
  return <Chart />;
}
