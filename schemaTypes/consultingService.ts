// app/schemaTypes/consultingService.ts
import { defineType, defineField } from "sanity";

export const consultingService = defineType({
  name: "consultingService",
  title: "Consulting Service Page",
  type: "document",
  fields: [
    // === Header ===
    defineField({
      name: "headerTitle",
      title: "Header Title",
      type: "string",
      initialValue: "Turning Great Ideas into Lasting Success",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headerDescription",
      title: "Header Description",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),

    // === What We Deliver ===
    defineField({
      name: "deliverTitle",
      title: "Deliver Section Title",
      type: "string",
      initialValue: "What We Deliver",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "deliverItems",
      title: "Deliver Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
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
      initialValue: "Let’s Build Your Legacy",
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