"use client";

import { useState, useEffect, useRef } from "react";
import { urlFor } from "@/lib/sanity";
import type { Project } from "@/lib/queries";

interface ProjectGridProps {
  projects: Project[];
  categories: string[];
  industries: string[];
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
      style={{ transition: "transform 200ms ease", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
    >
      <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProjectGrid({ projects, categories, industries }: ProjectGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeIndustry, setActiveIndustry] = useState<string>("All");
  const [industryOpen, setIndustryOpen] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const cardRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIndustryOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  // Close dropdown on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIndustryOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const filtered = projects.filter((p) => {
    const catOk = activeCategory === "All" || (p.services ?? []).includes(activeCategory);
    const indOk = activeIndustry === "All" || (p.industries ?? []).includes(activeIndustry);
    return catOk && indOk;
  });

  // Scroll-triggered fade-in
  function observeCards() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.cardId;
            if (id) {
              setVisibleCards((prev) => new Set(Array.from(prev).concat(id)));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    cardRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return observer;
  }

  useEffect(() => {
    const observer = observeCards();
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered.length]);

  useEffect(() => {
    setVisibleCards(new Set());
    const t = setTimeout(() => {
      const observer = observeCards();
      return () => observer.disconnect();
    }, 60);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, activeIndustry]);

  const hasIndustryFilter = activeIndustry !== "All";

  return (
    <>
      {/* ── Filter bar ── */}
      <div className="filter-bar">
        {/* Category pills — left */}
        <div className="filter-pills">
          <button
            className={`filter-btn ${activeCategory === "All" ? "active" : ""}`}
            onClick={() => setActiveCategory("All")}
          >
            All Work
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

        {/* Industry dropdown — right (only if industries exist) */}
        {industries.length > 0 && (
          <div className="industry-filter" ref={dropdownRef}>
            <button
              className={`industry-btn${industryOpen ? " open" : ""}${hasIndustryFilter ? " has-selection" : ""}`}
              onClick={() => setIndustryOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={industryOpen}
            >
              {hasIndustryFilter ? activeIndustry : "Industry"}
              <ChevronDown open={industryOpen} />
            </button>

            <div
              className={`industry-dropdown-menu${industryOpen ? " open" : ""}`}
              role="listbox"
            >
              <button
                className={`industry-option${activeIndustry === "All" ? " active" : ""}`}
                onClick={() => { setActiveIndustry("All"); setIndustryOpen(false); }}
                role="option"
                aria-selected={activeIndustry === "All"}
              >
                All Industries
              </button>
              {industries.map((ind) => (
                <button
                  key={ind}
                  className={`industry-option${activeIndustry === ind ? " active" : ""}`}
                  onClick={() => { setActiveIndustry(ind); setIndustryOpen(false); }}
                  role="option"
                  aria-selected={activeIndustry === ind}
                >
                  {ind}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Grid ── */}
      {filtered.length > 0 ? (
        <div className="projects-grid">
          {filtered.map((project, index) => {
            const cardKey = `${project._id}-${activeCategory}-${activeIndustry}`;
            const staggerMs = (index % 2) * 90;
            const isVisible = visibleCards.has(cardKey);

            return (
              <a
                key={cardKey}
                href={`/project/${project.slug}`}
                className={`project-card fade-up${isVisible ? " is-visible" : ""}`}
                data-card-id={cardKey}
                style={{ "--stagger": `${staggerMs}ms` } as React.CSSProperties}
                ref={(el) => {
                  if (el) cardRefs.current.set(cardKey, el);
                  else cardRefs.current.delete(cardKey);
                }}
              >
                <div className="project-card-image">
                  {project.heroImage ? (
                    <img
                      src={urlFor(project.heroImage).width(960).quality(85).url()}
                      alt={project.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-card-placeholder">No preview</div>
                  )}
                </div>

                <div className="project-card-body">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.tagline}</p>
                  <div className="project-card-tags">
                    {(project.services ?? []).slice(0, 2).map((s) => (
                      <span key={s} className="project-card-tag">{s}</span>
                    ))}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No projects match these filters</h3>
          <p>Try a different category or industry.</p>
        </div>
      )}
    </>
  );
}
