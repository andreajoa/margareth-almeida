"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Play, ArrowCounterClockwise, Sparkle, WhatsappLogo } from "@phosphor-icons/react";
import { buildWhatsAppUrl } from "@/data/margarethData";

const LETTERS = ["F", "L", "O", "R", "E", "S", "C", "E", "R"] as const;

interface JigsawTileSpec {
  letter: string;
  signal: string;
  meaning: string;
  bgHex: string;
  fgHex: string;
  rimHex: number;
  // Classic puzzle edges: +1 = outward tab, -1 = inward blank, 0 = flat
  leftEdge: -1 | 0 | 1;
  rightEdge: -1 | 0 | 1;
  topEdge: -1 | 0 | 1;
  bottomEdge: -1 | 0 | 1;
  targetX: number;
  targetY: number;
  startX: number;
  startY: number;
  startZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  lockStart: number;
  lockEnd: number;
}

const TILE_W = 1.02;
const TILE_H = 1.18;
const TILE_STEP = 1.03;

const TILES: JigsawTileSpec[] = [
  {
    letter: "F",
    signal: "Leitura travada?",
    meaning: "Foco & Consciência Fonológica",
    bgHex: "#102D47",
    fgHex: "#FBECDF",
    rimHex: 0xe18f64,
    leftEdge: 0,
    rightEdge: 1,
    topEdge: 1,
    bottomEdge: 0,
    targetX: -4 * TILE_STEP,
    targetY: -0.35,
    startX: -6.8,
    startY: 3.4,
    startZ: 2.8,
    rotX: 0.9,
    rotY: -1.2,
    rotZ: 0.65,
    lockStart: 0.05,
    lockEnd: 0.24,
  },
  {
    letter: "L",
    signal: "Troca letras?",
    meaning: "Linguagem & Escrita",
    bgHex: "#193F61",
    fgHex: "#FBECDF",
    rimHex: 0xe18f64,
    leftEdge: -1,
    rightEdge: 1,
    topEdge: 0,
    bottomEdge: -1,
    targetX: -3 * TILE_STEP,
    targetY: -0.35,
    startX: -4.9,
    startY: -3.2,
    startZ: 3.4,
    rotX: -0.85,
    rotY: 1.05,
    rotZ: -0.55,
    lockStart: 0.11,
    lockEnd: 0.3,
  },
  {
    letter: "O",
    signal: "Esquece tudo?",
    meaning: "Organização & Memória",
    bgHex: "#102D47",
    fgHex: "#FBECDF",
    rimHex: 0xe18f64,
    leftEdge: -1,
    rightEdge: 1,
    topEdge: 1,
    bottomEdge: 0,
    targetX: -2 * TILE_STEP,
    targetY: -0.35,
    startX: -3.4,
    startY: 3.8,
    startZ: -2.4,
    rotX: 1.1,
    rotY: 0.75,
    rotZ: 0.4,
    lockStart: 0.17,
    lockEnd: 0.36,
  },
  {
    letter: "R",
    signal: "Rotina tensa?",
    meaning: "Rotina & Funções Executivas",
    bgHex: "#1D486D",
    fgHex: "#FBECDF",
    rimHex: 0xe18f64,
    leftEdge: -1,
    rightEdge: 1,
    topEdge: 0,
    bottomEdge: 1,
    targetX: -1 * TILE_STEP,
    targetY: -0.35,
    startX: -1.8,
    startY: -3.5,
    startZ: 2.1,
    rotX: -0.7,
    rotY: -0.95,
    rotZ: 0.5,
    lockStart: 0.23,
    lockEnd: 0.42,
  },
  {
    letter: "E",
    signal: "Choro ao estudar?",
    meaning: "Escuta & Vínculo Seguro",
    bgHex: "#FBECDF",
    fgHex: "#BB4911",
    rimHex: 0xbb4911,
    leftEdge: -1,
    rightEdge: 1,
    topEdge: 1,
    bottomEdge: 0,
    targetX: 0,
    targetY: -0.35,
    startX: 0.15,
    startY: 4.1,
    startZ: 3.9,
    rotX: 0.95,
    rotY: 1.35,
    rotZ: -0.6,
    lockStart: 0.29,
    lockEnd: 0.48,
  },
  {
    letter: "S",
    signal: "Crises após aula?",
    meaning: "Suporte Sensorial (TEA/TDAH)",
    bgHex: "#BB4911",
    fgHex: "#FDF6EF",
    rimHex: 0xfbecdf,
    leftEdge: -1,
    rightEdge: 1,
    topEdge: 0,
    bottomEdge: -1,
    targetX: 1 * TILE_STEP,
    targetY: -0.35,
    startX: 2.3,
    startY: -3.6,
    startZ: -1.8,
    rotX: -1.0,
    rotY: -0.8,
    rotZ: 0.45,
    lockStart: 0.35,
    lockEnd: 0.54,
  },
  {
    letter: "C",
    signal: "Sem laudo ainda?",
    meaning: "Ciência & Avaliação Clínica",
    bgHex: "#D15B1D",
    fgHex: "#FDF6EF",
    rimHex: 0xfbecdf,
    leftEdge: -1,
    rightEdge: 1,
    topEdge: 1,
    bottomEdge: 0,
    targetX: 2 * TILE_STEP,
    targetY: -0.35,
    startX: 3.8,
    startY: 3.5,
    startZ: 2.6,
    rotX: 0.8,
    rotY: -1.15,
    rotZ: -0.5,
    lockStart: 0.41,
    lockEnd: 0.6,
  },
  {
    letter: "E",
    signal: "Escola sinalizou?",
    meaning: "Estratégias Família + Escola",
    bgHex: "#BB4911",
    fgHex: "#FDF6EF",
    rimHex: 0xfbecdf,
    leftEdge: -1,
    rightEdge: 1,
    topEdge: 0,
    bottomEdge: 1,
    targetX: 3 * TILE_STEP,
    targetY: -0.35,
    startX: 5.2,
    startY: -3.1,
    startZ: 3.1,
    rotX: -0.75,
    rotY: 0.9,
    rotZ: 0.65,
    lockStart: 0.47,
    lockEnd: 0.66,
  },
  {
    letter: "R",
    signal: "Autoestima baixa?",
    meaning: "Realização & Autonomia",
    bgHex: "#E18F64",
    fgHex: "#0A2136",
    rimHex: 0xfbecdf,
    leftEdge: -1,
    rightEdge: 0,
    topEdge: 1,
    bottomEdge: 0,
    targetX: 4 * TILE_STEP,
    targetY: -0.35,
    startX: 6.9,
    startY: 3.1,
    startZ: 2.2,
    rotX: 0.9,
    rotY: 1.25,
    rotZ: -0.55,
    lockStart: 0.53,
    lockEnd: 0.72,
  },
];

