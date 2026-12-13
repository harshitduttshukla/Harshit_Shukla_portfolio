import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Renders a content string with lightweight inline markup:
 *   [anchor text](/internal-path)  → <Link>
 *   [anchor text](https://…)       → external <a> (new tab)
 *   `code`                         → <code>
 * Content stays plain strings in src/content, so pages remain statically rendered.
 */
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`/g;

export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const [, label, href, code] = match;
    if (code !== undefined) {
      parts.push(<code key={index}>{code}</code>);
    } else if (href.startsWith("/")) {
      parts.push(<Link key={index} className="inline-link" href={href}>{label}</Link>);
    } else {
      parts.push(
        <a key={index} className="inline-link" href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      );
    }
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/** Plain-text version of a RichText string, for JSON-LD and reading-time counts. */
export function plainText(text: string): string {
  return text.replace(TOKEN, (_m, label, _href, code) => label ?? code ?? "");
}
