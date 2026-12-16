"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  Play,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { buildWhatsAppUrl, PUZZLE_PIECES } from "@/data/margarethData";

const REVEAL_LETTERS = ["F", "L", "O", "R", "E", "S", "C", "E", "R"] as const;

interface HeartPieceAnimSpec {
  id: number;
  src: string;
  label: string;
  phaseTitle: string;
  description: string;
  color: string;
  // Exploded 3D starting offset relative to final locked center (in px / deg)
  startX: number;
  startY: number;
  startZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  startScale: number;
  // Center anchor of this piece inside the 640x640 image (percent) for synaptic beams
  anchorX: number;
  anchorY: number;
  lockStart: number;
  lockEnd: number;
}

const HEART_PIECES: HeartPieceAnimSpec[] = [
  {
    id: 1,
    src: "/images/puzzle/piece-1.webp",
    label: PUZZLE_PIECES[0].label,
    phaseTitle: PUZZLE_PIECES[0].phaseTitle,
    description: PUZZLE_PIECES[0].description,
    color: "#102D47",
    startX: -128,
    startY: -108,
    startZ: 45,
    rotX: 20,
    rotY: -30,
    rotZ: -16,
    startScale: 0.88,
    anchorX: 30,
    anchorY: 32,
    lockStart: 0.02,
    lockEnd: 0.19,
  },
  {
    id: 2,
    src: "/images/puzzle/piece-2.webp",
    label: PUZZLE_PIECES[1].label,
    phaseTitle: PUZZLE_PIECES[1].phaseTitle,
    description: PUZZLE_PIECES[1].description,
    color: "#1D466B",
    startX: -156,
    startY: 12,
    startZ: 60,
    rotX: -16,
    rotY: -34,
    rotZ: 14,
    startScale: 0.86,
    anchorX: 24,
    anchorY: 54,
    lockStart: 0.12,
    lockEnd: 0.29,
  },
  {
    id: 3,
    src: "/images/puzzle/piece-3.webp",
    label: PUZZLE_PIECES[2].label,
    phaseTitle: PUZZLE_PIECES[2].phaseTitle,
    description: PUZZLE_PIECES[2].description,
    color: "#0B2238",
    startX: -115,
    startY: 118,
    startZ: 40,
    rotX: -22,
    rotY: 24,
    rotZ: -14,
    startScale: 0.88,
    anchorX: 38,
    anchorY: 74,
    lockStart: 0.22,
    lockEnd: 0.39,
  },
  {
    id: 4,
    src: "/images/puzzle/piece-4.webp",
    label: PUZZLE_PIECES[3].label,
    phaseTitle: PUZZLE_PIECES[3].phaseTitle,
    description: PUZZLE_PIECES[3].description,
    color: "#BB4911",
    startX: 118,
    startY: -106,
    startZ: 48,
    rotX: 20,
    rotY: 30,
    rotZ: 16,
    startScale: 0.88,
    anchorX: 70,
    anchorY: 31,
    lockStart: 0.32,
    lockEnd: 0.49,
  },
  {
    id: 5,
    src: "/images/puzzle/piece-5.webp",
    label: PUZZLE_PIECES[4].label,
    phaseTitle: PUZZLE_PIECES[4].phaseTitle,
    description: PUZZLE_PIECES[4].description,
    color: "#D45E21",
    startX: 140,
    startY: 16,
    startZ: 64,
    rotX: -16,
    rotY: 34,
    rotZ: -14,
    startScale: 0.86,
    anchorX: 74,
    anchorY: 54,
    lockStart: 0.42,
    lockEnd: 0.59,
  },
  {
    id: 6,
    src: "/images/puzzle/piece-6.webp",
    label: PUZZLE_PIECES[5].label,
    phaseTitle: PUZZLE_PIECES[5].phaseTitle,
    description: PUZZLE_PIECES[5].description,
    color: "#E18F64",
    startX: 108,
    startY: 118,
    startZ: 44,
    rotX: -22,
    rotY: -24,
    rotZ: 14,
    startScale: 0.88,
    anchorX: 60,
    anchorY: 74,
    lockStart: 0.52,
    lockEnd: 0.69,
  },
  {
    id: 7,
    src: "/images/puzzle/piece-7.webp",
    label: PUZZLE_PIECES[6].label,
    phaseTitle: PUZZLE_PIECES[6].phaseTitle,
    description: PUZZLE_PIECES[6].description,
    color: "#FBECDF",
    startX: 0,
    startY: -138,
    startZ: 75,
    rotX: -20,
    rotY: 16,
    rotZ: -12,
    startScale: 1.12,
    anchorX: 50,
    anchorY: 25,
    lockStart: 0.63,
    lockEnd: 0.81,
  },
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutBack(t: number): number {
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export function PuzzleScrollStage() {
  const trackRef = useRef<HTMLElement>(null);
  const stage3dRef = useRef<HTMLDivElement>(null);
  const pieceRefs = useRef<Array<HTMLDivElement | null>>([]);
  const beamRefs = useRef<Array<SVGLineElement | null>>([]);
  const nodeRefs = useRef<Array<SVGCircleElement | null>>([]);
  const haloRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressPctRef = useRef<HTMLSpanElement>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const climaxRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lockedCount, setLockedCount] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(false);

  const activeIdxRef = useRef(0);
  const lockedCountRef = useRef(0);
  const manualProgressRef = useRef<number | null>(null);
  const autoPlayRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const applyFrame = (p: number, elapsed: number, px: number, py: number) => {
      // Scale spread responsively so mobile pieces stay visible inside viewport
      const spreadScale =
        window.innerWidth < 640 ? 0.4 : window.innerWidth < 1024 ? 0.74 : 1.0;
      const arenaSize = stage3dRef.current?.clientWidth || 440;

      let locked = 0;
      let latestActive = 0;

      HEART_PIECES.forEach((piece, idx) => {
        const el = pieceRefs.current[idx];
        const beam = beamRefs.current[idx];
        const node = nodeRefs.current[idx];

        const rawT = clamp01(
          (p - piece.lockStart) /
            Math.max(0.01, piece.lockEnd - piece.lockStart)
        );
        if (rawT >= 0.96) locked++;
        if (p >= piece.lockStart) latestActive = idx;

        const eased = rawT >= 1 ? 1 : easeOutBack(rawT);
        const inv = 1 - eased;

        // Subtle organic 3D floating breath before lock
        const floatAmp = (1 - rawT) * 7;
        const fx = Math.sin(elapsed * 1.3 + idx * 1.1) * floatAmp;
        const fy = Math.cos(elapsed * 1.45 + idx * 0.9) * floatAmp;

        const tx = piece.startX * spreadScale * inv + fx;
        const ty = piece.startY * spreadScale * inv + fy;
        const tz = piece.startZ * spreadScale * inv;
        const rx = piece.rotX * (1 - rawT);
        const ry = piece.rotY * (1 - rawT);
        const rz = piece.rotZ * (1 - rawT);
        const sc = 1 + (piece.startScale - 1) * (1 - rawT);

        if (el) {
          el.style.transform = `perspective(1100px) translate3d(${tx.toFixed(
            1
          )}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(
            1
          )}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(
            1
          )}deg) scale(${sc.toFixed(3)})`;
          el.style.opacity = (0.92 + rawT * 0.08).toFixed(3);
        }

        // Exact pixel-accurate synaptic copper beam connecting each floating piece to center
        const cx = piece.anchorX + (tx / arenaSize) * 100;
        const cy = piece.anchorY + (ty / arenaSize) * 100;
        const beamOp = rawT >= 0.97 ? 0 : (1 - rawT) * 0.72;
        if (beam) {
          beam.setAttribute("x2", cx.toFixed(1));
          beam.setAttribute("y2", cy.toFixed(1));
          beam.style.opacity = beamOp.toFixed(3);
        }
        if (node) {
          node.setAttribute("cx", cx.toFixed(1));
          node.setAttribute("cy", cy.toFixed(1));
          node.style.opacity = beamOp.toFixed(3);
        }
      });

      // Whole united Heart-Brain 3D hover tilt & celebratory pulse once assembled
      const uniteT = clamp01((p - 0.78) / 0.14);
      if (stage3dRef.current) {
        const tiltY = px * (10 + uniteT * 6) + Math.sin(elapsed * 0.75) * uniteT * 4;
        const tiltX = -py * (7 + uniteT * 4);
        const scaleBoost = 1 + uniteT * 0.04;
        stage3dRef.current.style.transform = `perspective(1200px) rotateX(${tiltX.toFixed(
          2
        )}deg) rotateY(${tiltY.toFixed(2)}deg) scale(${scaleBoost.toFixed(4)})`;
      }

      if (haloRef.current) {
        const haloScale = 0.65 + uniteT * 0.45;
        haloRef.current.style.opacity = (0.14 + uniteT * 0.72).toFixed(3);
        haloRef.current.style.transform = `scale(${haloScale.toFixed(3)})`;
      }

      // 3D flip-in of FLORESCER ceramic tiles right beneath the Heart-Brain (0.69 -> 0.94)
      letterRefs.current.forEach((letterEl, idx) => {
        if (!letterEl) return;
        const ls = 0.69 + idx * 0.021;
        const lt = clamp01((p - ls) / 0.08);
        const rot = (1 - lt) * -72;
        const ty = (1 - lt) * 26;
        letterEl.style.opacity = lt.toFixed(3);
        letterEl.style.transform = `perspective(600px) rotateX(${rot.toFixed(
          1
        )}deg) translate3d(0, ${ty.toFixed(1)}px, 0)`;
      });

      if (climaxRef.current) {
        const ct = clamp01((p - 0.84) / 0.11);
        climaxRef.current.style.opacity = ct.toFixed(3);
        climaxRef.current.style.transform = `translate3d(0, ${(
          (1 - ct) *
          14
        ).toFixed(1)}px, 0)`;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      if (progressPctRef.current) {
        progressPctRef.current.textContent =
          locked === HEART_PIECES.length
            ? "7 / 7 CORAÇÃO-CÉREBRO UNIDO"
            : `${locked} / ${HEART_PIECES.length} PEÇAS ENCAIXADAS`;
      }

      if (locked !== lockedCountRef.current) {
        lockedCountRef.current = locked;
        setLockedCount(locked);
      }
      if (latestActive !== activeIdxRef.current) {
        activeIdxRef.current = latestActive;
        setActiveIndex(latestActive);
      }
    };

    if (prefersReduced) {
      applyFrame(1, 0, 0, 0);
      return;
    }

    const readScrollProgress = (): number => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      return clamp01(-rect.top / scrollable);
    };

    let displayP = readScrollProgress();
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let rafId = 0;
    let lastTs = performance.now();

    const onPointerMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      pointerX = Math.max(-1, Math.min(1, (e.clientX / w - 0.5) * 2));
      pointerY = Math.max(-1, Math.min(1, (e.clientY / h - 0.5) * 2));
    };

    const onScroll = () => {
      if (autoPlayRef.current) {
        autoPlayRef.current = false;
        setAutoPlaying(false);
      }
      manualProgressRef.current = null;
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    // Immediate first frame draw
    applyFrame(displayP, 0, 0, 0);

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const elapsed = now / 1000;

      let targetP: number;
      if (autoPlayRef.current) {
        const nextAuto = (manualProgressRef.current ?? displayP) + dt * 0.28;
        if (nextAuto >= 1) {
          manualProgressRef.current = 1;
          autoPlayRef.current = false;
          setAutoPlaying(false);
        } else {
          manualProgressRef.current = nextAuto;
        }
        targetP = manualProgressRef.current;
      } else if (manualProgressRef.current !== null) {
        targetP = manualProgressRef.current;
      } else {
        targetP = readScrollProgress();
      }

      displayP += (targetP - displayP) * 0.22;
      if (Math.abs(targetP - displayP) < 0.002) displayP = targetP;

      smoothPX += (pointerX - smoothPX) * 0.08;
      smoothPY += (pointerY - smoothPY) * 0.08;

      applyFrame(displayP, elapsed, smoothPX, smoothPY);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const currentPiece = HEART_PIECES[activeIndex] || HEART_PIECES[0];

  const handleToggleAutoPlay = () => {
    if (autoPlayRef.current) {
      autoPlayRef.current = false;
      setAutoPlaying(false);
      return;
    }
    manualProgressRef.current =
      lockedCount >= HEART_PIECES.length ? 0 : (manualProgressRef.current ?? 0);
    autoPlayRef.current = true;
    setAutoPlaying(true);
  };

  const handleJumpPiece = (idx: number) => {
    autoPlayRef.current = false;
    setAutoPlaying(false);
    const pct =
      idx === HEART_PIECES.length - 1
        ? 0.99
        : Math.min(0.95, HEART_PIECES[idx].lockEnd + 0.01);
    manualProgressRef.current = pct;
    const track = trackRef.current;
    if (track) {
      const top = track.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      window.scrollTo({ top: top + scrollable * pct, behavior: "smooth" });
    }
  };

  return (
    <section
      id="quebra-cabeca"
      ref={trackRef}
      className="heart-puzzle-track"
      aria-labelledby="puzzle-heading"
    >
      <div className="heart-puzzle-sticky">
        <div className="heart-puzzle-shell container">
          {/* Left Narrative & Controls Column */}
          <div className="heart-puzzle-copy-col">
            <p className="eyebrow-tag eyebrow-tag--light">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              <span>Role para montar o Coração-Cérebro em 3D</span>
            </p>

            <h2 id="puzzle-heading" className="section-h2 section-h2--light">
              Cada sinal isolado vira <em>sentido quando unido</em>
            </h2>

            <div className="puzzle-progress-bar-wrap">
              <div className="puzzle-progress-track" aria-hidden="true">
                <div ref={progressBarRef} className="puzzle-progress-fill" />
              </div>
              <span ref={progressPctRef} className="puzzle-progress-pct">
                0 / 7 PEÇAS ENCAIXADAS
              </span>
            </div>

            <div className="heart-active-card" aria-live="polite">
              <span className="heart-active-step">
                Peça {currentPiece.id} de {HEART_PIECES.length} ·{" "}
                {currentPiece.label}
              </span>
              <h3 className="heart-active-title">{currentPiece.phaseTitle}</h3>
              <p className="heart-active-desc">{currentPiece.description}</p>
            </div>

            <div className="heart-pills-grid" role="group" aria-label="Peças do quebra-cabeça Coração-Cérebro">
              {HEART_PIECES.map((piece, idx) => {
                const isLocked = idx < lockedCount;
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => handleJumpPiece(idx)}
                    className={`heart-piece-pill${
                      isCurrent ? " is-current" : ""
                    }${isLocked && !isCurrent ? " is-locked" : ""}`}
                  >
                    <span
                      className="heart-piece-dot"
                      style={{ backgroundColor: piece.color }}
                      aria-hidden="true"
                    />
                    <span>{piece.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="heart-controls-row">
              <button
                type="button"
                onClick={handleToggleAutoPlay}
                className="puzzle-action-chip"
              >
                {lockedCount >= HEART_PIECES.length && !autoPlaying ? (
                  <>
                    <ArrowCounterClockwise size={15} weight="bold" />
                    <span>Desmontar e rever 3D</span>
                  </>
                ) : (
                  <>
                    <Play size={15} weight="fill" />
                    <span>
                      {autoPlaying ? "Montando coração 3D..." : "Animar montagem 3D"}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Live 3D Ceramic Heart-Brain Assembly Arena */}
          <div className="heart-puzzle-arena">
            <div ref={haloRef} className="heart-climax-halo" aria-hidden="true" />

            <div ref={stage3dRef} className="heart-3d-assembly">
              {/* Glowing copper synaptic beams pulling the 7 pieces toward the center */}
              <svg
                className="heart-synapse-svg"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                {HEART_PIECES.map((piece, idx) => (
                  <g key={piece.id}>
                    <line
                      ref={(el) => {
                        beamRefs.current[idx] = el;
                      }}
                      x1="50"
                      y1="50"
                      x2={piece.anchorX}
                      y2={piece.anchorY}
                      className="heart-synapse-line"
                    />
                    <circle
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      cx={piece.anchorX}
                      cy={piece.anchorY}
                      r="1.15"
                      className="heart-synapse-node"
                    />
                  </g>
                ))}
                <circle cx="50" cy="50" r="1.5" className="heart-synapse-core" />
              </svg>

              {/* 7 Real Segmented Photorealistic Ceramic Puzzle Pieces */}
              {HEART_PIECES.map((piece, idx) => (
                <div
                  key={piece.id}
                  ref={(el) => {
                    pieceRefs.current[idx] = el;
                  }}
                  className="heart-piece-layer"
                  style={{ zIndex: piece.id === 7 ? 12 : idx + 2 }}
                >
                  <img
                    src={piece.src}
                    alt={`Peça ${piece.id} do Coração-Cérebro: ${piece.label}`}
                    width={640}
                    height={640}
                    loading="eager"
                  />
                </div>
              ))}
            </div>

            {/* 3D Ceramic FLORESCER word reveal beneath the assembled Heart-Brain */}
            <div className="heart-word-strip" aria-label="FLORESCER">
              {REVEAL_LETTERS.map((ch, idx) => (
                <span
                  key={`${ch}-${idx}`}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  className={`heart-word-tile${
                    idx === 4 ? " is-keystone" : idx > 4 ? " is-heart" : " is-brain"
                  }`}
                >
                  {ch}
                </span>
              ))}
            </div>

            <div ref={climaxRef} className="heart-climax-footer">
              <p>
                <strong>Ciência + Afeto unidos:</strong> quando cada peça se
                encaixa, seu filho floresce.
              </p>
              <a
                href={buildWhatsAppUrl(
                  "Olá, Margareth! Quero unir as peças da aprendizagem do meu filho com atendimento neuropsicopedagógico presencial em Santos."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-sm"
              >
                <WhatsappLogo size={17} weight="fill" aria-hidden="true" />
                <span>Agendar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
