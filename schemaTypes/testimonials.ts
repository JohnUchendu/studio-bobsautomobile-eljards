// app/schemaTypes/testimonials.ts
import { defineType, defineField } from "sanity";

export const testimonials = defineType({
  name: "testimonials",
  title: "Testimonials Section",
  type: "document",
  fields: [
    defineField({
      name: "sectionTitle",
      title: "Section Title",
      type: "string",
      initialValue: "What Our Clients Say",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "items",
      title: "Testimonials",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "quote",
              title: "Quote",
              type: "text",
              rows: 4,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "company",
              title: "Client Name & Location",
              type: "string",
              description: "e.g. Michael A., Lagos",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "company",
              subtitle: "quote",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(12),
    }),
  ],
  preview: {
    select: {
      title: "sectionTitle",
      subtitle: "items.length + ' testimonials'",
    },
  },
});