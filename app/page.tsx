import { getAllProjects, getSiteSettings } from "@/lib/queries";
import ProjectGrid from "@/components/ProjectGrid";

export const revalidate = 60;

export default async function HomePage() {
  const [projects, settings] = await Promise.all([
    getAllProjects(),
    getSiteSettings(),
  ]);

  const categories = Array.from(new Set(projects.flatMap((p) => p.services ?? [])));
  const industries = Array.from(
    new Set(projects.flatMap((p) => p.industries ?? []).filter(Boolean))
  );

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="site-container">
          <span className="hero-label">
            {settings?.tagline || "UI/UX & Product Design Studio"}
          </span>
          <h1>
            We design interfaces
            <br />
            that <em>actually ship</em>
          </h1>
          <p className="hero-description">
            {settings?.description ||
              "Handcrafted SaaS dashboards, AI interfaces, and mobile experiences — built in Figma, backed by real engineering thinking."}
          </p>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section id="projects" className="site-container">
        <div className="section-eyebrow">
          <span className="section-eyebrow-label">Selected Work</span>
        </div>
        <ProjectGrid projects={projects} categories={categories} industries={industries} />
      </section>
    </>
  );
}