const STAGES = [
  {
    range: [0, 0.25],
    badge: "FASE 01 · SINAIS SOLTOS",
    title: "Quando a família vê peças desconectadas",
    copy: "Desatenção, choro ao estudar, troca de letras ou cansaço extremo parecem problemas separados. Role para ver o que acontece quando investigamos o cérebro que aprende.",
  },
  {
    range: [0.25, 0.66],
    badge: "FASE 02 · CONEXÃO NEUROPSICOPEDAGÓGICA",
    title: "Cada função cognitiva encontra seu encaixe",
    copy: "Atenção, memória operacional, linguagem, funções executivas, acolhimento familiar e parceria escolar se conectam peça por peça em 3D.",
  },
  {
    range: [0.66, 0.84],
    badge: "FASE 03 · A PALAVRA SE REVELA",
    title: "O quebra-cabeça forma FLORESCER",
    copy: "Quando as peças deixam de competir e passam a trabalhar juntas, a criança descobre que é capaz e transforma bloqueio em confiança.",
  },
  {
    range: [0.84, 1.01],
    badge: "CLÍMAX · CIÊNCIA + AFETO UNIDOS",
    title: "Coração e Cérebro no mesmo propósito",
    copy: "É isso que o atendimento neuropsicopedagógico presencial em Santos constrói: base científica de um lado, acolhimento humano do outro.",
  },
] as const;

