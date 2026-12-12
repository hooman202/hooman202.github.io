/* Reads src/content/site.yaml and shares small helpers used by several pages. */
import { parse } from "yaml";
import { z } from "astro/zod";
import type { CollectionEntry } from "astro:content";
import raw from "../content/site.yaml?raw";

const optionalUrl = z.url().nullish().transform((value) => value ?? undefined);

const schema = z.object({
  name: z.string(),
  suffix: z.string().optional(),
  role: z.string(),
  affiliation: z.string(),
  tagline: z.array(z.string()).default([]),
  headline: z.string().optional(),
  description: z.string(),
  authorName: z.string(),
  email: z.email(),
  links: z.object({ scholar: optionalUrl, github: optionalUrl, linkedin: optionalUrl }),
  cv: z.object({ file: z.string(), updated: z.string() }),
});

export const site = schema.parse(parse(raw));

export const nav = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research/" },
  { label: "Projects", href: "/projects/" },
  { label: "Publications", href: "/publications/" },
  { label: "People", href: "/people/" },
  { label: "Teaching", href: "/teaching/" },
  { label: "CV", href: "/cv/" },
];

type Publication = CollectionEntry<"publications">;

/** Newest first; within a year, the higher `order` comes first. */
export const sortPublications = (list: Publication[]) =>
  [...list].sort((a, b) => b.data.year - a.data.year || b.data.order - a.data.order);

/** Headings for the Publications page, in display order. */
export const publicationGroups = [
  { key: "journal", label: "Journal articles" },
  { key: "conference", label: "Conference papers" },
  { key: "extended-abstract", label: "Extended abstracts" },
  { key: "workshop", label: "Workshop papers" },
  { key: "preprint", label: "Preprints" },
  { key: "under-review", label: "Under review" },
] as const;

/** Work under review is never listed among published papers, whatever its type. */
export const publicationGroup = (p: Publication) =>
  p.data.status === "under-review" ? "under-review" : p.data.type;

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-31" and "2026-12" become "Dec 2026"; "2026" stays "2026". */
export const formatNewsDate = (date: string) => {
  const [year, month] = date.split("-");
  return month ? `${months[Number(month) - 1]} ${year}` : year;
};

/** Newest first. A date with only a year sorts after the dated items of that year. */
export const sortNews = <T extends { data: { date: string } }>(list: T[]) =>
  [...list].sort((a, b) => b.data.date.localeCompare(a.data.date));

export const slug = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
