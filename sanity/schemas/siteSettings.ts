import { defineType, defineField } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Site Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      initialValue: "Techtical Solution",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      initialValue: "UI/UX & Product Design Studio",
    }),
    defineField({
      name: "description",
      title: "Site Description",
      description: "Used for SEO and the hero section",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
    }),
    defineField({
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      fields: [
        { name: "linkedin", title: "LinkedIn", type: "url" },
        { name: "dribbble", title: "Dribbble", type: "url" },
        { name: "behance", title: "Behance", type: "url" },
        { name: "fiverr", title: "Fiverr", type: "url" },
      ],
    }),
  ],
  // Singleton — only one settings document
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
