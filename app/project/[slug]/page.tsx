import { getProjectBySlug, getAllProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const revalidate = 60;

// Generate static paths for all projects
export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

// Dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Techtical Solution`,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="detail-page site-container">
      {/* Back link */}
      <a href="/" className="detail-back">
        ← Back to all projects
      </a>

      {/* Header */}
      <div className="detail-header">
        <span className="detail-category">{project.category}</span>
        <h1 className="detail-title">{project.title}</h1>
        <p className="detail-description">
          {project.fullDescription || project.shortDescription}
        </p>
      </div>

      {/* Meta info */}
      <div className="detail-meta">
        {project.clientName && (
          <div className="detail-meta-item">
            <label>Client</label>
            <span>{project.clientName}</span>
          </div>
        )}
        <div className="detail-meta-item">
          <label>Domain</label>
          <span>{project.category}</span>
        </div>
        {project.publishedAt && (
          <div className="detail-meta-item">
            <label>Year</label>
            <span>{new Date(project.publishedAt).getFullYear()}</span>
          </div>
        )}
        {project.techStack && project.techStack.length > 0 && (
          <div className="detail-meta-item">
            <label>Tech Stack</label>
            <div className="detail-tech-stack">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Live site CTA */}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="detail-cta"
        >
          Visit Live Site ↗
        </a>
      )}

      {/* Project images gallery */}
      {project.images && project.images.length > 0 && (
        <div className="detail-images" style={{ marginTop: "3rem" }}>
          {project.images.map((image: any, index: number) => (
            <div key={index} className="detail-image-wrapper">
              <img
                src={urlFor(image).width(1400).quality(85).url()}
                alt={image.caption || `${project.title} — Image ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
              />
              {image.caption && (
                <p className="detail-image-caption">{image.caption}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Client review on this project */}
      {project.clientReview && (
        <div className="detail-review-block">
          <div className="review-stars">★ ★ ★ ★ ★</div>
          <p className="review-text">"{project.clientReview}"</p>
          <div className="review-author">
            <div className="review-avatar">
              {project.clientName?.charAt(0) || "C"}
            </div>
            <div className="review-author-info">
              <h4>{project.clientName || "Client"}</h4>
              {project.clientRole && <p>{project.clientRole}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
