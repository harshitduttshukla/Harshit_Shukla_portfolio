import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Lowercases ordinary words for use mid-sentence while keeping acronyms and
 * brand casing: "AI App Development" → "AI app development", "SaaS & MVP Development" → "SaaS & MVP development".
 */
export function sentenceCase(title: string): string {
  return title
    .split(" ")
    .map((word) =>
      word
        .split("-")
        .map((part) => ((part.match(/[A-Z]/g)?.length ?? 0) > 1 || part.includes(".") ? part : part.toLowerCase()))
        .join("-"),
    )
    .join(" ");
}
