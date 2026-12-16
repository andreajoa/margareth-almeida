"use client";

import { useEffect, useRef } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { CLINICAL_STEPS, PROFESSIONAL } from "@/data/margarethData";

export function ClinicalMethodSteps() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const spineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      if (spineFillRef.current) {
        spineFillRef.current.style.transform = "scaleY(1)";
      }
      return;
    }

    let rafId = 0;

    const updateSpine = () => {
      const container = timelineRef.current;
      if (!container || !spineFillRef.current) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.72 - rect.top) / Math.max(1, rect.height * 0.92);
      const progress = Math.max(0, Math.min(1, raw));
      spineFillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateSpine);
    };

    updateSpine();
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
      id="como-funciona"
      className="method-section"
      aria-labelledby="method-heading"
    >
      <div className="container">
        <div className="method-grid">
          <div className="about-sticky-col">
            <div>
              <h2 id="method-heading" className="section-h2">
                Conheça <em>Margareth Almeida</em> e o percurso presencial
              </h2>
              <p className="about-bio-copy" style={{ marginTop: 16 }}>
                {PROFESSIONAL.bio}
              </p>
            </div>

            <div className="about-portrait-card">
              <img
                src="/images/margareth/margareth-recorte.webp"
                alt="Retrato de Margareth Almeida, Psicopedagoga e Neuropsicopedagoga"
                width={520}
                height={620}
                loading="lazy"
              />
            </div>

            <ul className="credentials-list" aria-label="Formação acadêmica e experiência">
              {PROFESSIONAL.credentials.map((cred) => (
                <li key={cred}>
                  <CheckCircle
                    size={18}
                    weight="fill"
                    color="#A64B2A"
                    style={{ flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>

          <div ref={timelineRef} className="timeline-column">
            <div className="timeline-spine" aria-hidden="true">
              <div ref={spineFillRef} className="timeline-spine-fill" />
            </div>

            <div className="timeline-items">
              {CLINICAL_STEPS.map((item) => (
                <article key={item.step} className="timeline-step-card">
                  <div className="timeline-node" aria-hidden="true">
                    <span className="timeline-node-dot" />
                  </div>
                  <div className="timeline-step-meta">
                    <span className="timeline-step-num">{item.step}</span>
                    <span className="timeline-step-sub">{item.subtitle}</span>
                  </div>
                  <h3 className="timeline-step-title">{item.title}</h3>
                  <p className="timeline-step-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
