"use client";

import { useId, type CSSProperties } from "react";

/**
 * A lótus ilustrada — a flor do fundo do site e da abertura.
 *
 * Nove pétalas largas, de ponta fina, todas nascendo do mesmo pé (100, 112
 * no viewBox) e pintadas de trás para a frente: as de trás em tom de areia,
 * as da frente mais claras, cobrindo as outras como numa flor de verdade.
 * Cada pétala tem dois degradês: do pé à ponta (base clara, ponta rosada) e,
 * por cima, um brilho de lado a lado — a luz vem da direita, a pétala ganha
 * volume. Três nervuras finas; nas da frente, gotas de orvalho.
 *
 * No miolo, entre as de trás e as da frente, a **luz do cálice** (um clarão
 * marfim) e a **coroa de estames** dourados, que aparece no V entre as
 * pétalas da frente. Embaixo, duas folhas boiando, um botão fechado na
 * haste, o reflexo rosado da flor e linhas d'água com reflexos de luz.
 *
 * O desenho é só geometria — a cor e o movimento vêm do CSS de quem usa
 * (globals.css): `--lb-*` dá as cores, `.lb-petal` gira em volta do pé para
 * abrir (cada uma traz `--shut`, o quanto fecha, e `--o`, a vez dela) e
 * `.lb-draw` tem `pathLength` 1 para o traço correr com `stroke-dashoffset`.
 * Assim a abertura anima em CSS desde a primeira pintura, antes do React.
 * Nada aqui dentro anima para sempre: um SVG grande repintando a cada quadro
 * pesa; o que respira (luz, ondas, balanço) é HTML em volta, em camada própria.
 *
 * Pétalas opacas de propósito: transparentes, as sobreposições escureciam o
 * miolo e o texto por cima perdia contraste. Opacas, a da frente esconde a de
 * trás e o tom mais escuro é sempre o da ponta (ver `--lb-tip` no CSS). O
 * brilho e a luz do cálice só clareiam.
 */

const BX = 100;
const BY = 112;

/** `a` ângulo (graus, 0 = em pé), `L` comprimento, `w` largura relativa,
 *  `o` a vez de abrir (as de fora primeiro, o miolo por último), `dew` uma
 *  gota de orvalho (x em larguras, y em comprimentos, raio). */
type Spec = { a: number; L: number; w: number; back?: true; o: number; dew?: [number, number, number] };

/** Ordem de pintura: de trás para a frente. */
const SPECS: Spec[] = [
  { a: -70, L: 52, w: 0.32, back: true, o: 0 },
  { a: 70, L: 52, w: 0.32, back: true, o: 0 },
  { a: -35, L: 74, w: 0.3, back: true, o: 2 },
  { a: 35, L: 74, w: 0.3, back: true, o: 2 },
  { a: 0, L: 86, w: 0.28, back: true, o: 4 },
  { a: -52, L: 64, w: 0.32, o: 1 },
  { a: 52, L: 64, w: 0.32, o: 1, dew: [0.4, -0.55, 1.8] },
  { a: -16, L: 70, w: 0.33, o: 3, dew: [-0.5, -0.6, 2.2] },
  { a: 16, L: 70, w: 0.33, o: 3, dew: [-0.28, -0.34, 1.7] },
];

const f = (n: number) => +n.toFixed(1);

