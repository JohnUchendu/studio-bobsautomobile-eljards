// app/schemaTypes/announcement.ts
import { defineType, defineField } from "sanity";

export const announcement = defineType({
  name: "announcement",
  title: "Announcement Banner",
  type: "document",
  fields: [
    defineField({
      name: "isActive",
      title: "Is Active?",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "title",
      title: "Announcement Text",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "link",
      title: "Link (optional)",
      type: "string",
      description: "e.g. /solar-deal",
    }),
    defineField({
      name: "linkText",
      title: "Link Text",
      type: "string",
      description: "e.g. Learn More",
    }),
    defineField({
      name: "backgroundColor",
      title: "Background Color",
      type: "string",
      initialValue: "#2563eb", // blue-600
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "isActive ? 'Active' : 'Inactive'",
    },
  },
});