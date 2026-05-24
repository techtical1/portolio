import { sanityClient } from "./sanity";

// Types
export interface Project {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  thumbnail: any;
  images: any[];
  liveUrl?: string;
  techStack: string[];
  clientName?: string;
  clientReview?: string;
  clientRole?: string;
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

// Queries
const projectFields = `
  _id,
  title,
  "slug": slug.current,
  shortDescription,
  fullDescription,
  category,
  thumbnail,
  images,
  liveUrl,
  techStack,
  clientName,
  clientReview,
  clientRole,
  featured,
  publishedAt
`;

export async function getAllProjects(): Promise<Project[]> {
  return sanityClient.fetch(
    `*[_type == "project"] | order(publishedAt desc) { ${projectFields} }`
  );
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return sanityClient.fetch(
    `*[_type == "project" && featured == true] | order(publishedAt desc) { ${projectFields} }`
  );
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return sanityClient.fetch(
    `*[_type == "project" && slug.current == $slug][0] { ${projectFields} }`,
    { slug }
  );
}

export async function getCategories(): Promise<string[]> {
  return sanityClient.fetch(
    `array::unique(*[_type == "project"].category)`
  );
}

export async function getProjectsByCategory(category: string): Promise<Project[]> {
  return sanityClient.fetch(
    `*[_type == "project" && category == $category] | order(publishedAt desc) { ${projectFields} }`,
    { category }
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
