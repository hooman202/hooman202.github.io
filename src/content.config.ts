/*
  Describes every kind of content on the site and checks it when the site is built.
  If a content file has a typo or a missing field, the build stops and names the file and the field.
  You do not need to edit this file to add content; edit the files in src/content/ instead.
*/
import { defineCollection, reference } from "astro:content";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";
import { parse } from "yaml";

/** One Markdown file per entry. Files whose name starts with "_" (the templates) are ignored. */
const markdownFolder = (folder: string) =>
  glob({ base: `./src/content/${folder}`, pattern: ["*.md", "!_*.md"] });

/** A YAML file holding a list. `key` picks one list out of a file that holds several. */
const yamlList = (path: string, key?: string) =>
  file(`src/content/${path}`, {
    parser: (text) => {
      const data = parse(text);
      const items: Record<string, unknown>[] = (key ? data?.[key] : data) ?? [];
      return items.map((item, index) => ({ id: String(index + 1).padStart(3, "0"), ...item }));
    },
  });

/** A date written as 2026, 2026-12 or 2026-12-31. */
const partialDate = z
  .union([z.string(), z.number()])
  .transform(String)
  .refine((value) => /^\d{4}(-\d{2}(-\d{2})?)?$/.test(value), {
    message: "Write dates as 2026, 2026-12 or 2026-12-31",
  });

const publications = defineCollection({
  loader: markdownFolder("publications"),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      authors: z.array(z.string()).min(1),
      venue: z.string(),
      venueFull: z.string().optional(),
      year: z.number().int(),
      order: z.number().default(0),
      type: z.enum(["journal", "conference", "extended-abstract", "workshop", "preprint"]).default("conference"),
      status: z.enum(["published", "accepted", "under-review"]).default("published"),
      areas: z.array(z.string()).default([]),
      award: z.string().optional(),
      note: z.string().optional(),
      image: image().optional(),
      imageFit: z.enum(["cover", "contain"]).default("cover"),
      doi: z.string().optional(),
      pdf: z.string().optional(),
      video: z.url().optional(),
      bibtex: z.string().optional(),
    }),
});

const research = defineCollection({
  loader: markdownFolder("research"),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number().default(0),
      example: z.string().optional(),
      icon: z.enum(["users-three", "brain", "student", "robot", "eye", "chats-circle", "sparkle", "cpu", "flask", "path"]).default("robot"),
      image: image().optional(),
      publications: z.array(reference("publications")).default([]),
    }),
});

const projects = defineCollection({
  loader: markdownFolder("projects"),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number().default(0),
      summary: z.string(),
      status: z.string().optional(),
      question: z.string().optional(),
      approach: z.string().optional(),
      image: image().optional(),
      video: z.url().optional(),
      collaborators: z.array(z.string()).default([]),
      publications: z.array(reference("publications")).default([]),
    }),
});

const people = defineCollection({
  loader: markdownFolder("people"),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      group: z.enum(["current", "alumni"]).default("current"),
      order: z.number().default(0),
      photo: image().optional(),
      link: z.url().optional(),
    }),
});

const pages = defineCollection({
  loader: markdownFolder("pages"),
  schema: z.object({
    title: z.string(),
    intro: z.string().optional(),
  }),
});

const news = defineCollection({
  loader: yamlList("news.yaml"),
  schema: z.object({
    date: partialDate,
    text: z.string(),
    link: z.string().optional(),
  }),
});

const teaching = defineCollection({
  loader: yamlList("teaching.yaml"),
  schema: z.object({
    term: z.string(),
    course: z.string(),
    code: z.string().optional(),
    role: z.string(),
    institution: z.string(),
  }),
});

const awards = defineCollection({
  loader: yamlList("awards.yaml"),
  schema: z.object({
    year: z.number().int(),
    title: z.string(),
    from: z.string().optional(),
  }),
});

const press = defineCollection({
  loader: yamlList("press.yaml"),
  schema: z.object({
    outlet: z.string(),
    title: z.string(),
    url: z.url().optional(),
  }),
});

const experience = defineCollection({
  loader: yamlList("cv.yaml", "experience"),
  schema: z.object({
    role: z.string(),
    place: z.string(),
    dates: z.string(),
  }),
});

const education = defineCollection({
  loader: yamlList("cv.yaml", "education"),
  schema: z.object({
    degree: z.string(),
    place: z.string(),
    date: z.string(),
    details: z.array(z.string()).default([]),
  }),
});

export const collections = {
  publications, research, projects, people, pages, news, teaching, awards, press, experience, education,
};
