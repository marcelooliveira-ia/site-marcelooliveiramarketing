import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  conteudos: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/conteudos' }),
    schema: z.object({
      titulo: z.string(),
      resumo: z.string(),
      tema: z.enum(['Marketing Digital', 'Tecnologia', 'Inteligência Artificial', 'Automação', 'Transformação digital']),
      data: z.coerce.date(),
    }),
  }),
};
