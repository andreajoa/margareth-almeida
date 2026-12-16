"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkle, WhatsappLogo } from "@phosphor-icons/react";
import { buildWhatsAppUrl, PUZZLE_PIECES } from "@/data/margarethData";

gsap.registerPlugin(ScrollTrigger);

const REVEAL_WORD = "FLORESCER".split("");

interface PieceSpec {
  id: number;
  color: number;
  rimColor: number;
  target: [number, number, number];
  start: [number, number, number];
  startRot: [number, number, number];
  shapeKind: "brainTop" | "brainMid" | "brainBot" | "heartTop" | "heartMid" | "heartBot" | "leaf";
  lockStart: number;
  lockEnd: number;
}

const PIECE_SPECS: PieceSpec[] = [
  {
    id: 1,
    color: 0x10315c,
    rimColor: 0xdca563,
    target: [-0.88, 0.78, 0],
    start: [-3.8, 2.35, 1.4],
    startRot: [0.65, -0.85, 0.48],
    shapeKind: "brainTop",
    lockStart: 0.04,
    lockEnd: 0.24,
  },
  {
    id: 2,
    color: 0x2a7f8a,
    rimColor: 0xe8a060,
    target: [-1.15, -0.05, 0.02],
    start: [-4.2, -0.4, 2.1],
    startRot: [-0.5, -1.1, -0.6],
    shapeKind: "brainMid",
    lockStart: 0.14,
    lockEnd: 0.34,
  },
  {
    id: 3,
    color: 0x0b2547,
    rimColor: 0xc88664,
    target: [-0.66, -0.98, 0],
    start: [-3.1, -2.8, 1.2],
    startRot: [0.75, 0.65, -0.55],
    shapeKind: "brainBot",
    lockStart: 0.24,
    lockEnd: 0.44,
  },
  {
    id: 4,
    color: 0xa64b2a,
    rimColor: 0xe8a060,
    target: [0.84, 0.78, 0],
    start: [3.9, 2.45, 1.5],
    startRot: [-0.6, 0.9, -0.45],
    shapeKind: "heartTop",
    lockStart: 0.34,
    lockEnd: 0.54,
  },
  {
    id: 5,
    color: 0xc88664,
    rimColor: 0xf1bc80,
    target: [1.08, -0.02, 0.02],
    start: [4.3, -0.25, 2.0],
    startRot: [0.45, 1.05, 0.58],
    shapeKind: "heartMid",
    lockStart: 0.44,
    lockEnd: 0.64,
  },
  {
    id: 6,
    color: 0xe8a060,
    rimColor: 0xfff0d9,
    target: [0.56, -0.96, 0],
    start: [3.0, -2.75, 1.4],
    startRot: [-0.72, -0.7, 0.42],
    shapeKind: "heartBot",
    lockStart: 0.54,
    lockEnd: 0.74,
  },
  {
    id: 7,
    color: 0x58c59a,
    rimColor: 0xf5d6a7,
    target: [0.0, 1.54, 0.08],
    start: [0.0, 3.6, 2.9],
    startRot: [0.9, 0.3, -0.75],
    shapeKind: "leaf",
    lockStart: 0.64,
    lockEnd: 0.82,
  },
];

