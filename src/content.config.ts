import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// The notes are written and reviewed elsewhere and arrive here already published
const notas = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/notas" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    serie: z.string(),
    numero: z.string(),
    datos: z.string().optional(),
    codigo: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notas };
