import { defineType, defineField } from 'sanity';

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({ name: 'description', type: 'text' }),
    defineField({ name: 'icon', type: 'string' }),
    defineField({
      name: 'services',
      type: 'array',
      // Codes must be unique within the family.
      validation: (r) =>
        r.custom((rows?: { code?: string }[]) => {
          const codes = (rows ?? []).map((x) => x.code).filter(Boolean);
          return new Set(codes).size === codes.length || 'Each service needs its own code';
        }),
      of: [{
        type: 'object',
        preview: { select: { title: 'title', subtitle: 'code' } },
        fields: [
          // Fixed code, e.g. DF-05 or MSS-07. Used for the card anchor on /services and by the
          // sector catalogues, so it must not change when services are reordered.
          defineField({
            name: 'code',
            type: 'string',
            description: 'Fixed service code, e.g. DF-05. Do not change it once published: sector pages link to it.',
            validation: (r) => r.required().regex(/^(DF|DI|MSS|MDF|DR)-\d{2}$/, { name: 'service code' }),
          }),
          defineField({ name: 'title', type: 'string' }),
          defineField({ name: 'description', type: 'text' }),
        ],
      }],
    }),
    defineField({ name: 'seoTitle', type: 'string' }),
    defineField({ name: 'seoDescription', type: 'text' }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
  ],
});