function createJigsawShape(spec: JigsawTileSpec): THREE.Shape {
  const hw = TILE_W / 2;
  const hh = TILE_H / 2;
  const r = 0.08;
  const tabNeck = 0.12;
  const tabDepth = 0.19;
  const tabBulb = 0.17;

  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hh);

  // Bottom edge (-hw -> +hw)
  if (spec.bottomEdge !== 0) {
    const dir = spec.bottomEdge; // +1 outward (down), -1 inward (up)
    s.lineTo(-tabNeck, -hh);
    s.bezierCurveTo(
      -tabBulb,
      -hh - dir * tabDepth * 0.4,
      -tabBulb * 1.15,
      -hh - dir * tabDepth,
      0,
      -hh - dir * tabDepth
    );
    s.bezierCurveTo(
      tabBulb * 1.15,
      -hh - dir * tabDepth,
      tabBulb,
      -hh - dir * tabDepth * 0.4,
      tabNeck,
      -hh
    );
  }
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);

  // Right edge (-hh -> +hh)
  if (spec.rightEdge !== 0) {
    const dir = spec.rightEdge; // +1 outward (right), -1 inward (left)
    s.lineTo(hw, -tabNeck);
    s.bezierCurveTo(
      hw + dir * tabDepth * 0.4,
      -tabBulb,
      hw + dir * tabDepth,
      -tabBulb * 1.15,
      hw + dir * tabDepth,
      0
    );
    s.bezierCurveTo(
      hw + dir * tabDepth,
      tabBulb * 1.15,
      hw + dir * tabDepth * 0.4,
      tabBulb,
      hw,
      tabNeck
    );
  }
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);

  // Top edge (+hw -> -hw)
  if (spec.topEdge !== 0) {
    const dir = spec.topEdge; // +1 outward (up), -1 inward (down)
    s.lineTo(tabNeck, hh);
    s.bezierCurveTo(
      tabBulb,
      hh + dir * tabDepth * 0.4,
      tabBulb * 1.15,
      hh + dir * tabDepth,
      0,
      hh + dir * tabDepth
    );
    s.bezierCurveTo(
      -tabBulb * 1.15,
      hh + dir * tabDepth,
      -tabBulb,
      hh + dir * tabDepth * 0.4,
      -tabNeck,
      hh
    );
  }
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);

  // Left edge (+hh -> -hh)
  if (spec.leftEdge !== 0) {
    const dir = spec.leftEdge; // +1 outward (left), -1 inward (right)
    s.lineTo(-hw, tabNeck);
    s.bezierCurveTo(
      -hw - dir * tabDepth * 0.4,
      tabBulb,
      -hw - dir * tabDepth,
      tabBulb * 1.15,
      -hw - dir * tabDepth,
      0
    );
    s.bezierCurveTo(
      -hw - dir * tabDepth,
      -tabBulb * 1.15,
      -hw - dir * tabDepth * 0.4,
      -tabBulb,
      -hw,
      -tabNeck
    );
  }
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  return s;
}