function createPieceShape(kind: PieceSpec["shapeKind"]): THREE.Shape {
  const s = new THREE.Shape();

  if (kind === "leaf") {
    s.moveTo(0, -0.58);
    s.bezierCurveTo(0.42, -0.22, 0.44, 0.28, 0, 0.68);
    s.bezierCurveTo(-0.44, 0.28, -0.42, -0.22, 0, -0.58);
    return s;
  }

  if (kind === "brainTop") {
    s.moveTo(0.84, 0.48);
    s.bezierCurveTo(0.42, 0.72, -0.32, 0.68, -0.74, 0.28);
    s.bezierCurveTo(-0.98, 0.04, -0.96, -0.28, -0.72, -0.46);
    s.lineTo(-0.18, -0.46);
    // Puzzle tab protruding right-down
    s.bezierCurveTo(-0.08, -0.68, 0.22, -0.68, 0.28, -0.44);
    s.lineTo(0.84, -0.36);
    // Center spine interlocking tab
    s.lineTo(0.84, -0.05);
    s.bezierCurveTo(1.08, -0.02, 1.08, 0.24, 0.84, 0.28);
    s.closePath();
    return s;
  }

  if (kind === "brainMid") {
    s.moveTo(-0.56, 0.42);
    s.bezierCurveTo(-0.88, 0.12, -0.9, -0.32, -0.56, -0.56);
    s.lineTo(0.24, -0.42);
    s.bezierCurveTo(0.32, -0.62, 0.6, -0.58, 0.64, -0.34);
    s.lineTo(1.06, -0.06);
    s.lineTo(0.55, 0.36);
    s.bezierCurveTo(0.42, 0.56, 0.14, 0.56, 0.08, 0.36);
    s.closePath();
    return s;
  }

  if (kind === "brainBot") {
    s.moveTo(-0.74, 0.3);
    s.bezierCurveTo(-0.62, -0.22, -0.18, -0.56, 0.44, -0.64);
    s.lineTo(0.62, -0.56);
    s.lineTo(0.62, -0.08);
    s.bezierCurveTo(0.88, -0.02, 0.88, 0.24, 0.62, 0.28);
    s.lineTo(0.62, 0.58);
    s.lineTo(-0.22, 0.34);
    s.closePath();
    return s;
  }

  if (kind === "heartTop") {
    s.moveTo(-0.8, 0.48);
    s.bezierCurveTo(-0.34, 0.78, 0.42, 0.7, 0.78, 0.22);
    s.bezierCurveTo(0.94, 0.02, 0.96, -0.2, 0.84, -0.38);
    s.lineTo(0.2, -0.38);
    s.bezierCurveTo(0.12, -0.18, -0.16, -0.18, -0.22, -0.38);
    s.lineTo(-0.8, -0.36);
    s.closePath();
    return s;
  }

  if (kind === "heartMid") {
    s.moveTo(-0.98, 0.02);
    s.lineTo(-0.32, 0.44);
    s.bezierCurveTo(-0.18, 0.64, 0.1, 0.62, 0.16, 0.38);
    s.lineTo(0.62, 0.38);
    s.bezierCurveTo(0.82, -0.06, 0.68, -0.46, 0.34, -0.68);
    s.lineTo(-0.2, -0.36);
    s.bezierCurveTo(-0.32, -0.52, -0.56, -0.44, -0.58, -0.24);
    s.closePath();
    return s;
  }

  // heartBot
  s.moveTo(-0.52, 0.56);
  s.lineTo(0.28, 0.36);
  s.bezierCurveTo(0.46, 0.52, 0.72, 0.38, 0.68, 0.14);
  s.bezierCurveTo(0.46, -0.24, 0.06, -0.54, -0.44, -0.74);
  s.lineTo(-0.52, -0.64);
  s.closePath();
  return s;
}

