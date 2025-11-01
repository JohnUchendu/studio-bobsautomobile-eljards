// app/schemaTypes/businessConsultingHero.ts
import { defineType, defineField } from "sanity";

export const businessConsultingHero = defineType({
  name: "businessConsultingHero",
  title: "Consulting Service Hero",
  type: "document",
  fields: [
    defineField({
      name: "slides",
      title: "Hero Slides",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Background Image",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "buttonText",
              title: "Button Text",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "buttonLink",
              title: "Button Link",
              type: "string",
              description: "e.g. /contact",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "title",
              media: "image",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: "autoRotateInterval",
      title: "Auto-Rotate Interval (seconds)",
      type: "number",
      initialValue: 15,
      validation: (Rule) => Rule.min(5).max(60),
    }),
  ],
  preview: {
    select: {
      title: "slides.0.title",
      subtitle: "slides.length + ' slides'",
    },
  },
});