function createLetterFaceTexture(spec: JigsawTileSpec): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (ctx) {
    // Rich ceramic matte surface gradient
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, spec.bgHex);
    grad.addColorStop(1, spec.bgHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle tactile radial sheen
    const sheen = ctx.createRadialGradient(
      size * 0.35,
      size * 0.28,
      20,
      size * 0.5,
      size * 0.5,
      size * 0.7
    );
    sheen.addColorStop(0, "rgba(255,255,255,0.16)");
    sheen.addColorStop(1, "rgba(0,0,0,0.12)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, size, size);

    // Fine ceramic inner frame border
    ctx.strokeStyle = "rgba(251, 236, 223, 0.24)";
    ctx.lineWidth = 6;
    ctx.strokeRect(46, 46, size - 92, size - 92);

    // Crisp embossed serif letter
    ctx.fillStyle = spec.fgHex;
    ctx.font = "700 250px Georgia, 'Cormorant Garamond', serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.28)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.fillText(spec.letter, size / 2, size / 2 + 12);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function easeOutBack(t: number): number {
  const c1 = 1.45;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function PuzzleScrollStage() {
  const trackRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressPctRef = useRef<HTMLSpanElement>(null);
  const crestWrapRef = useRef<HTMLDivElement>(null);
  const climaxCaptionRef = useRef<HTMLDivElement>(null);
  const signalBannerRef = useRef<HTMLDivElement>(null);

  const [stageIdx, setStageIdx] = useState(0);
  const [lockedCount, setLockedCount] = useState(0);
  const [webglReady, setWebglReady] = useState(true);
  const [autoPlaying, setAutoPlaying] = useState(false);

  const stageIdxRef = useRef(0);
  const lockedCountRef = useRef(0);
  const manualProgressRef = useRef<number | null>(null);
  const autoPlayRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setWebglReady(false);
      setStageIdx(3);
      setLockedCount(LETTERS.length);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(1)";
      }
      if (progressPctRef.current) {
        progressPctRef.current.textContent = "9 / 9 PEÇAS UNIDAS";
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
      setStageIdx(3);
      setLockedCount(LETTERS.length);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 60);
    camera.position.set(0, 0.25, 11.4);

    // Rich architectural 3-point gallery lighting
    const hemi = new THREE.HemisphereLight(0xfbecdf, 0x0a2136, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1e2, 2.3);
    keyLight.position.set(5, 7, 9);
    scene.add(keyLight);

    const warmRim = new THREE.DirectionalLight(0xe18f64, 1.9);
    warmRim.position.set(-7, 3, 2);
    scene.add(warmRim);

    const sweepLight = new THREE.PointLight(0xffcfa6, 3.2, 22);
    sweepLight.position.set(0, 1.5, 4.5);
    scene.add(sweepLight);

    const puzzleGroup = new THREE.Group();
    scene.add(puzzleGroup);

    const extrudeOpts: THREE.ExtrudeGeometryOptions = {
      depth: 0.28,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.042,
      bevelThickness: 0.048,
    };

    const tileGroups: THREE.Group[] = [];
    const createdTextures: THREE.CanvasTexture[] = [];

    TILES.forEach((spec) => {
      const group = new THREE.Group();
      const shape = createJigsawShape(spec);
      const geom = new THREE.ExtrudeGeometry(shape, extrudeOpts);
      geom.center();

      // Normalize UVs on front face so canvas texture centers cleanly on the puzzle tile
      const pos = geom.attributes.position;
      const uv = geom.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        uv.setXY(i, x / (TILE_W * 1.25) + 0.5, y / (TILE_H * 1.25) + 0.5);
      }
      uv.needsUpdate = true;

      const faceTex = createLetterFaceTexture(spec);
      createdTextures.push(faceTex);

      const frontMat = new THREE.MeshStandardMaterial({
        map: faceTex,
        roughness: 0.3,
        metalness: 0.14,
      });

      const sideMat = new THREE.MeshStandardMaterial({
        color: spec.rimHex,
        roughness: 0.28,
        metalness: 0.52,
      });

      const mesh = new THREE.Mesh(geom, [frontMat, sideMat]);
      group.add(mesh);

      // Subtle glowing ceramic outline
      const edgesGeom = new THREE.EdgesGeometry(geom, 28);
      const edgesMat = new THREE.LineBasicMaterial({
        color: spec.rimHex,
        transparent: true,
        opacity: 0.5,
      });
      group.add(new THREE.LineSegments(edgesGeom, edgesMat));

      group.position.set(spec.startX, spec.startY, spec.startZ);
      group.rotation.set(spec.rotX, spec.rotY, spec.rotZ);
      puzzleGroup.add(group);
      tileGroups.push(group);
    });

    // Synaptic energy lines connecting adjacent jigsaw pieces (0-1, 1-2, ..., 7-8)
    const linkCount = TILES.length - 1;
    const lineCoords = new Float32Array(linkCount * 2 * 3);
    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute("position", new THREE.BufferAttribute(lineCoords, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xe18f64,
      transparent: true,
      opacity: 0.65,
    });
    const synapseLines = new THREE.LineSegments(lineGeom, lineMat);
    puzzleGroup.add(synapseLines);

    // Floating warm peach & cream 3D starfield / synaptic particles
    const moteCount = 110;
    const moteCoords = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      moteCoords[i * 3] = (Math.random() - 0.5) * 16;
      moteCoords[i * 3 + 1] = (Math.random() - 0.5) * 9;
      moteCoords[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
    }
    const moteGeom = new THREE.BufferGeometry();
    moteGeom.setAttribute("position", new THREE.BufferAttribute(moteCoords, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xf4cfa9,
      size: 0.065,
      transparent: true,
      opacity: 0.65,
    });
    const motes = new THREE.Points(moteGeom, moteMat);
    scene.add(motes);

    const resize = () => {
      if (!renderer || !canvas) return;
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      // Responsive camera pullback so all 9 FLORESCER jigsaw tiles fit cleanly on every screen width
      const fitDist = w < 640 ? 19.2 : w < 1024 ? 15.2 : 11.4;
      camera.position.z = fitDist;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;

    const onPointerMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1440;
      const h = window.innerHeight || 900;
      pointerX = Math.max(-1, Math.min(1, (e.clientX / w - 0.5) * 2));
      pointerY = Math.max(-1, Math.min(1, (e.clientY / h - 0.5) * 2));
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    // 100% bulletproof native scroll-progress calculation (zero GSAP pin conflicts!)
    const readScrollProgress = (): number => {
      const track = trackRef.current;
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      return clamp01(-rect.top / totalScrollable);
    };

    let isVisible = true;
    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { rootMargin: "220px 0px" }
    );
    if (trackRef.current) obs.observe(trackRef.current);

    let displayP = readScrollProgress();
    let rafId = 0;
    const clock = new THREE.Clock();

    const onScroll = () => {
      // Scrolling manually cancels autoplay override immediately
      if (autoPlayRef.current) {
        autoPlayRef.current = false;
        setAutoPlaying(false);
      }
      manualProgressRef.current = null;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!isVisible) return;

      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      let targetP: number;
      if (autoPlayRef.current) {
        const nextAuto = (manualProgressRef.current ?? displayP) + dt * 0.24;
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

      displayP += (targetP - displayP) * 0.16;
      if (Math.abs(targetP - displayP) < 0.002) displayP = targetP;

      // Update HUD progress bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${displayP.toFixed(4)})`;
      }

      // Compute locked pieces count
      let locked = 0;
      TILES.forEach((spec, idx) => {
        const g = tileGroups[idx];
        const rawT = clamp01(
          (displayP - spec.lockStart) / Math.max(0.01, spec.lockEnd - spec.lockStart)
        );
        if (rawT >= 0.96) locked++;
        const easedPos = rawT >= 1 ? 1 : easeOutBack(rawT);

        // Gentle breathing drift when unlocked
        const drift = (1 - rawT) * 0.22;
        const dx = Math.sin(elapsed * 1.15 + idx * 0.9) * drift;
        const dy = Math.cos(elapsed * 1.3 + idx * 1.2) * drift;

        // When final crest rises (0.76 -> 0.95), lower the locked FLORESCER bar cleanly below the crest
        const climaxShift = clamp01((displayP - 0.74) / 0.18);
        const finalY = THREE.MathUtils.lerp(spec.targetY, -1.55, climaxShift);

        const targetZ = idx % 2 === 0 ? 0.015 : -0.015;
        g.position.set(
          THREE.MathUtils.lerp(spec.startX, spec.targetX, easedPos) + dx,
          THREE.MathUtils.lerp(spec.startY, finalY, easedPos) + dy,
          THREE.MathUtils.lerp(spec.startZ, targetZ, rawT)
        );

        // Subtle celebratory wave once locked
        const wave =
          rawT >= 1 ? Math.sin(elapsed * 2.2 - idx * 0.45) * 0.035 : 0;
        g.position.y += wave;

        g.rotation.set(
          THREE.MathUtils.lerp(spec.rotX, 0, rawT),
          THREE.MathUtils.lerp(spec.rotY, 0, rawT),
          THREE.MathUtils.lerp(spec.rotZ, 0, rawT)
        );
      });

      if (locked !== lockedCountRef.current) {
        lockedCountRef.current = locked;
        setLockedCount(locked);
      }

      if (progressPctRef.current) {
        progressPctRef.current.textContent =
          locked === LETTERS.length
            ? "FLORESCER · 9 / 9 UNIDAS"
            : `${locked} / ${LETTERS.length} PEÇAS ENCAIXADAS`;
      }

      // Discrete narrative stage update
      let nextStage = 0;
      for (let i = 0; i < STAGES.length; i++) {
        if (displayP >= STAGES[i].range[0] && displayP < STAGES[i].range[1]) {
          nextStage = i;
          break;
        }
      }
      if (nextStage !== stageIdxRef.current) {
        stageIdxRef.current = nextStage;
        setStageIdx(nextStage);
      }

      // Update glowing synaptic connector threads between adjacent jigsaw pieces
      const attr = lineGeom.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < linkCount; i++) {
        const a = tileGroups[i].position;
        const b = tileGroups[i + 1].position;
        attr.setXYZ(i * 2, a.x, a.y, a.z);
        attr.setXYZ(i * 2 + 1, b.x, b.y, b.z);
      }
      attr.needsUpdate = true;
      lineMat.opacity = clamp01(0.75 * (1 - clamp01((displayP - 0.68) / 0.14)));

      // Sweep warm studio spotlight across the locked FLORESCER letters
      sweepLight.position.x = Math.sin(elapsed * 0.9) * 5.2;
      sweepLight.intensity = 2.4 + clamp01((displayP - 0.65) / 0.25) * 2.4;

      // Subtle 3D pointer tilt (strictly clamped facing viewer!)
      smoothPX += (pointerX - smoothPX) * 0.07;
      smoothPY += (pointerY - smoothPY) * 0.07;
      puzzleGroup.rotation.y =
        smoothPX * 0.16 + Math.sin(elapsed * 0.4) * 0.04;
      puzzleGroup.rotation.x = smoothPY * 0.09;

      motes.rotation.y = elapsed * 0.04;

      // Reveal the photorealistic Heart-Mind ceramic sculpture crest above FLORESCER (0.76 -> 0.94)
      const crestT = clamp01((displayP - 0.75) / 0.17);
      if (crestWrapRef.current) {
        const sc = 0.72 + crestT * 0.28;
        const ty = (1 - crestT) * 34;
        crestWrapRef.current.style.opacity = crestT.toFixed(3);
        crestWrapRef.current.style.transform = `translate3d(${(
          smoothPX * 12
        ).toFixed(1)}px, ${(ty + smoothPY * 8).toFixed(1)}px, 0) scale(${sc.toFixed(
          4
        )})`;
      }

      if (climaxCaptionRef.current) {
        const capT = clamp01((displayP - 0.78) / 0.12);
        climaxCaptionRef.current.style.opacity = capT.toFixed(3);
        climaxCaptionRef.current.style.transform = `translate3d(0, ${(
          (1 - capT) *
          14
        ).toFixed(1)}px, 0)`;
      }

      if (signalBannerRef.current) {
        const sigFade = 1 - clamp01((displayP - 0.62) / 0.16);
        signalBannerRef.current.style.opacity = sigFade.toFixed(3);
      }

      if (renderer) renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      createdTextures.forEach((t) => t.dispose());
      renderer?.dispose();
    };
  }, []);

  const currentStage = STAGES[stageIdx] || STAGES[0];

  const handleToggleAutoPlay = () => {
    if (autoPlayRef.current) {
      autoPlayRef.current = false;
      setAutoPlaying(false);
      return;
    }
    const startFrom =
      lockedCount >= LETTERS.length ? 0 : (manualProgressRef.current ?? 0);
    manualProgressRef.current = startFrom;
    autoPlayRef.current = true;
    setAutoPlaying(true);
  };

  const handleJumpPercent = (pct: number) => {
    autoPlayRef.current = false;
    setAutoPlaying(false);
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
      className="puzzle-cinema-track"
      aria-labelledby="puzzle-heading"
    >
      <div className="puzzle-cinema-sticky">
        {/* Full-bleed live Three.js 3D Jigsaw Canvas */}
        {webglReady && (
          <canvas
            ref={canvasRef}
            className="puzzle-cinema-canvas"
            aria-label="Animação 3D interativa de 9 peças de quebra-cabeça formando a palavra FLORESCER e a escultura Coração-Cérebro"
          />
        )}

        {/* Top editorial HUD */}
        <div className="puzzle-hud-top container">
          <div className="puzzle-hud-heading">
            <p className="eyebrow-tag eyebrow-tag--light">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              <span>{currentStage.badge}</span>
            </p>
            <h2 id="puzzle-heading" className="puzzle-hud-title">
              {currentStage.title}
            </h2>
            <p className="puzzle-hud-copy">{currentStage.copy}</p>
          </div>

          <div className="puzzle-hud-controls">
            <div className="puzzle-progress-bar-wrap">
              <div className="puzzle-progress-track" aria-hidden="true">
                <div ref={progressBarRef} className="puzzle-progress-fill" />
              </div>
              <span ref={progressPctRef} className="puzzle-progress-pct">
                0 / 9 PEÇAS ENCAIXADAS
              </span>
            </div>

            <div className="puzzle-control-row">
              <button
                type="button"
                onClick={handleToggleAutoPlay}
                className="puzzle-action-chip"
              >
                {lockedCount >= LETTERS.length && !autoPlaying ? (
                  <>
                    <ArrowCounterClockwise size={15} weight="bold" />
                    <span>Rever montagem 3D</span>
                  </>
                ) : (
                  <>
                    <Play size={15} weight="fill" />
                    <span>
                      {autoPlaying ? "Montando em 3D..." : "Animar encaixe"}
                    </span>
                  </>
                )}
              </button>

              <div className="puzzle-letter-dots" aria-label="Peças da palavra FLORESCER">
                {TILES.map((tile, i) => {
                  const isLocked = i < lockedCount;
                  const pct =
                    i === TILES.length - 1
                      ? 0.96
                      : (tile.lockEnd + 0.02);
                  return (
                    <button
                      key={`${tile.letter}-${i}`}
                      type="button"
                      title={`Peça ${tile.letter}: ${tile.meaning}`}
                      onClick={() => handleJumpPercent(pct)}
                      className={`puzzle-letter-dot${isLocked ? " is-locked" : ""}`}
                    >
                      {tile.letter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Center-top photorealistic Heart-Mind 3D ceramic sculpture crest (rises at climax above FLORESCER) */}
        <div
          ref={crestWrapRef}
          className="puzzle-crest-reveal"
          style={
            !webglReady ? { opacity: 1, transform: "none" } : undefined
          }
        >
          <img
            src="/images/studio/sculpture-heart-mind.webp"
            alt="Escultura 3D Coração-Cérebro formada na paleta @neuromargarethapoio unindo ciência e afeto"
            width={540}
            height={540}
          />
        </div>

        {/* Floating signal tags visible while pieces are assembling */}
        <div ref={signalBannerRef} className="puzzle-signals-ribbon" aria-hidden="true">
          {TILES.slice(0, 6).map((t, i) => (
            <span
              key={`${t.signal}-${i}`}
              className={`puzzle-signal-tag${i < lockedCount ? " is-resolved" : ""}`}
            >
              {i < lockedCount ? t.meaning : t.signal}
            </span>
          ))}
        </div>

        {/* Reduced-motion fallback wordmark */}
        {!webglReady && (
          <div className="puzzle-static-wordmark" aria-hidden="true">
            {LETTERS.map((ch, idx) => (
              <span key={`${ch}-${idx}`}>{ch}</span>
            ))}
          </div>
        )}

        {/* Bottom Climax CTA revealed once FLORESCER + Heart-Mind unite */}
        <div
          ref={climaxCaptionRef}
          className="puzzle-climax-bar"
          style={
            !webglReady ? { opacity: 1, transform: "none" } : undefined
          }
        >
          <p className="puzzle-climax-line">
            <strong>FLORESCER:</strong> quando cada peça se conecta no
            atendimento neuropsicopedagógico, seu filho aprende sem sofrer.
          </p>
          <a
            href={buildWhatsAppUrl(
              "Olá, Margareth! Quero unir as peças da aprendizagem do meu filho com atendimento neuropsicopedagógico presencial em Santos."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-sm"
          >
            <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
