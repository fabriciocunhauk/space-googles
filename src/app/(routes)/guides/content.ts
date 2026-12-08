// Original, fact-checked guides: the site's main source of unique content.
// Each guide lives in its own file under ./articles.
//
// Paragraphs and list items support inline links written as [label](href).
// Internal hrefs start with "/"; anything else opens in a new tab.
//
// Drafts (draft: true) are hidden everywhere: no page (404), not listed on
// /guides, not in the sitemap, and the GUIDES nav link only appears once at
// least one guide is published. A guide stays a draft until every number
// and date in it has been checked against the sources it lists. When you
// edit a published guide (e.g. to add your own sighting or photo), bump
// updatedAt.

import { howToSeeTheIss } from "./articles/how-to-see-the-iss-from-the-uk";
import { northernLights } from "./articles/northern-lights-from-the-uk";
import { planetsFromTheUk } from "./articles/planets-you-can-see-from-the-uk";
import { meteorShowers } from "./articles/meteor-showers-uk-guide";
import { starlinkTrains } from "./articles/starlink-trains-explained";
import { launchDelays } from "./articles/why-rocket-launches-get-delayed";
import { darkSkyPlaces } from "./articles/dark-sky-places-uk";

export type GuideLink = { label: string; href: string };

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date, e.g. "2026-12-08"
  updatedAt: string;
  draft: boolean;
  related: GuideLink[];
  // Where the facts were checked. Shown at the end of the guide.
  sources: GuideLink[];
  sections: GuideSection[];
};

export const GUIDES: Guide[] = [
  howToSeeTheIss,
  northernLights,
  planetsFromTheUk,
  meteorShowers,
  starlinkTrains,
  launchDelays,
  darkSkyPlaces,
];

export const PUBLISHED_GUIDES: Guide[] = GUIDES.filter((g) => !g.draft).sort(
  (a, b) => b.publishedAt.localeCompare(a.publishedAt)
);

export function formatGuideDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function readingMinutes(guide: Guide): number {
  const words = guide.sections
    .flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
