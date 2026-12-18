import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob, file } from "astro/loaders";

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({ title: z.string(), summary: z.string() }),
});

const science = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/science" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      summary: z.string(),
      art: z
        .enum([
          "multi-messenger",
          "cosmology",
          "massive-black-holes",
          "stellar-explosions",
          "galactic",
        ])
        .optional(),
      relatedPrograms: z
        .array(z.enum(["LEG", "FOOT", "SOLE", "DEEP", "TOO"]))
        .default([]),
      heroFigure: z
        .object({
          image: image(),
          alt: z.string(),
          caption: z.string(),
          number: z.string(),
        })
        .optional(),
      contact: z.string().optional(),
    }),
});

const survey = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/survey" }),
  schema: z.object({
    title: z.string(),
    code: z.enum(["LEG", "FOOT", "SOLE", "DEEP", "TOO"]),
    order: z.number(),
    shareOfTime: z.string().optional(),
    areaDeg2: z.string().optional(),
    cadence: z.string().optional(),
    filters: z.array(z.string()).default([]),
    summary: z.string(),
  }),
});

const publications = defineCollection({
  loader: file("src/content/publications/publications.yaml"),
  schema: z.object({
    title: z.string(),
    authorsShort: z.string(),
    authorsFull: z.string().optional(),
    year: z.number(),
    journal: z.string().optional(),
    doi: z.string().optional(),
    arxiv: z.string().optional(),
    ads: z.string().url().optional(),
    bibtex: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

const team = defineCollection({
  loader: file("src/content/team/people.yaml"),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    institution: z.string(),
    group: z.enum(["leadership", "ec", "cc", "swg-chair", "member"]),
    bio: z.string().optional(),
    orcid: z.string().optional(),
    url: z.string().url().optional(),
  }),
});

const partners = defineCollection({
  loader: file("src/content/partners/institutions.yaml"),
  schema: z.object({
    name: z.string(),
    tier: z.enum(["founding", "collaborator", "new-member"]),
    country: z.string(),
    url: z.string().url().optional(),
  }),
});

const timeline = defineCollection({
  loader: file("src/content/timeline/milestones.yaml"),
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}$/),
    title: z.string(),
    detail: z.string().optional(),
    status: z.enum(["done", "planned"]),
    order: z.number(),
  }),
});

export const collections = {
  pages,
  science,
  survey,
  news,
  team,
  partners,
  timeline,
  publications,
};
