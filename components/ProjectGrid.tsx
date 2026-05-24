"use client";

import { useState } from "react";
import { urlFor } from "@/lib/sanity";
import type { Project } from "@/lib/queries";

interface ProjectGridProps {
  projects: Project[];
  categories: string[];
}

export default function ProjectGrid({ projects, categories }: ProjectGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Filter tabs */}
      <div className="filter-bar">
        <button
          className={`filter-btn ${activeCategory === "All" ? "active" : ""}`}
          onClick={() => setActiveCategory("All")}
        >
          All Projects
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="projects-grid">
          {filtered.map((project) => (
            <a
              key={project._id}
              href={`/project/${project.slug}`}
              className="project-card"
            >
              <div className="project-card-image">
                {project.thumbnail ? (
                  <img
                    src={urlFor(project.thumbnail).width(800).quality(80).url()}
                    alt={project.title}
                    loading="lazy"
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-muted)",
                      fontSize: "0.8rem",
                    }}
                  >
                    No preview
                  </div>
                )}
              </div>
              <div className="project-card-body">
                <span className="project-card-category">
                  {project.category}
                </span>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.shortDescription}</p>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No projects in this category yet</h3>
          <p>Check back soon or explore other categories.</p>
        </div>
      )}
    </>
  );
}
