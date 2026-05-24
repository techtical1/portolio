import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemas";

export default defineConfig({
  name: "techtical-portfolio",
  title: "Techtical Solution — Portfolio CMS",

  // ⚠️ Replace with your actual Sanity project ID
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "igwgoz26",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Site Settings as singleton
            S.listItem()
              .title("Site Settings")
              .id("siteSettings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings"),
              ),
            S.divider(),
            // Projects
            S.documentTypeListItem("project").title("Projects"),
            // Reviews
            S.documentTypeListItem("review").title("Client Reviews"),
          ]),
    }),
  ],

  schema: {
    types: schemaTypes,
  },
});
