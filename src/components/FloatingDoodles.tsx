// Fundo decorativo: quebra-cabeça, dinossauro, infinito da neurodiversidade, cérebro,
// raio (TDAH), bloco ABC, coração e estrela flutuando QUASE transparentes nas laterais.
// Camada fixa, sem cliques (pointer-events: none) e longe da coluna de texto central.
type Shape = "puzzle" | "dino" | "infinity" | "brain" | "bolt" | "abc" | "heart" | "star";

const SHAPES: Record<Shape, { viewBox: string; body: React.ReactNode }> = {
  puzzle: {
    viewBox: "0 0 24 24",
    body: (
      <path
        fill="currentColor"
        d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-2 .9-2 2v3.8h1.5c1.49 0 2.7 1.21 2.7 2.7S4.99 16.2 3.5 16.2H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11z"
      />
    ),
  },
  dino: {
    viewBox: "0 0 64 48",
    body: (
      <g fill="currentColor">
        <path d="M44 4c6 0 10 4 10 9 0 3-2 5-5 5h-3v5c0 7-4 12-10 14l2 9h-6l-2-8h-9l-2 8h-6l1-9c-5-2-8-5-10-9L0 32l3-9c1 0 2 1 3 2 2-6 8-10 15-10h11c1-7 6-11 12-11z" />
        <circle cx="47" cy="10" r="1.6" fill="#fff" />
        <path d="M24 15l3-5 3 5zM31 15l3-5 3 5zM17 17l3-4 2 5z" />
      </g>
    ),
  },
  infinity: {
    viewBox: "0 0 32 16",
    body: (
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        d="M8 3c-2.8 0-5 2.2-5 5s2.2 5 5 5c4.5 0 11.5-10 16-10 2.8 0 5 2.2 5 5s-2.2 5-5 5C19.5 13 12.5 3 8 3z"
      />
    ),
  },
  brain: {
    viewBox: "0 0 32 28",
    body: (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4c-1.6-2-5-2-6.3.4C5.8 4 3.6 6.6 4.4 9.4 2 10.6 1.6 14 3.6 15.8 2.4 18.6 4.4 22 7.6 22c.8 2.6 4.6 3.4 7.4 1.4z" />
        <path d="M17 4c1.6-2 5-2 6.3.4 2.9-.4 5.1 2.2 4.3 5 2.4 1.2 2.8 4.6.8 6.4 1.2 2.8-.8 6.2-4 6.2-.8 2.6-4.6 3.4-7.4 1.4z" />
        <path d="M16 4v19.4M9 11c2 0 3 1.4 3 3M23 11c-2 0-3 1.4-3 3" />
      </g>
    ),
  },
  bolt: {
    viewBox: "0 0 24 24",
    body: <path fill="currentColor" d="M13.5 1 4 13.5h6.5L9 23l10-13.5h-6.6z" />,
  },
  abc: {
    viewBox: "0 0 24 24",
    body: (
      <g>
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path fill="currentColor" d="M10.6 6.5h2.8l3.9 11h-2.6l-.8-2.4h-3.8l-.8 2.4H6.7zm.1 6.6h2.6L12 9.2z" />
      </g>
    ),
  },
  heart: {
    viewBox: "0 0 24 24",
    body: (
      <path
        fill="currentColor"
        d="M12 21.4 10.6 20C5.4 15.4 2 12.3 2 8.5 2 5.4 4.4 3 7.5 3c1.7 0 3.4.8 4.5 2.1C13.1 3.8 14.8 3 16.5 3 19.6 3 22 5.4 22 8.5c0 3.8-3.4 6.9-8.6 11.5z"
      />
    ),
  },
  star: {
    viewBox: "0 0 24 24",
    body: <path fill="currentColor" d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" />,
  },
};

// x = posição horizontal em vw (só laterais), y = vh, s = tamanho px, d = duração s, c = cor da paleta
const ITEMS: { shape: Shape; x: number; y: number; s: number; d: number; delay: number; c: string; mobile?: boolean }[] = [
  { shape: "puzzle", x: 2, y: 8, s: 58, d: 19, delay: 0, c: "#A64B2A", mobile: true },
  { shape: "dino", x: 90, y: 14, s: 78, d: 23, delay: -6, c: "#58C59A", mobile: true },
  { shape: "infinity", x: 4, y: 33, s: 64, d: 21, delay: -3, c: "#E8A060" },
  { shape: "star", x: 94, y: 38, s: 34, d: 16, delay: -9, c: "#E8A060", mobile: true },
  { shape: "brain", x: 1.5, y: 55, s: 56, d: 24, delay: -12, c: "#0E355D" },
  { shape: "bolt", x: 92, y: 60, s: 42, d: 17, delay: -4, c: "#C88664" },
  { shape: "abc", x: 5, y: 76, s: 46, d: 20, delay: -8, c: "#58C59A", mobile: true },
  { shape: "heart", x: 91, y: 82, s: 38, d: 18, delay: -2, c: "#A64B2A" },
  { shape: "dino", x: 3, y: 92, s: 60, d: 26, delay: -14, c: "#C88664" },
  { shape: "puzzle", x: 95, y: 92, s: 40, d: 22, delay: -10, c: "#E8A060", mobile: true },
  { shape: "puzzle", x: 88, y: 3, s: 30, d: 15, delay: -7, c: "#0E355D" },
  { shape: "infinity", x: 89, y: 47, s: 50, d: 25, delay: -16, c: "#A64B2A" },
];

export function FloatingDoodles() {
  return (
    <div className="floating-doodles" aria-hidden="true">
      {ITEMS.map((it, i) => {
        const shape = SHAPES[it.shape];
        return (
          <span
            key={i}
            className={`doodle${it.mobile ? " doodle--mobile" : ""}`}
            style={
              {
                left: `${it.x}vw`,
                top: `${it.y}vh`,
                width: it.s,
                color: it.c,
                animationDuration: `${it.d}s`,
                animationDelay: `${it.delay}s`,
              } as React.CSSProperties
            }
          >
            <svg viewBox={shape.viewBox} width="100%" focusable="false">
              {shape.body}
            </svg>
          </span>
        );
      })}
    </div>
  );
}
