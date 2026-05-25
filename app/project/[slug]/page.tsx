import { getProjectBySlug, getAllProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Project } from "@/lib/queries";

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Techtical Solution`,
    description: project.tagline,
  };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function getEmbedUrl(url: string): string {
  const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/\s]+)/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0&modestbranding=1`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?dnt=1`;
  return url;
}

function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M2 11L11 2M11 2H5M11 2v6" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(params.slug),
    getAllProjects(),
  ]);

  if (!project) notFound();

  const idx = allProjects.findIndex((p) => p.slug === params.slug);
  const nextProject: Project | null =
    allProjects.length > 1
      ? allProjects[(idx + 1) % allProjects.length]
      : null;

  const hasProcess =
    project.challenge ||
    (project.whatWeDid && project.whatWeDid.length > 0) ||
    (project.recognition && project.recognition.length > 0);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="dp-hero">
        {project.heroVideo ? (
          <iframe
            className="dp-hero-video"
            src={getEmbedUrl(project.heroVideo)}
            title={`${project.title} — video`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : project.heroImage ? (
          <img
            src={urlFor(project.heroImage).width(2400).quality(90).url()}
            alt={project.title}
            loading="eager"
          />
        ) : null}
      </section>

      {/* ── Back link ────────────────────────────────────────────────────── */}
      <div className="dp-back site-container">
        <a href="/" className="dp-back-link">← Back to all work</a>
      </div>

      {/* ── Intro: title + description LEFT | sidebar RIGHT ──────────────── */}
      <section className="dp-intro site-container">
        <div className="dp-intro-main">
          <h1 className="dp-title">{project.title}</h1>
          <p className="dp-tagline">{project.tagline}</p>
          <p className="dp-description">{project.description}</p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dp-cta"
            >
              Visit Website <ExternalIcon />
            </a>
          )}
        </div>

        <aside className="dp-sidebar">
          {/* Services — always shown */}
          <div className="dp-sidebar-group">
            <span className="dp-sidebar-label">Services</span>
            <ul className="dp-sidebar-list">
              {(project.services ?? []).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Industries — conditional */}
          {project.industries && project.industries.length > 0 && (
            <div className="dp-sidebar-group">
              <span className="dp-sidebar-label">Industries</span>
              <ul className="dp-sidebar-list">
                {project.industries.map((ind) => (
                  <li key={ind}>{ind}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Model — conditional */}
          {project.model && (
            <div className="dp-sidebar-group">
              <span className="dp-sidebar-label">Model</span>
              <span className="dp-sidebar-value">{project.model}</span>
            </div>
          )}
        </aside>
      </section>

      {/* ── Challenge & Process ───────────────────────────────────────────── */}
      {hasProcess && (
        <section className="dp-process site-container">
          {project.challenge && (
            <div className="dp-process-block">
              <span className="dp-section-label">Challenge</span>
              <p className="dp-process-text">{project.challenge}</p>
            </div>
          )}

          {project.whatWeDid && project.whatWeDid.length > 0 && (
            <div className="dp-process-block">
              <span className="dp-section-label">What we did</span>
              <ul className="dp-process-list">
                {project.whatWeDid.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {project.recognition && project.recognition.length > 0 && (
            <div className="dp-process-block">
              <span className="dp-section-label">Recognition</span>
              <div className="dp-recognition-list">
                {project.recognition.map((award, i) => (
                  <span key={i} className="dp-recognition-item">★ {award}</span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ── Image Gallery ─────────────────────────────────────────────────── */}
      {project.images && project.images.length > 0 && (
        <section className="dp-gallery site-container">
          {/* Gallery video at the top (if any) */}
          {project.galleryVideo && (
            <div className="dp-gallery-video">
              <iframe
                src={getEmbedUrl(project.galleryVideo)}
                title="Project video"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          )}

          {project.images.map((image: any, i: number) => (
            <figure key={image._key ?? i} className="dp-gallery-item">
              <div className="dp-gallery-img">
                <img
                  src={urlFor(image).width(1600).quality(88).url()}
                  alt={image.altText || image.caption || `${project.title} — ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
              {image.caption && (
                <figcaption className="dp-gallery-caption">{image.caption}</figcaption>
              )}
            </figure>
          ))}
        </section>
      )}

      {/* ── Credits ───────────────────────────────────────────────────────── */}
      {project.credits && project.credits.length > 0 && (
        <section className="dp-credits site-container">
          <span className="dp-section-label">Credits</span>
          <div className="dp-credits-grid">
            {project.credits.map((c, i) => (
              <div key={c._key ?? i} className="dp-credit-row">
                <span className="dp-credit-role">{c.role}</span>
                <span className="dp-credit-names">
                  {(c.names ?? []).join(", ")}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Next Project ──────────────────────────────────────────────────── */}
      {nextProject && (
        <section className="dp-next">
          <div className="dp-next-inner">
            <span className="dp-next-eyebrow">Next project</span>
            <a href={`/project/${nextProject.slug}`} className="dp-next-card">
              {nextProject.heroImage && (
                <img
                  src={urlFor(nextProject.heroImage).width(1800).quality(80).url()}
                  alt={nextProject.title}
                  loading="lazy"
                />
              )}
              <div className="dp-next-info">
                <span className="dp-next-project-label">Up next</span>
                <h3 className="dp-next-project-title">{nextProject.title}</h3>
                <span className="dp-next-arrow"><ArrowRight /></span>
              </div>
            </a>
          </div>
        </section>
      )}
    </>
  );
}
