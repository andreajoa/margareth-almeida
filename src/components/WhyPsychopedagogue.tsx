"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "@phosphor-icons/react";
import { COMPARISON_ROWS } from "@/data/margarethData";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TOKENS: Array<{ word: string; accent?: boolean }> = [
  { word: "Muitas" },
  { word: "famílias" },
  { word: "convivem" },
  { word: "com" },
  { word: "dúvidas," },
  { word: "cobranças" },
  { word: "e" },
  { word: "exaustão" },
  { word: "sem" },
  { word: "saber" },
  { word: "que" },
  { word: "a" },
  { word: "criança" },
  { word: "não" },
  { word: "tem" },
  { word: "falta" },
  { word: "de" },
  { word: "esforço:", accent: true },
  { word: "é" },
  { word: "o" },
  { word: "cérebro", accent: true },
  { word: "pedindo" },
  { word: "um" },
  { word: "atendimento" },
  { word: "neuropsicopedagógico", accent: true },
  { word: "especializado." },
];

export function WhyPsychopedagogue() {
  const sectionRef = useRef<HTMLElement>(null);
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

    // Motion graphics: comparison rows connect from opposing sides as user scrolls
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".comparison-row").forEach((row) => {
        const left = row.querySelector(".comparison-cell-left");
        const right = row.querySelector(".comparison-cell--psico");
        if (left) {
          gsap.fromTo(
            left,
            { x: -32, opacity: 0.35 },
            {
              x: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 94%",
                once: true,
              },
            }
          );
        }
        if (right) {
          gsap.fromTo(
            right,
            { x: 32, opacity: 0.35 },
            {
              x: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 94%",
                once: true,
              },
            }
          );
        }
      });

      gsap.fromTo(
        ".why-photo-card",
        { y: 34, scale: 0.96, opacity: 0.35 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-photo-card",
            start: "top 94%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="por-que-procurar"
      ref={sectionRef}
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
            Por que passar em uma <em>neuropsicopedagoga?</em>
          </h2>
          <p className="section-lead">
            Muita gente ainda não conhece o papel da neuropsicopedagogia até
            enfrentar anos de desgaste com a aprendizagem do filho. Entenda como
            o atendimento neuropsicopedagógico transforma sinais confusos em um
            plano clínico claro.
          </p>
        </div>

        <div className="comparison-grid">
          <div
            className="comparison-table-wrap"
            role="table"
            aria-label="O que muda com o atendimento neuropsicopedagógico"
          >
            <div className="comparison-head" role="row">
              <div role="columnheader">Dimensão</div>
              <div role="columnheader">Sem avaliação especializada</div>
              <div role="columnheader">Atendimento Neuropsicopedagógico</div>
            </div>

            {COMPARISON_ROWS.map((row) => (
              <div key={row.aspect} className="comparison-row" role="row">
                <div
                  className="comparison-cell comparison-cell--aspect"
                  role="cell"
                >
                  <div>{row.aspect}</div>
                  <span className="comparison-row-connector" aria-hidden="true">
                    <span>Virada clínica</span>
                    <ArrowRight size={12} weight="bold" />
                  </span>
                </div>
                <div className="comparison-cell comparison-cell-left" role="cell">
                  {row.semAcompanhamento}
                </div>
                <div
                  className="comparison-cell comparison-cell--psico"
                  role="cell"
                >
                  {row.neuropsicopedagogia}
                </div>
              </div>
            ))}
          </div>

          <div className="why-editorial-photo">
            <article className="why-photo-card">
              <img
                src="/images/studio/consultorio-santos.webp"
                alt="Mesa de atendimento neuropsicopedagógico presencial em Santos com instrumentos cognitivos na paleta @neuromargarethapoio"
                width={1200}
                height={780}
                loading="lazy"
              />
              <div className="why-photo-caption">
                <h3>Atendimento clínico com ciência e afeto</h3>
                <p>
                  No consultório na Av. Ana Costa, 79A, o foco é o atendimento
                  neuropsicopedagógico individualizado: avaliação cognitiva,
                  intervenção baseada em evidências e orientação familiar para
                  que a criança aprenda com autonomia.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
