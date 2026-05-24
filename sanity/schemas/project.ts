import { defineType, defineField } from "sanity";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description",
      description: "Shown on the project card (1-2 lines)",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: "fullDescription",
      title: "Full Description",
      description: "Detailed description shown on the project detail page",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "category",
      title: "Category / Domain",
      type: "string",
      options: {
        list: [
          { title: "SaaS Dashboard", value: "SaaS Dashboard" },
          { title: "Mobile App", value: "Mobile App" },
          { title: "Web Application", value: "Web Application" },
          { title: "Shopify / E-Commerce", value: "Shopify / E-Commerce" },
          { title: "AI / ML Interface", value: "AI / ML Interface" },
          { title: "Brand & Identity", value: "Brand & Identity" },
          { title: "Landing Page", value: "Landing Page" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail Image",
      description: "Main preview image for the project card",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "images",
      title: "Project Detail Images",
      description: "All project screenshots/mockups for the detail page",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "caption",
              type: "string",
              title: "Caption",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "liveUrl",
      title: "Live Website URL",
      type: "url",
    }),
    defineField({
      name: "techStack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "clientName",
      title: "Client Name",
      type: "string",
    }),
    defineField({
      name: "clientReview",
      title: "Client Review / Testimonial",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "clientRole",
      title: "Client Role / Company",
      type: "string",
    }),
    defineField({
      name: "featured",
      title: "Featured Project",
      description: "Show this project prominently",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "thumbnail",
    },
  },
  orderings: [
    {
      title: "Published Date, New",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
});
