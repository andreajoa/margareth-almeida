"use client";

import { type MouseEvent, useState } from "react";
import {
  ArrowUpRight,
  BookBookmark,
  Brain,
  DeviceMobile,
  Newspaper,
  PuzzlePiece,
  SealCheck,
  Storefront,
} from "@phosphor-icons/react";
import {
  MARGARETH_PROJECTS,
  PRESS_ARTICLES,
  type MargarethProject,
  type ProjectCategory,
} from "@/data/margarethData";

function renderProjectVisual(project: MargarethProject) {
  if (project.cover) {
    return (
      <div className="project-cover-stage">
        <img
          src={project.cover}
          alt={`Capa real de ${project.name}`}
          width={320}
          height={400}
          loading="lazy"
        />
      </div>
    );
  }

  let IconComp = PuzzlePiece;
  if (project.id === "caa-neuro") IconComp = DeviceMobile;
  else if (project.id === "brinqueteando") IconComp = Storefront;
  else if (project.id === "neurotriagem") IconComp = Brain;
  else if (project.id === "colecao-apostilas") IconComp = BookBookmark;
  else if (project.id === "artigos-imprensa") IconComp = Newspaper;
  else if (project.id === "br-terapeutas") IconComp = SealCheck;

  return (
    <div
      className="project-emblem-stage"
      data-accent={project.accent}
      aria-hidden="true"
    >
      <div className="project-emblem-ring">
        <IconComp size={42} weight="duotone" />
      </div>
      <span className="project-emblem-caption">{project.badge}</span>
    </div>
  );
}

type FilterValue = "Todos" | ProjectCategory;

const FILTERS: FilterValue[] = [
  "Todos",
  "Ferramentas & Loja",
  "Livros & eBooks",
  "Materiais & Imprensa",
];

export function EcosystemShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("Todos");
  const [showAllPress, setShowAllPress] = useState(false);

  const handleCardTilt = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(
      2
    )}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
  };

  const handleCardReset = (e: MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "";
  };

  const visibleProjects =
    activeFilter === "Todos"
      ? MARGARETH_PROJECTS
      : MARGARETH_PROJECTS.filter((p) => p.category === activeFilter);

  const visibleArticles = showAllPress
    ? PRESS_ARTICLES
    : PRESS_ARTICLES.slice(0, 6);

  return (
    <section
      id="ecossistema"
      className="ecosystem-section"
      aria-labelledby="ecosystem-heading"
    >
      <div className="container">
        <div className="ecosystem-top">
          <div style={{ maxWidth: 680 }}>
            <h2 id="ecosystem-heading" className="section-h2">
              Autoridade construída em <em>12 projetos, livros e publicações</em>
            </h2>
            <p className="section-lead">
              Além do consultório presencial em Santos, Margareth desenvolve
              aplicativos gratuitos, livros infantis, guias para pais, brinquedos
              curados e artigos na imprensa nacional sobre neurodesenvolvimento.
            </p>
          </div>

          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filtrar projetos de Margareth Almeida"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`filter-tab${
                  activeFilter === filter ? " is-active" : ""
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
              className={`project-card${
                project.highlight ? " project-card--featured" : ""
              }`}
            >
              {renderProjectVisual(project)}

              <div className="project-body">
                <div className="project-meta-row">
                  <span
                    className="project-badge"
                    data-accent={project.accent}
                  >
                    {project.badge}
                  </span>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      opacity: 0.65,
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                <h3 className="project-title">{project.name}</h3>
                <p className="project-summary">{project.summary}</p>

                <span className="project-link-cta">
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="press-block">
          <div className="press-header">
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Newspaper
                size={28}
                weight="duotone"
                color="#BB4911"
                aria-hidden="true"
              />
              <div>
                <h3 className="press-title">
                  Artigos na Imprensa Nacional ({PRESS_ARTICLES.length})
                </h3>
                <p
                  style={{
                    margin: "2px 0 0",
                    fontSize: 14,
                    color: "var(--ink-soft)",
                  }}
                >
                  Publicações assinadas por Margareth Almeida em portais e
                  revistas sobre TEA, TDAH e neurodesenvolvimento.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setShowAllPress((prev) => !prev)}
            >
              {showAllPress
                ? "Mostrar menos artigos"
                : `Ver todos os ${PRESS_ARTICLES.length} artigos`}
            </button>
          </div>

          <div className="press-grid">
            {visibleArticles.map((article) => (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="press-card"
              >
                <div className="press-meta">
                  <span>{article.publisher}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.category}</span>
                </div>
                <p className="press-card-title">{article.title}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
