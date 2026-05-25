import { sanityClient } from "./sanity";

// ── Types ────────────────────────────────────────────────────────────────────

export interface Project {
  _id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  heroImage: any;
  heroVideo?: string;
  liveUrl?: string;
  services: string[];
  industries?: string[];
  model?: string;
  challenge?: string;
  whatWeDid?: string[];
  recognition?: string[];
  images: Array<{
    _key?: string;
    asset: any;
    caption?: string;
    altText?: string;
  }>;
  galleryVideo?: string;
  credits?: Array<{
    _key?: string;
    role: string;
    names: string[];
  }>;
  featured: boolean;
  publishedAt: string;
}

export interface Review {
  _id: string;
  clientName: string;
  clientRole: string;
  company: string;
  reviewText: string;
  rating: number;
  avatar?: any;
}

export interface SiteSettings {
  _id: string;
  title: string;
  tagline: string;
  description: string;
  logo?: any;
  socialLinks?: {
    linkedin?: string;
    dribbble?: string;
    behance?: string;
    fiverr?: string;
  };
}

// ── GROQ fragment ─────────────────────────────────────────────────────────────
// coalesce() handles backward-compat: old projects used different field names.

const projectFields = `
  _id,
  title,
  "slug": slug.current,
  "tagline":     coalesce(tagline, shortDescription, ""),
  "description": coalesce(description, fullDescription, shortDescription, ""),
  "heroImage":   coalesce(heroImage, thumbnail),
  heroVideo,
  liveUrl,
  "services":   coalesce(services,   select(defined(category)  => [category],  [])),
  "industries": coalesce(industries, select(defined(industry)  => [industry],  [])),
  model,
  challenge,
  whatWeDid,
  recognition,
  images[] {
    ...,
    "altText": coalesce(altText, caption, "")
  },
  galleryVideo,
  credits[] { role, names },
  featured,
  publishedAt
`;

// ── Queries ───────────────────────────────────────────────────────────────────

export async function getAllProjects(): Promise<Project[]> {
  return sanityClient.fetch(
    `*[_type == "project"] | order(featured desc, publishedAt desc) { ${projectFields} }`
  );
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return sanityClient.fetch(
    `*[_type == "project" && slug.current == $slug][0] { ${projectFields} }`,
    { slug }
  );
}

export async function getAllReviews(): Promise<Review[]> {
  return sanityClient.fetch(
    `*[_type == "review"] | order(_createdAt desc) {
      _id, clientName, clientRole, company, reviewText, rating, avatar
    }`
  );
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return sanityClient.fetch(
    `*[_type == "siteSettings"][0] {
      _id, title, tagline, description, logo, socialLinks
    }`
  );
}
