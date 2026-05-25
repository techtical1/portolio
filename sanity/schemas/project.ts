import { defineType, defineField } from "sanity";

export default defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "hero",     title: "01 — Hero",                default: true },
    { name: "overview", title: "02 — Overview" },
    { name: "meta",     title: "03 — Meta Sidebar" },
    { name: "process",  title: "04 — Challenge & Process" },
    { name: "gallery",  title: "05 — Image Gallery" },
    { name: "credits",  title: "06 — Credits" },
    { name: "settings", title: "⚙ Settings" },
  ],
  fields: [
    // ── SETTINGS ──────────────────────────────────────────────────────────────
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      group: "settings",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured Project",
      description: "Pin this project to the top of the grid.",
      type: "boolean",
      group: "settings",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      description: "Controls sort order. Newer = higher.",
      type: "datetime",
      group: "settings",
      initialValue: () => new Date().toISOString(),
    }),

    // ── 01 HERO ───────────────────────────────────────────────────────────────
    defineField({
      name: "title",
      title: "Project Title",
      description: "Main heading — shown on card and at the top of the detail page.",
      type: "string",
      group: "hero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      description: 'One-line summary shown on the card and as subtitle on the detail page. Max ~80 chars. e.g. "AI voice agents for streamlined medical practices".',
      type: "string",
      group: "hero",
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image",
      description: "Full-width billboard shot. Recommended 2400×1350 px (16:9). This is the single most important image.",
      type: "image",
      options: { hotspot: true },
      group: "hero",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroVideo",
      title: "Hero Video URL",
      description: "YouTube or Vimeo URL. If provided → renders as embedded player above the hero image. If empty → hero image fills the stage.",
      type: "url",
      group: "hero",
    }),

    // ── 02 OVERVIEW ───────────────────────────────────────────────────────────
    defineField({
      name: "description",
      title: "Project Description",
      description: "2–4 sentence summary. Appears below the hero on the detail page.",
      type: "text",
      rows: 5,
      group: "overview",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "liveUrl",
      title: "Live Website URL",
      description: '"Visit website" CTA button. If provided → shows button. If empty → hides button entirely.',
      type: "url",
      group: "overview",
    }),

    // ── 03 META SIDEBAR ───────────────────────────────────────────────────────
    defineField({
      name: "services",
      title: "Services",
      description: 'Required. Array of service tags. e.g. ["Web Design", "Brand Identity", "Motion Design"]. Minimum 1.',
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "meta",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "industries",
      title: "Industries",
      description: 'Optional. e.g. ["Healthcare", "SaaS & Technology"]. If empty → hides the Industries label and list entirely.',
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "meta",
    }),
    defineField({
      name: "model",
      title: "Engagement Model",
      description: 'Optional. e.g. "Fixed Price", "Retainer". If empty → hides entirely.',
      type: "string",
      options: {
        list: [
          { title: "Fixed Price",     value: "Fixed Price" },
          { title: "Time & Material", value: "Time & Material" },
          { title: "Retainer",        value: "Retainer" },
          { title: "Project-Based",   value: "Project-Based" },
        ],
      },
      group: "meta",
    }),

    // ── 04 CHALLENGE & PROCESS ────────────────────────────────────────────────
    defineField({
      name: "challenge",
      title: "Challenge",
      description: "Optional. The problem statement, 2–3 sentences. If empty → hides the Challenge section entirely.",
      type: "text",
      rows: 4,
      group: "process",
    }),
    defineField({
      name: "whatWeDid",
      title: "What We Did",
      description: "Optional. Bullet list of deliverables/actions. If empty → hides entirely.",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "process",

    }),
    defineField({
      name: "recognition",
      title: "Recognition",
      description: 'Optional. Awards/mentions. e.g. ["Awwwards SOTD", "CSS Design Awards"]. If empty → hides entirely.',
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "process",

    }),

    // ── 05 IMAGE GALLERY ──────────────────────────────────────────────────────
    defineField({
      name: "images",
      title: "Gallery Images",
      description: "Required. Minimum 3 recommended. Each image renders full-width, stacked vertically.",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "altText",
              title: "Alt Text",
              type: "string",
              description: "Required for accessibility.",
            },
            {
              name: "caption",
              title: "Caption",
              type: "string",
              description: "Optional caption shown below the image.",
            },
          ],
        },
      ],
      group: "gallery",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "galleryVideo",
      title: "Gallery Video URL",
      description: "Optional. YouTube or Vimeo URL. Renders as autoplay muted loop at the top of the gallery. If empty → images only.",
      type: "url",
      group: "gallery",
    }),

    // ── 06 CREDITS ────────────────────────────────────────────────────────────
    defineField({
      name: "credits",
      title: "Team Credits",
      description: "Optional. Array of {role, names[]}. If empty → hides the Credits block entirely.",
      type: "array",
      of: [
        {
          type: "object",
          name: "creditEntry",
          title: "Credit",
          fields: [
            defineField({
              name: "role",
              title: "Role",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "names",
              title: "Names",
              type: "array",
              of: [{ type: "string" }],
              options: { layout: "tags" },
              validation: (Rule) => Rule.required().min(1),
            }),
          ],
          preview: {
            select: { title: "role", subtitle: "names" },
            prepare({ title, subtitle }: { title: string; subtitle: string[] }) {
              return {
                title,
                subtitle: Array.isArray(subtitle) ? subtitle.join(", ") : subtitle,
              };
            },
          },
        },
      ],
      group: "credits",
    }),
  ],

  preview: {
    select: {
      title:            "title",
      tagline:          "tagline",
      shortDescription: "shortDescription",
      heroImage:        "heroImage",
      thumbnail:        "thumbnail",
    },
    prepare({ title, tagline, shortDescription, heroImage, thumbnail }: any) {
      return {
        title,
        subtitle: tagline || shortDescription,
        media:    heroImage || thumbnail,
      };
    },
  },

  orderings: [
    {
      title: "Published Date, Newest First",
      name:  "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
});