/** Uma pétala de pé, larga no meio e fina na ponta, girada em volta do pé. */
function petal({ a, L, w, dew }: Spec) {
  const W = w * L;
  const r = (a * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const xy = (x: number, y: number) => [f(BX + x * c - y * s), f(BY + x * s + y * c)];
  const p = (x: number, y: number) => xy(x, y).join(" ");
  return {
    d:
      `M${p(0, 0)}C${p(-0.5 * W, -0.06 * L)} ${p(-W, -0.26 * L)} ${p(-W, -0.46 * L)}` +
      `C${p(-W, -0.68 * L)} ${p(-0.3 * W, -0.86 * L)} ${p(0, -L)}` +
      `C${p(0.3 * W, -0.86 * L)} ${p(W, -0.68 * L)} ${p(W, -0.46 * L)}` +
      `C${p(W, -0.26 * L)} ${p(0.5 * W, -0.06 * L)} ${p(0, 0)}Z`,
    veins: [
      `M${p(0, -0.1 * L)}Q${p(0.05 * W, -0.5 * L)} ${p(0, -0.82 * L)}`,
      `M${p(-0.12 * W, -0.14 * L)}Q${p(-0.6 * W, -0.4 * L)} ${p(-0.5 * W, -0.72 * L)}`,
      `M${p(0.12 * W, -0.14 * L)}Q${p(0.6 * W, -0.4 * L)} ${p(0.5 * W, -0.72 * L)}`,
    ],
    tip: xy(0, -L),
    // O brilho atravessa a pétala na parte mais larga, de uma borda à outra.
    across: [xy(-W, -0.46 * L), xy(W, -0.46 * L)],
    drop: dew && { at: xy(dew[0] * W, dew[1] * L), r: dew[2] },
  };
}

/** Folha boiando: uma elipse achatada com o corte em V voltado para a frente. */
function pad(cx: number, cy: number, rx: number, ry: number, cut: [number, number]) {
  const at = (deg: number, k = 1) => {
    const t = (deg * Math.PI) / 180;
    return `${f(cx + rx * k * Math.cos(t))} ${f(cy + ry * k * Math.sin(t))}`;
  };
  return {
    cx,
    cy,
    rx,
    d: `M${cx} ${cy}L${at(cut[0])}A${rx} ${ry} 0 1 0 ${at(cut[1])}Z`,
    veins: [150, 200, 250, 300, 350].map((deg) => `M${cx} ${cy}L${at(deg, 0.8)}`),
  };
}

/** Coroa de estames: filetes em leque saindo do miolo, cada um com a antera
 *  na ponta. Só os do meio aparecem, no V entre as pétalas da frente. */
const STAMENS = Array.from({ length: 17 }, (_, k) => {
  const t = ((-60 + k * 7.5) * Math.PI) / 180;
  const len = 18 - Math.abs(t) * 3 - (k % 2) * 2;
  const [bx, by] = [BX, 67];
  const tip = [f(bx + len * Math.sin(t)), f(by - len * Math.cos(t))];
  return {
    d: `M${bx} ${by}Q${f(bx + len * 0.35 * Math.sin(t))} ${f(by - len * 0.6)} ${tip.join(" ")}`,
    tip,
  };
});

const PETALS = SPECS.map((s) => ({ ...s, ...petal(s) }));
const PADS = [pad(52, 121, 40, 8, [55, 95]), pad(150, 124, 28, 6, [85, 125])];
const WATER = ["M24 134Q100 143 176 134", "M54 142Q100 148 146 142"];
/** Reflexos de luz na água: riscos curtos sobre as linhas. */
const GLINTS = ["M62 138.6h7", "M126 139.4h10", "M90 145.9h5", "M40 135.6h3"];
/** O botão: fechado, na haste que sai da água à esquerda da flor. */
const BUD = {
  stem: "M40 127C37 118 31 109 29 98",
  body: "M29 98C22 94 21 84 31 72C37 82 37 93 29 98Z",
  fold: "M29 97.5C33 92 34 84 31 72",
  sepal: "M29 98C25 97.4 22.8 94.6 22.6 91.4C25.6 93 27.8 95 29 98Z",
};

export function LotusBloom({ className = "" }: { className?: string }) {
  const id = useId();
  const renderPetal = (p: (typeof PETALS)[number], i: number) => {
    return (
      <g
        key={i}
        className="lb-petal"
        style={{ "--shut": `${f(-p.a * 0.8)}deg`, "--o": p.o } as CSSProperties}
      >
        <path d={p.d} fill={`url(#${id}p${i})`} pathLength={1} className="lb-draw lb-edge" />
        <path d={p.d} fill={`url(#${id}s${i})`} />
        {p.veins.map((v) => (
          <path key={v} d={v} pathLength={1} className="lb-draw lb-vein" />
        ))}
        {p.drop && (
          <g className="lb-dew">
            <circle cx={p.drop.at[0]} cy={p.drop.at[1]} r={p.drop.r} fill={`url(#${id}d)`} />
            <circle
              cx={f(p.drop.at[0] - p.drop.r * 0.35)}
              cy={f(p.drop.at[1] - p.drop.r * 0.38)}
              r={f(p.drop.r * 0.3)}
              fill="#fff"
            />
          </g>
        )}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 200 150"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`lotus-bloom ${className}`}
    >
      <defs>
        {PETALS.map((p, i) => (
          <linearGradient
            key={`p${i}`}
            id={`${id}p${i}`}
            gradientUnits="userSpaceOnUse"
            x1={BX}
            y1={BY}
            x2={p.tip[0]}
            y2={p.tip[1]}
          >
            <stop offset="0.1" style={{ stopColor: `rgb(var(${p.back ? "--lb-back-base" : "--lb-base"}))` }} />
            <stop offset="0.6" style={{ stopColor: "rgb(var(--lb-mid))" }} />
            <stop offset="1" style={{ stopColor: `rgb(var(${p.back ? "--lb-back-tip" : "--lb-tip"}))` }} />
          </linearGradient>
        ))}
        {PETALS.map((p, i) => (
          <linearGradient
            key={`s${i}`}
            id={`${id}s${i}`}
            gradientUnits="userSpaceOnUse"
            x1={p.across[0][0]}
            y1={p.across[0][1]}
            x2={p.across[1][0]}
            y2={p.across[1][1]}
          >
            <stop offset="0.42" style={{ stopColor: "rgb(var(--lb-sheen))", stopOpacity: 0 }} />
            <stop offset="0.66" style={{ stopColor: "rgb(var(--lb-sheen))", stopOpacity: "var(--lb-sheen-a)" }} />
            <stop offset="0.92" style={{ stopColor: "rgb(var(--lb-sheen))", stopOpacity: 0 }} />
          </linearGradient>
        ))}
        <radialGradient id={`${id}g`}>
          <stop offset="0" style={{ stopColor: "rgb(var(--lb-glow))", stopOpacity: 1 }} />
          <stop offset="0.5" style={{ stopColor: "rgb(var(--lb-glow))", stopOpacity: 0.6 }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--lb-glow))", stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id={`${id}d`} cx="0.4" cy="0.36" r="0.7">
          <stop offset="0" style={{ stopColor: "#fff" }} />
          <stop offset="0.6" style={{ stopColor: "rgb(var(--lb-base))" }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--lb-tip))" }} />
        </radialGradient>
        <radialGradient id={`${id}r`}>
          <stop offset="0" style={{ stopColor: "rgb(var(--lb-tip))", stopOpacity: 0.55 }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--lb-tip))", stopOpacity: 0 }} />
        </radialGradient>
        {PADS.map((p, i) => (
          <radialGradient
            key={i}
            id={`${id}f${i}`}
            gradientUnits="userSpaceOnUse"
            cx={p.cx}
            cy={p.cy}
            r={p.rx}
          >
            <stop offset="0.2" style={{ stopColor: "rgb(var(--lb-pad))" }} />
            <stop offset="1" style={{ stopColor: "rgb(var(--lb-pad-rim))" }} />
          </radialGradient>
        ))}
        <linearGradient id={`${id}b`} gradientUnits="userSpaceOnUse" x1="29" y1="98" x2="31" y2="72">
          <stop offset="0.1" style={{ stopColor: "rgb(var(--lb-base))" }} />
          <stop offset="0.55" style={{ stopColor: "rgb(var(--lb-mid))" }} />
          <stop offset="1" style={{ stopColor: "rgb(var(--lb-tip))" }} />
        </linearGradient>
      </defs>

      <g className="lb-water" style={{ "--o": 5 } as CSSProperties}>
        <ellipse cx="100" cy="127.5" rx="48" ry="4.5" fill={`url(#${id}r)`} />
        {WATER.map((d) => (
          <path key={d} d={d} pathLength={1} className="lb-draw" />
        ))}
        {GLINTS.map((d) => (
          <path key={d} d={d} pathLength={1} className="lb-draw lb-glint" />
        ))}
      </g>
      {PADS.map((p, i) => (
        <g key={p.d} className="lb-pad" style={{ "--o": 1 + i } as CSSProperties}>
          <path d={p.d} fill={`url(#${id}f${i})`} pathLength={1} className="lb-draw" />
          {p.veins.map((v) => (
            <path key={v} d={v} pathLength={1} className="lb-draw lb-vein" />
          ))}
        </g>
      ))}
      <g className="lb-bud" style={{ "--o": 4 } as CSSProperties}>
        <path d={BUD.stem} pathLength={1} className="lb-draw lb-stem" />
        <path d={BUD.body} fill={`url(#${id}b)`} pathLength={1} className="lb-draw lb-edge" />
        <path d={BUD.fold} pathLength={1} className="lb-draw lb-vein" />
        <path d={BUD.sepal} className="lb-sepal" />
      </g>

      {PETALS.map((p, i) => p.back && renderPetal(p, i))}

      {/* O miolo abre por último, junto com a pétala do meio. */}
      <g className="lb-petal" style={{ "--shut": "0deg", "--o": 4 } as CSSProperties}>
        <ellipse cx="100" cy="54" rx="26" ry="28" fill={`url(#${id}g)`} />
        {STAMENS.map((s) => (
          <path key={s.d} d={s.d} className="lb-stamen" />
        ))}
        {STAMENS.map((s) => (
          <circle key={s.d} cx={s.tip[0]} cy={s.tip[1]} r="1.1" className="lb-anther" />
        ))}
      </g>

      {PETALS.map((p, i) => !p.back && renderPetal(p, i))}
    </svg>
  );
}
