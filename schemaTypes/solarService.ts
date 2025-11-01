// app/schemaTypes/solarService.ts
import { defineType, defineField } from "sanity";

export const solarService = defineType({
  name: "solarService",
  title: "Solar Service Page",
  type: "document",
  fields: [
    // === Header ===
    defineField({
      name: "headerTitle",
      title: "Header Title",
      type: "string",
      initialValue: "Power Your Future with Solar Energy",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headerDescription",
      title: "Header Description",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),

    // === Why Solar ===
    defineField({
      name: "whyTitle",
      title: "Why Solar Section Title",
      type: "string",
      initialValue: "Why Choose Solar with Eljards?",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whySubtitle",
      title: "Why Solar Subtitle",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "whyItems",
      title: "Why Solar Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "icon",
              title: "Icon (Lucide name)",
              type: "string",
              options: {
                list: [
                  { title: "Sun", value: "Sun" },
                  { title: "Zap", value: "Zap" },
                  { title: "Leaf", value: "Leaf" },
                ],
              },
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
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "title",
              subtitle: "description",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(6),
    }),

    // === CTA ===
    defineField({
      name: "ctaTitle",
      title: "CTA Title",
      type: "string",
      initialValue: "Join the Solar Movement",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ctaDescription",
      title: "CTA Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "partnerLogos",
      title: "Partner Logos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
            }),
          ],
        },
      ],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "ctaButtonText",
      title: "CTA Button Text",
      type: "string",
      initialValue: "Get Started",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "ctaButtonLink",
      title: "CTA Button Link",
      type: "string",
      initialValue: "/contact",
      validation: (Rule) => Rule.required(),
    }),

    // === FAQ ===
    defineField({
      name: "faqTitle",
      title: "FAQ Title",
      type: "string",
      initialValue: "Frequently Asked Questions",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "faqItems",
      title: "FAQ Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "question",
              subtitle: "answer",
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(10),
    }),
  ],
  preview: {
    select: {
      title: "headerTitle",
    },
  },
});