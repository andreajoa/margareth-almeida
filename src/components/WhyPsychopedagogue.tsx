"use client";

import { useEffect, useRef } from "react";
import { COMPARISON_ROWS } from "@/data/margarethData";

const MANIFESTO_TOKENS: Array<{ word: string; accent?: boolean }> = [
  { word: "Muitas" },
  { word: "famílias" },
  { word: "tentam" },
  { word: "reforço" },
  { word: "escolar," },
  { word: "horas" },
  { word: "de" },
  { word: "lição" },
  { word: "e" },
  { word: "cobranças" },
  { word: "sem" },
  { word: "saber" },
  { word: "que" },
  { word: "a" },
  { word: "criança" },
  { word: "não" },
  { word: "tem" },
  { word: "preguiça:", accent: true },
  { word: "ela" },
  { word: "precisa" },
  { word: "que" },
  { word: "alguém" },
  { word: "entenda" },
  { word: "como" },
  { word: "o" },
  { word: "cérebro", accent: true },
  { word: "dela" },
  { word: "aprende.", accent: true },
];

export function WhyPsychopedagogue() {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const wordNodesRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      wordNodesRef.current.forEach((el) => el?.classList.add("is-lit"));
      return;
    }

    let rafId = 0;

    const updateWords = () => {
      const container = manifestoRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.85 - rect.top) / (vh * 0.62 + rect.height * 0.45);
      const progress = Math.max(0, Math.min(1, raw));
      const litCount = Math.round(progress * MANIFESTO_TOKENS.length);

      wordNodesRef.current.forEach((el, index) => {
        if (!el) return;
        if (index < litCount) {
          el.classList.add("is-lit");
        } else {
          el.classList.remove("is-lit");
        }
      });
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateWords);
    };

    updateWords();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="por-que-procurar"
      className="why-section"
      aria-labelledby="why-heading"
    >
      <div className="container">
        <div ref={manifestoRef} className="manifesto-box">
          <p className="manifesto-text">
            {MANIFESTO_TOKENS.map((item, idx) => (
              <span
                key={`${item.word}-${idx}`}
                ref={(el) => {
                  wordNodesRef.current[idx] = el;
                }}
                className={`manifesto-word${item.accent ? " is-accent" : ""}`}
              >
                {item.word}
              </span>
            ))}
          </p>
        </div>

        <div className="why-header">
          <h2 id="why-heading" className="section-h2">
            Por que uma psicopedagoga <em>não é apenas reforço escolar</em>
          </h2>
          <p className="section-lead">
            Muita gente só descobre o papel da psicopedagogia depois de anos de
            desgaste com provas e tarefas. Entenda a diferença prática entre
            repetir a matéria e destravar o processo de aprendizagem.
          </p>
        </div>

        <div className="comparison-grid">
          <div
            className="comparison-table-wrap"
            role="table"
            aria-label="Comparação entre Reforço Escolar e Psicopedagogia"
          >
            <div className="comparison-head" role="row">
              <div role="columnheader">Ponto-chave</div>
              <div role="columnheader">Reforço Escolar</div>
              <div role="columnheader">Psicopedagogia &amp; Neuropsicopedagogia</div>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div key={row.aspect} className="comparison-row" role="row">
                <div
                  className="comparison-cell comparison-cell--aspect"
                  role="cell"
                >
                  {row.aspect}
                </div>
                <div className="comparison-cell" role="cell">
                  {row.reforco}
                </div>
                <div
                  className="comparison-cell comparison-cell--psico"
                  role="cell"
                >
                  {row.psicopedagogia}
                </div>
              </div>
            ))}
          </div>

          <div className="why-editorial-photo">
            <article className="why-photo-card">
              <img
                src="/images/studio/consultorio-santos.webp"
                alt="Mesa acolhedora de avaliação psicopedagógica em Santos com materiais táteis e pedagógicos"
                width={1200}
                height={780}
                loading="lazy"
              />
              <div className="why-photo-caption">
                <h3>Investigar antes de rotular</h3>
                <p>
                  No consultório na Av. Ana Costa, 79A, cada encontro une
                  instrumentos neuropsicopedagógicos e recursos sensoriais para
                  descobrir como a criança pensa, retém informações e ganha
                  segurança para aprender sozinha.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
