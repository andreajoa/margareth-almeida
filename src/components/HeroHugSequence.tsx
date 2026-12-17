"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Cena do hero conduzida pelo scroll: a criança chega, Margareth se vira, sorri,
 * levanta e acolhe. Quadros WebP pré-extraídos do vídeo, desenhados num canvas
 * (fluido no celular, sem depender de seek de vídeo). Sem JS ou com
 * prefers-reduced-motion fica a foto original.
 */
export const HUG_FRAMES = 96;
const framePath = (i: number) =>
  `/images/margareth/hero-hug/f${String(i + 1).padStart(3, "0")}.webp`;

type Props = {
  /** Seção do hero (fixada durante a cena no desktop). */
  pinTarget: React.RefObject<HTMLElement | null>;
};

export function HeroHugSequence({ pinTarget }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const section = pinTarget.current;
    if (!canvas || !wrap || !section) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    gsap.registerPlugin(ScrollTrigger);
    const imgs: HTMLImageElement[] = [];
    const state = { frame: 0 };
    let drawn = -1;
    let cancelled = false;

    const draw = () => {
      const i = Math.round(state.frame);
      // usa o quadro carregado mais próximo enquanto os outros chegam
      let k = i;
      while (k > 0 && !(imgs[k] && imgs[k].complete && imgs[k].naturalWidth)) k--;
      const img = imgs[k];
      if (!img || !img.complete || !img.naturalWidth || k === drawn) return;
      if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx2d.drawImage(img, 0, 0);
      drawn = k;
    };

    // 1º quadro antes de tudo; o resto em seguida, sem bloquear a página
    const first = new Image();
    first.decoding = "async";
    first.src = framePath(0);
    imgs[0] = first;
    first.onload = () => {
      if (cancelled) return;
      draw();
      setReady(true);
      for (let i = 1; i < HUG_FRAMES; i++) {
        const im = new Image();
        im.decoding = "async";
        im.src = framePath(i);
        im.onload = () => {
          if (Math.round(state.frame) === i) {
            drawn = -1;
            draw();
          }
        };
        imgs[i] = im;
      }
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      gsap.to(state, {
        frame: HUG_FRAMES - 1,
        ease: "none",
        onUpdate: draw,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=110%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });
    });
    mm.add("(max-width: 899px)", () => {
      gsap.to(state, {
        frame: HUG_FRAMES - 1,
        ease: "none",
        onUpdate: draw,
        scrollTrigger: {
          trigger: wrap,
          start: "top 85%",
          end: "bottom 30%",
          scrub: 0.5,
        },
      });
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, [pinTarget]);

  return (
    <div ref={wrapRef} className="hero-hug">
      <img
        className="hero-hug-still"
        src="/images/margareth/margareth-almeida.webp"
        alt="Margareth Almeida, Neuropsicopedagoga em Santos"
        width={800}
        height={1000}
        fetchPriority="high"
        style={{ opacity: ready ? 0 : 1 }}
      />
      <canvas
        ref={canvasRef}
        className="hero-hug-canvas"
        aria-hidden="true"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
