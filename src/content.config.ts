import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// UPCOMING EVENTS: shown on the homepage and /events until their date passes.
// Files live in src/content/events/
const eventsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),                  // First (or only) performance date. Used to decide when the event expires.
    time: z.string().optional(),     // e.g. "7:00 PM"
    location: z.string(),
    showtimes: z.array(z.object({    // Optional: use when an event has multiple dates/venues
      date: z.date(),
      time: z.string(),
      location: z.string(),
    })).optional(),
    image: z.string().startsWith('/uploads/').optional(),
    imageOrientation: z.enum(["landscape", "portrait"]).default("landscape"),
    summary: z.string(),
    registrationLink: z.string().url().optional(), // Ticket link. If blank, the card says "Tickets Coming Soon"
    draft: z.boolean().default(false),             // true = hidden from the site
  }),
});

// PAST PERFORMANCES: the archive shown on /concerts.
// Files live in src/content/concerts/
const concertsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/concerts' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),     // Optional custom URL, e.g. "spring-2026"
    date: z.date(),
    secondDate: z.date().optional(), // For two-night concerts
    speaker: z.string().optional(),  // Featured artist(s), shown as "Featuring:"
    series: z.string().optional(),
    location: z.string().optional(),
    image: z.string().startsWith('/uploads/').optional(),
    summary: z.string().optional(),
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  events: eventsCollection,
  concerts: concertsCollection,
};