"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  ArrowDownRight,
  GraduationCap,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { buildWhatsAppUrl, CLINIC_ADDRESS } from "@/data/margarethData";

export function DimensionalHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const addressCardRef = useRef<HTMLDivElement>(null);
  const roleCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Kinetic Motion Graphics Entrance on load (StrictMode-safe fromTo, zero stuck opacity)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-word-inner",
        { yPercent: 75, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        ".hero-copy-reveal",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          delay: 0.14,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        ".hero-portrait-frame",
        { scale: 0.96, y: 20, opacity: 0 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.75,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        ".hero-floating-card",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.1,
          delay: 0.25,
          ease: "back.out(1.3)",
          clearProps: "transform",
        }
      );
    }, sectionRef);

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      targetX = Math.max(-1, Math.min(1, (e.clientX / w - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, (e.clientY / h - 0.5) * 2));
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const scrollY = Math.min(window.scrollY, 720);
      const scrollRatio = scrollY / 720;

      if (wordRef.current) {
        wordRef.current.style.transform = `translate3d(calc(-50% + ${
          currentX * -20 - scrollRatio * 75
        }px), calc(-50% + ${scrollRatio * 55}px), 0)`;
      }
      if (portraitRef.current) {
        portraitRef.current.style.transform = `perspective(1000px) rotateY(${(
          currentX * 4
        ).toFixed(2)}deg) rotateX(${(-currentY * 3).toFixed(
          2
        )}deg) translate3d(${currentX * 8}px, ${
          currentY * 6 - scrollRatio * 24
        }px, 0)`;
      }
      if (addressCardRef.current) {
        addressCardRef.current.style.transform = `translate3d(${
          currentX * 16
        }px, ${currentY * 10 - scrollRatio * 34}px, 0)`;
      }
      if (roleCardRef.current) {
        roleCardRef.current.style.transform = `translate3d(${
          currentX * -14
        }px, ${currentY * -8 - scrollRatio * 18}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="hero-section"
      aria-labelledby="hero-heading"
    >
      <div className="hero-backdrop-plate" aria-hidden="true">
        <div className="hero-backdrop-scrim" />
      </div>

      <div ref={wordRef} className="hero-monument-word" aria-hidden="true">
        COMPREENDER
      </div>

      <div className="hero-grid">
        <div className="hero-copy-col">
          <p className="eyebrow-tag hero-copy-reveal">
            <MapPin size={15} weight="fill" aria-hidden="true" />
            <span>{CLINIC_ADDRESS.shortLine}</span>
          </p>

          <h1 id="hero-heading" className="display-h1">
            <span className="hero-word-mask">
              <span className="hero-word-inner">Entender como seu filho</span>
            </span>{" "}
            <span className="hero-word-mask">
              <span className="hero-word-inner">aprende </span>
            </span>
            <span className="hero-emphasis-wrap">
              <span className="hero-word-mask">
                <span className="hero-word-inner">
                  <em>muda tudo.</em>
                </span>
              </span>
              <svg
                className="hero-brush-underline"
                viewBox="0 0 260 18"
                aria-hidden="true"
              >
                <path
                  className="hero-brush-path"
                  d="M4 13 Q 110 2, 254 9"
                />
              </svg>
              <svg
                className="hero-sparks"
                viewBox="0 0 36 36"
                aria-hidden="true"
              >
                <line
                  className="hero-spark-line"
                  x1="12"
                  y1="14"
                  x2="18"
                  y2="3"
                />
                <line
                  className="hero-spark-line"
                  x1="20"
                  y1="19"
                  x2="33"
                  y2="11"
                />
                <line
                  className="hero-spark-line"
                  x1="22"
                  y1="27"
                  x2="34"
                  y2="25"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-subtext hero-copy-reveal">
            Atendimento neuropsicopedagógico presencial em Santos para crianças,
            adolescentes e famílias de todo o Litoral de São Paulo.
          </p>

          <div className="hero-cta-row hero-copy-reveal">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
              <span>Agendar no WhatsApp</span>
            </a>

            <a href="#quebra-cabeca" className="btn btn-outline">
              <span>Ver o quebra-cabeça 3D</span>
              <ArrowDownRight size={17} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual-col">
          <div ref={portraitRef} className="hero-portrait-frame">
            <img
              src="/images/margareth/margareth-almeida.webp"
              alt="Margareth Almeida, Neuropsicopedagoga em Santos"
              width={800}
              height={1000}
              fetchPriority="high"
            />
          </div>

          <div
            ref={roleCardRef}
            className="hero-floating-card hero-card-role"
          >
            <div className="hero-card-kicker">
              <GraduationCap size={14} weight="fill" aria-hidden="true" />
              <span>Formação &amp; Prática</span>
            </div>
            <p className="hero-card-value">+10 anos em Educação</p>
            <p
              className="hero-card-sub"
              style={{ color: "rgba(251,236,223,0.78)" }}
            >
              Neuropsicopedagogia · Inclusiva · ABA
            </p>
          </div>

          <div
            ref={addressCardRef}
            className="hero-floating-card hero-card-address"
          >
            <div className="hero-card-kicker">
              <MapPin size={14} weight="fill" aria-hidden="true" />
              <span>Consultório Presencial</span>
            </div>
            <p className="hero-card-value">{CLINIC_ADDRESS.street}</p>
            <p className="hero-card-sub">
              {CLINIC_ADDRESS.neighborhood}, {CLINIC_ADDRESS.city} · SP
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
