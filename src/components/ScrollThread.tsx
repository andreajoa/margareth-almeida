"use client";

import { useEffect, useRef, useState } from "react";

const MILESTONES = [
  { id: "inicio", label: "Início" },
  { id: "por-que-procurar", label: "Por quê?" },
  { id: "quebra-cabeca", label: "Quebra-Cabeça 3D" },
  { id: "sinais", label: "Sinais" },
  { id: "como-funciona", label: "Atendimento" },
  { id: "ecossistema", label: "Projetos" },
  { id: "localizacao", label: "Mapa Santos" },
] as const;

export function ScrollThread() {
  const fillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced && fillRef.current) {
      fillRef.current.style.transform = "scaleY(1)";
    }

    let rafId = 0;

    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

      if (!prefersReduced && fillRef.current) {
        fillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }

      // Determine active milestone
      const probeY = window.innerHeight * 0.36;
      let current = 0;
      for (let i = 0; i < MILESTONES.length; i++) {
        const el = document.getElementById(MILESTONES[i].id);
        if (el && el.getBoundingClientRect().top <= probeY) {
          current = i;
        }
      }
      if (current !== activeIdxRef.current) {
        activeIdxRef.current = current;
        setActiveIndex(current);
      }

      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <nav
      className="scroll-connector-nav"
      aria-label="Linha de conexão entre seções"
    >
      <div className="scroll-connector-track" aria-hidden="true">
        <div ref={fillRef} className="scroll-connector-fill" />
      </div>
      {MILESTONES.map((item, idx) => {
        const isActive = idx === activeIndex;
        const isPassed = idx < activeIndex;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`scroll-connector-item${isActive ? " is-active" : ""}${
              isPassed ? " is-passed" : ""
            }`}
            aria-current={isActive ? "step" : undefined}
          >
            <span className="scroll-connector-label">{item.label}</span>
            <span className="scroll-connector-dot" aria-hidden="true" />
          </a>
        );
      })}
    </nav>
  );
}
