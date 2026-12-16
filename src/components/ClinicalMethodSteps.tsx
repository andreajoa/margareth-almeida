"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle, Quotes } from "@phosphor-icons/react";
import { CLINICAL_STEPS, PROFESSIONAL } from "@/data/margarethData";

gsap.registerPlugin(ScrollTrigger);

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

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".timeline-step-card").forEach((card) => {
        gsap.fromTo(
          card,
          { x: 28, opacity: 0.3 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              once: true,
            },
          }
        );
      });
    }, timelineRef);

    return () => {
      ctx.revert();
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
                Conheça <em>Margareth Almeida</em> e o atendimento presencial
              </h2>
              <p className="about-bio-copy" style={{ marginTop: 16 }}>
                {PROFESSIONAL.bio}
              </p>
            </div>

            <div className="about-quote-card">
              <Quotes
                size={34}
                weight="duotone"
                color="#E18F64"
                aria-hidden="true"
              />
              <blockquote>{PROFESSIONAL.tagline}</blockquote>
              <div className="about-quote-author">
                <img
                  src="/images/margareth/perfil.jpg"
                  alt="Margareth Almeida, Neuropsicopedagoga"
                  width={48}
                  height={48}
                  loading="lazy"
                />
                <div>
                  <strong>Margareth Almeida</strong>
                  <span>Neuropsicopedagoga · @neuromargarethapoio</span>
                </div>
              </div>
            </div>

            <ul
              className="credentials-list"
              aria-label="Formação acadêmica e experiência"
            >
              {PROFESSIONAL.credentials.map((cred) => (
                <li key={cred}>
                  <CheckCircle
                    size={18}
                    weight="fill"
                    color="#BB4911"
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
