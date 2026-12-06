import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob, file } from "astro/loaders";

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({ title: z.string(), summary: z.string() }),
});

const science = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/science" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    summary: z.string(),
    contact: z.string().optional(),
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
    group: z.enum(["leadership", "ec", "swg-chair", "member"]),
    bio: z.string().optional(),
    orcid: z.string().optional(),
    url: z.string().url().optional(),
  }),
});

const partners = defineCollection({
  loader: file("src/content/partners/institutions.yaml"),
  schema: z.object({
    name: z.string(),
    tier: z.enum(["founding", "collaborator"]),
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

export const collections = { pages, science, news, team, partners, timeline };
