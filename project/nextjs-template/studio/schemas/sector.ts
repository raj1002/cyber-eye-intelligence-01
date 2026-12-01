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
    // "Services for [sector]" catalogue (Sector Services Pages brief, Dec 2026).
    defineField({ name: 'catalogueTitle', title: 'Catalogue heading', type: 'string', description: 'e.g. "Services for banks, NBFCs and insurers".' }),
    defineField({ name: 'catalogueIntro', title: 'Catalogue intro', type: 'text', rows: 2, description: 'Also used as the page meta description.' }),
    defineField({
      name: 'catalogue',
      title: 'Services for this sector',
      description: 'In display order within each group; AI services are always shown first. Names and links come from /services by code.',
      type: 'array',
      of: [{
        type: 'object',
        preview: { select: { title: 'code', subtitle: 'line' } },
        fields: [
          defineField({
            name: 'code',
            type: 'string',
            description: 'Service code as on /services (DF-05, MSS-07), a DF-09 section ("DF-09 · AI/01", "DF-09 · Retainer"), or "Academy".',
            validation: (r) => r.required(),
          }),
          defineField({ name: 'group', type: 'string', options: { list: [{ title: 'AI services', value: 'ai' }, { title: 'Core services', value: 'core' }], layout: 'radio' }, validation: (r) => r.required() }),
          defineField({ name: 'line', title: 'Card line for this sector', type: 'text', rows: 2, validation: (r) => r.required() }),
          defineField({ name: 'name', type: 'string', description: 'Academy entries only: the name to show.' }),
          defineField({ name: 'href', title: 'Link', type: 'string', description: 'Academy entries only, e.g. /training#audience-police.' }),
        ],
      }],
    }),
    defineField({ name: 'howToWork', title: 'How to work with us', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'offerTitle', title: 'Engagement offer heading', type: 'string', description: 'e.g. "Start with a free look".' }),
    defineField({
      name: 'offers',
      title: 'Engagement offers',
      type: 'array',
      of: [{
        type: 'object',
        preview: { select: { title: 'text', subtitle: 'type' } },
        fields: [
          defineField({ name: 'text', type: 'string', validation: (r) => r.required() }),
          defineField({ name: 'type', title: 'Contact case type', type: 'string', description: 'e.g. scoping-call, evidence-review, free-session, plan-review, assessment, pilot.', validation: (r) => r.required() }),
        ],
      }],
    }),
    // Replaced by the catalogue above and no longer shown; kept so no content is lost.
    defineField({
      name: 'whatWeDo',
      title: 'What we do for you (no longer shown)',
      type: 'array',
      of: [{ type: 'string' }],
      deprecated: { reason: 'Replaced by "Services for this sector".' },
      readOnly: true,
      hidden: ({ value }) => value === undefined,
    }),
    defineField({ name: 'aiThreats', title: 'AI threats we handle (no longer shown)', type: 'text', rows: 2, deprecated: { reason: 'Replaced by the AI services group.' }, readOnly: true, hidden: ({ value }) => value === undefined }),
    defineField({ name: 'engage', title: 'How to engage us (no longer shown)', type: 'string', deprecated: { reason: 'Replaced by "How to work with us".' }, readOnly: true, hidden: ({ value }) => value === undefined }),
    defineField({ name: 'seoTitle', type: 'string' }),
    defineField({ name: 'seoDescription', type: 'text' }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
  ],
});
