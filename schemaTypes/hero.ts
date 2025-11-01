// studio-bobsautomobile-old-eljards-new/schemaTypes/hero.ts
import {defineField, defineType} from 'sanity'

export const hero = defineType({
  name: 'hero',
  title: 'Hero Slide',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: r => r.required()}),
    defineField({name: 'description', type: 'text', rows: 3, validation: r => r.required()}),
    defineField({name: 'buttonText', type: 'string', validation: r => r.required()}),
    defineField({name: 'link', type: 'string', validation: r => r.required()}),
    defineField({
      name: 'image',
      title: 'Background Image (fallback)',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'video',
      title: 'Background Video (optional)',
      type: 'file',
      options: {accept: 'video/mp4,video/webm'},
    }),
    defineField({
      name: 'order',
      type: 'number',
      validation: r => r.integer().min(0),
    }),
  ],
  preview: {select: {title: 'title', media: 'image'}},
})