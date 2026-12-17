import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { resourceCategories } from './data/site';

/** YYYY-MM, or YYYY alone when the month is not known. */
const month = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Use YYYY-MM or YYYY');

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(160),
      date: z.coerce.date(),
      role: z.string(),
      tags: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      cover: image().optional(),
      links: z
        .object({ live: z.url().optional(), repo: z.url().optional(), writeup: z.url().optional() })
        .default({}),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writing' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      /** Original URL, for on-site copies of Medium posts. */
      canonicalUrl: z.url().optional(),
      /** Link-out only: the post is listed but has no page here. */
      externalUrl: z.url().optional(),
      draft: z.boolean().default(false),
    }),
});

const talks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    event: z.string(),
    date: z.coerce.date(),
    /** How much of `date` is known. With 'year', write the date as YYYY-01-01. */
    datePrecision: z.enum(['day', 'month', 'year']).default('day'),
    location: z.string(),
    type: z.enum(['talk', 'workshop', 'panel', 'podcast', 'video']),
    abstract: z.string(),
    slides: z.url().optional(),
    video: z.url().optional(),
    featured: z.boolean().default(false),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),
    url: z.url(),
    category: z.enum(resourceCategories),
    description: z.string(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    orgUrl: z.url().optional(),
    start: month,
    /** Omit for a role that is still current. */
    end: month.optional(),
    summary: z.string().optional(),
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { work, writing, talks, resources, experience };
