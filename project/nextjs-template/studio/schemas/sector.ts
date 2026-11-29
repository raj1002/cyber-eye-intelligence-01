import { defineType, defineField } from 'sanity';

export const sector = defineType({
  name: 'sector',
  title: 'Sector',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({ name: 'description', type: 'text', description: 'Intro under the headline.' }),
    defineField({ name: 'code', type: 'string', description: 'Sector code shown on the page, e.g. S/05.' }),
    defineField({ name: 'headline', type: 'string', description: 'Green second line of the page heading. Defaults to "Forensics that holds."' }),
    defineField({
      name: 'whatWeDo',
      title: 'What we do for you',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Services listed in the "What we do for you" block. No prices or deal sizes.',
    }),
    defineField({ name: 'aiThreats', title: 'AI threats we handle', type: 'text', rows: 2 }),
    defineField({ name: 'engage', title: 'How to engage us', type: 'string' }),
    defineField({ name: 'seoTitle', type: 'string' }),
    defineField({ name: 'seoDescription', type: 'text' }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
  ],
});
