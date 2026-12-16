"use client";

import { useEffect, useRef } from "react";
import {
  ArrowDownRight,
  GraduationCap,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  buildWhatsAppUrl,
  CLINIC_ADDRESS,
} from "@/data/margarethData";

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

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      targetX = (e.clientX / w - 0.5) * 2;
      targetY = (e.clientY / h - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const scrollY = Math.min(window.scrollY, 700);
      const scrollRatio = scrollY / 700;

      if (wordRef.current) {
        wordRef.current.style.transform = `translate3d(calc(-50% + ${
          currentX * -18 - scrollRatio * 48
        }px), calc(-50% + ${scrollRatio * 46}px), 0)`;
      }
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${
          currentX * 8
        }px, ${currentY * 6 - scrollRatio * 18}px, 0)`;
      }
      if (addressCardRef.current) {
        addressCardRef.current.style.transform = `translate3d(${
          currentX * 16
        }px, ${currentY * 10 - scrollRatio * 28}px, 0)`;
      }
      if (roleCardRef.current) {
        roleCardRef.current.style.transform = `translate3d(${
          currentX * -12
        }px, ${currentY * -8 - scrollRatio * 14}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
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
          <p className="eyebrow-tag">
            <MapPin size={15} weight="fill" aria-hidden="true" />
            <span>{CLINIC_ADDRESS.shortLine}</span>
          </p>

          <h1 id="hero-heading" className="display-h1">
            Entender como seu filho aprende <em>muda tudo.</em>
          </h1>

          <p className="hero-subtext">
            Psicopedagogia e neuropsicopedagogia presencial em Santos para
            crianças, adolescentes e famílias de todo o Litoral de São Paulo.
          </p>

          <div className="hero-cta-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
              <span>Agendar no WhatsApp</span>
            </a>

            <a href="#por-que-procurar" className="btn btn-outline">
              <span>Por que uma psicopedagoga?</span>
              <ArrowDownRight size={17} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual-col">
          <div ref={portraitRef} className="hero-portrait-frame">
            <img
              src="/images/margareth/margareth-almeida.webp"
              alt="Margareth Almeida, Psicopedagoga e Neuropsicopedagoga em Santos"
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
            <p className="hero-card-sub" style={{ color: "rgba(255,248,243,0.75)" }}>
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