function easeOutBack(t: number): number {
  const c1 = 1.38;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function PuzzleScrollStage() {
  const outerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressPctRef = useRef<HTMLSpanElement>(null);
  const sculptureRevealRef = useRef<HTMLDivElement>(null);
  const wordLettersRef = useRef<Array<HTMLSpanElement | null>>([]);
  const wordSubRef = useRef<HTMLParagraphElement>(null);

  const progressRef = useRef<number>(0);
  const manualTargetRef = useRef<number | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [assembled, setAssembled] = useState<boolean>(false);

  const activeIndexRef = useRef<number>(0);
  const assembledRef = useRef<boolean>(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setWebglReady(false);
      setActiveIndex(PUZZLE_PIECES.length - 1);
      setAssembled(true);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(1)";
      }
      if (progressPctRef.current) {
        progressPctRef.current.textContent = "100% UNIDO";
      }
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      setAssembled(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 0.15, 7.6);

    // Three-point architectural gallery lighting
    const ambient = new THREE.AmbientLight(0xfff4e6, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe6c8, 2.2);
    keyLight.position.set(4.5, 5.5, 6.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe8a060, 1.5);
    rimLight.position.set(-5.0, 2.0, -3.0);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x58c59a, 1.4, 14);
    fillLight.position.set(-2.5, -2.2, 4.5);
    scene.add(fillLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const pieceMeshes: THREE.Group[] = [];
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.34,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.065,
    };

    PIECE_SPECS.forEach((spec) => {
      const group = new THREE.Group();
      const shape = createPieceShape(spec.shapeKind);
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.center();

      const ceramicMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        roughness: 0.34,
        metalness: 0.16,
        emissive: spec.color,
        emissiveIntensity: 0.08,
      });

      const mesh = new THREE.Mesh(geom, ceramicMat);
      group.add(mesh);

      // Brushed brass edge highlight
      const edgesGeom = new THREE.EdgesGeometry(geom, 24);
      const edgesMat = new THREE.LineBasicMaterial({
        color: spec.rimColor,
        transparent: true,
        opacity: 0.65,
      });
      const edges = new THREE.LineSegments(edgesGeom, edgesMat);
      group.add(edges);

      group.position.set(...spec.start);
      group.rotation.set(...spec.startRot);
      rootGroup.add(group);
      pieceMeshes.push(group);
    });

    // Synaptic golden energy lines linking neighboring pieces
    const linePairs: Array<[number, number]> = [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 4],
      [4, 5],
      [2, 5],
      [0, 6],
      [3, 6],
    ];
    const linePositions = new Float32Array(linePairs.length * 2 * 3);
    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xe8a060,
      transparent: true,
      opacity: 0.45,
    });
    const synapseLines = new THREE.LineSegments(lineGeom, lineMat);
    rootGroup.add(synapseLines);

    // Subtle floating golden motes
    const particleCount = 72;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPositions[i * 3] = Math.cos(theta) * Math.cos(phi) * r;
      pPositions[i * 3 + 1] = Math.sin(phi) * r * 0.9;
      pPositions[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r * 0.55 - 0.5;
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf4c288,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
    });
    const motes = new THREE.Points(pGeom, pMat);
    scene.add(motes);

    const resize = () => {
      if (!renderer || !canvas) return;
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : 540;
      const h = parent ? parent.clientHeight : 520;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerX = Math.max(-1, Math.min(1, nx));
      pointerY = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    // ScrollTrigger choreography
    const isDesktop = window.innerWidth >= 980;
    const ctx = gsap.context(() => {
      if (isDesktop && outerRef.current && pinRef.current) {
        scrollTriggerRef.current = ScrollTrigger.create({
          trigger: outerRef.current,
          start: "top top",
          end: "+=190%",
          pin: pinRef.current,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            manualTargetRef.current = null;
            progressRef.current = self.progress;
          },
        });
      } else if (outerRef.current) {
        scrollTriggerRef.current = ScrollTrigger.create({
          trigger: outerRef.current,
          start: "top 75%",
          end: "bottom 40%",
          scrub: 0.6,
          onUpdate: (self) => {
            if (manualTargetRef.current === null) {
              progressRef.current = self.progress;
            }
          },
        });
      }
    }, outerRef);

    let rafId = 0;
    let isInView = true;
    let displayProgress = 0;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    if (outerRef.current) observer.observe(outerRef.current);

    const applyVisualState = (p: number, elapsed: number) => {
      // Progress HUD
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      if (progressPctRef.current) {
        const pct = Math.round(p * 100);
        progressPctRef.current.textContent =
          pct >= 92 ? "100% UNIDO" : `${pct}% ENCAIXE`;
      }

      // Discrete active piece update (only triggers React state on step change)
      const nextIdx = Math.min(
        PUZZLE_PIECES.length - 1,
        Math.floor(p * PUZZLE_PIECES.length)
      );
      if (nextIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      const nowAssembled = p >= 0.82;
      if (nowAssembled !== assembledRef.current) {
        assembledRef.current = nowAssembled;
        setAssembled(nowAssembled);
      }

      // Animate 7 3D puzzle pieces
      PIECE_SPECS.forEach((spec, idx) => {
        const group = pieceMeshes[idx];
        const rawT = clamp01(
          (p - spec.lockStart) / Math.max(0.01, spec.lockEnd - spec.lockStart)
        );
        const eased = rawT >= 1 ? 1 : easeOutBack(rawT);

        const floatAmp = (1 - rawT) * 0.14;
        const fx = Math.sin(elapsed * 1.1 + idx * 1.3) * floatAmp;
        const fy = Math.cos(elapsed * 1.25 + idx * 1.1) * floatAmp;

        group.position.set(
          THREE.MathUtils.lerp(spec.start[0], spec.target[0], eased) + fx,
          THREE.MathUtils.lerp(spec.start[1], spec.target[1], eased) + fy,
          THREE.MathUtils.lerp(spec.start[2], spec.target[2], eased)
        );

        group.rotation.set(
          THREE.MathUtils.lerp(spec.startRot[0], 0, rawT),
          THREE.MathUtils.lerp(spec.startRot[1], 0, rawT),
          THREE.MathUtils.lerp(spec.startRot[2], 0, rawT)
        );
      });

      // Update synaptic lines connecting pieces
      const posAttr = lineGeom.attributes.position as THREE.BufferAttribute;
      linePairs.forEach(([a, b], i) => {
        const pa = pieceMeshes[a].position;
        const pb = pieceMeshes[b].position;
        posAttr.setXYZ(i * 2, pa.x, pa.y, pa.z);
        posAttr.setXYZ(i * 2 + 1, pb.x, pb.y, pb.z);
      });
      posAttr.needsUpdate = true;

      // Fade WebGL pieces gently into the photorealistic ceramic sculpture at peak (0.78 -> 0.92)
      const revealT = clamp01((p - 0.76) / 0.16);
      lineMat.opacity = Math.max(0, 0.5 * (1 - revealT));

      const webglOpacity = 1 - revealT * 0.92;
      if (canvas) {
        canvas.style.opacity = webglOpacity.toFixed(3);
      }

      if (sculptureRevealRef.current) {
        const sc = 0.88 + revealT * 0.12;
        sculptureRevealRef.current.style.opacity = revealT.toFixed(3);
        sculptureRevealRef.current.style.transform = `translate3d(${
          smoothPointerX * 10
        }px, ${smoothPointerY * 8}px, 0) scale(${sc.toFixed(4)})`;
      }

      // Assemble FLORESCER word letter-by-letter (0.74 -> 0.97)
      wordLettersRef.current.forEach((letterEl, idx) => {
        if (!letterEl) return;
        const start = 0.72 + idx * 0.022;
        const lt = clamp01((p - start) / 0.09);
        const y = (1 - lt) * 20;
        const sc = 0.84 + lt * 0.16;
        letterEl.style.opacity = lt.toFixed(3);
        letterEl.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
      });

      if (wordSubRef.current) {
        const st = clamp01((p - 0.88) / 0.1);
        wordSubRef.current.style.opacity = st.toFixed(3);
        wordSubRef.current.style.transform = `translate3d(0, ${((1 - st) * 10).toFixed(1)}px, 0)`;
      }

      // Gentle 3D camera + group orbit & pointer parallax (strictly clamped facing viewer)
      smoothPointerX += (pointerX - smoothPointerX) * 0.08;
      smoothPointerY += (pointerY - smoothPointerY) * 0.08;

      rootGroup.rotation.y =
        Math.sin(elapsed * 0.45) * 0.09 +
        smoothPointerX * 0.18 +
        (1 - p) * 0.22;
      rootGroup.rotation.x =
        Math.cos(elapsed * 0.35) * 0.04 + smoothPointerY * 0.1;
      rootGroup.position.y = p * 0.28;

      motes.rotation.y = elapsed * 0.07;
      motes.rotation.x = elapsed * 0.03;
    };

    let lastRenderTs = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isInView) return;
      if (now - lastRenderTs < 24) return;
      lastRenderTs = now;

      const elapsed = clock.getElapsedTime();
      const target =
        manualTargetRef.current !== null
          ? manualTargetRef.current
          : progressRef.current;
      displayProgress += (target - displayProgress) * 0.28;
      if (Math.abs(target - displayProgress) < 0.004) {
        displayProgress = target;
      }
      applyVisualState(displayProgress, elapsed);

      if (renderer && displayProgress < 0.96) {
        renderer.render(scene, camera);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      ctx.revert();
      renderer?.dispose();
    };
  }, []);

  const currentPiece = PUZZLE_PIECES[activeIndex] || PUZZLE_PIECES[0];

  const handleJumpPiece = (idx: number) => {
    const targetProgress =
      idx === PUZZLE_PIECES.length - 1 ? 0.99 : (idx + 0.65) / PUZZLE_PIECES.length;
    manualTargetRef.current = targetProgress;
    progressRef.current = targetProgress;
    setActiveIndex(idx);
    const st = scrollTriggerRef.current;
    if (st && window.innerWidth >= 980) {
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section
      id="quebra-cabeca"
      ref={outerRef}
      className="puzzle-stage-outer"
      aria-labelledby="puzzle-heading"
    >
      <div ref={pinRef} className="puzzle-sticky-viewport">
        <div className="puzzle-inner">
          <div className="puzzle-narrative">
            <p className="eyebrow-tag eyebrow-tag--light">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              <span>Role para unir as peças · Experiência 3D</span>
            </p>

            <h2 id="puzzle-heading" className="section-h2 section-h2--light">
              Cada sinal isolado vira <em>sentido quando unido</em>
            </h2>

            <div className="puzzle-progress-bar-wrap">
              <div className="puzzle-progress-track" aria-hidden="true">
                <div ref={progressBarRef} className="puzzle-progress-fill" />
              </div>
              <span ref={progressPctRef} className="puzzle-progress-pct">
                0% ENCAIXE
              </span>
            </div>

            <div className="puzzle-active-card" aria-live="polite">
              <span className="puzzle-active-phase">
                Peça {currentPiece.id} de {PUZZLE_PIECES.length} ·{" "}
                {currentPiece.label}
              </span>
              <h3 className="puzzle-active-title">{currentPiece.phaseTitle}</h3>
              <p className="puzzle-active-desc">{currentPiece.description}</p>
            </div>

            <div
              className="puzzle-pieces-pills"
              role="group"
              aria-label="Etapas do quebra-cabeça da aprendizagem"
            >
              {PUZZLE_PIECES.map((piece, idx) => {
                const isCurrent = idx === activeIndex;
                const isLocked = idx < activeIndex || assembled;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => handleJumpPiece(idx)}
                    className={`puzzle-pill${isCurrent ? " is-current" : ""}${
                      isLocked && !isCurrent ? " is-locked" : ""
                    }`}
                  >
                    <span
                      className="puzzle-pill-dot"
                      style={{ backgroundColor: piece.hex }}
                      aria-hidden="true"
                    />
                    <span>{piece.label}</span>
                  </button>
                );
              })}
            </div>

            {assembled && (
              <div style={{ paddingTop: 6 }}>
                <a
                  href={buildWhatsAppUrl(
                    "Olá, Margareth! Quero unir as peças da aprendizagem do meu filho e saber sobre a avaliação presencial em Santos."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-sm"
                >
                  <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                  <span>Agendar no WhatsApp</span>
                </a>
              </div>
            )}
          </div>

          <div className="puzzle-canvas-stage">
            {webglReady && (
              <canvas
                ref={canvasRef}
                className="puzzle-webgl-canvas"
                aria-label="Animação 3D de sete peças de quebra-cabeça se unindo para formar a escultura Coração-Cérebro"
              />
            )}

            <div
              ref={sculptureRevealRef}
              className="puzzle-sculpture-reveal"
              style={
                !webglReady
                  ? { opacity: 1, transform: "none" }
                  : undefined
              }
            >
              <img
                src="/images/studio/sculpture-heart-mind.webp"
                alt="Escultura Coração-Cérebro formada por 7 peças encaixadas representando ciência e afeto na neuropsicopedagogia"
                width={800}
                height={800}
              />
            </div>

            <div className="puzzle-word-reveal">
              <div className="puzzle-word-letters" aria-label="FLORESCER">
                {REVEAL_WORD.map((char, idx) => (
                  <span
                    key={`${char}-${idx}`}
                    ref={(el) => {
                      wordLettersRef.current[idx] = el;
                    }}
                    className="puzzle-word-letter"
                    style={
                      !webglReady
                        ? { opacity: 1, transform: "none" }
                        : undefined
                    }
                  >
                    {char}
                  </span>
                ))}
              </div>
              <p
                ref={wordSubRef}
                className="puzzle-word-sub"
                style={
                  !webglReady
                    ? { opacity: 1, transform: "none" }
                    : undefined
                }
              >
                Ciência + Afeto: quando cada peça se encontra, a criança aprende
                sem sofrer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
