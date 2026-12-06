"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { LotusBloom } from "@/components/ui/LotusBloom";
import { useIntroReady } from "@/lib/intro";

/**
 * O fundo do site, fixo atrás de todo o conteúdo, de baixo para cima:
 *
 * 1. **Luz** — três manchas quentes da paleta, paradas: dourado no alto à
 *    direita, de onde vem a luz; rosado à esquerda; sálvia bem leve embaixo.
 * 2. **Véu e raios** — faixas de aurora da paleta cruzando o papel na
 *    diagonal (`.ambient-veil`, a ideia dos fundos Aurora do 21st.dev em CSS,
 *    parado) e feixes de luz da manhã descendo do canto de cima, como sol
 *    entrando pela janela do espaço. Um `conic-gradient` pintado uma vez que
 *    só gira e respira (`.ambient-rays`). Referência: os fundos SideRays e
 *    LightRays do React Bits, refeitos em CSS — eles são WebGL, com laço
 *    próprio, e aqui o fundo não pode ter um segundo laço (DESIGN.md).
 * 3. **Lótus** — duas flores ilustradas (`LotusBloom`) boiando entre folhas,
 *    que **desabrocham** quando a abertura termina: as pétalas partem fechadas
 *    e abrem de fora para dentro enquanto o contorno dourado se desenha. Atrás,
 *    uma luz que respira; embaixo, ondas que se abrem na água. Depois a flor
 *    boia (`.lotus-sway`) e sobe com a rolagem, cada uma num ritmo.
 * 4. **Pétalas e pólen** — cinco pétalas soltas caindo devagar, virando no
 *    ar, e quatro pontinhos de luz dourada subindo da flor e piscando (CSS).
 *
 * Orçamento de movimento: cada animação infinita custa em todo quadro,
 * principalmente na rolagem. Só anima o que se vê animar — luz, manchas e
 * véu ficam parados (ver o topo do bloco "Fundo da marca" em globals.css).
 * 5. **Papel** — grão fino por cima de tudo (`.ambient-grain`).
 *
 * As faixas opacas (cartões, `bg-sand`) cobrem o fundo; ele aparece nas seções
 * lisas e por trás das faixas translúcidas.
 *
 * Movimento reduzido: tudo para e as pétalas soltas somem (globals.css); as
 * flores aparecem já abertas.
 */
export function BrandBackground() {
  const ready = useIntroReady();
  const calm = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();

  // Pelo progresso da página (0 → 1), não pelos pixels: numa página curta ou
  // longa a flor anda o mesmo trecho e nunca some de repente.
  const aY = useTransform(scrollYProgress, [0, 1], ["0vh", "-24vh"]);
  const bY = useTransform(scrollYProgress, [0, 1], ["8vh", "-30vh"]);

  return (
    <div aria-hidden className="ambient">
      <span className="ambient-blob ambient-a" />
      <span className="ambient-blob ambient-b" />
      <span className="ambient-blob ambient-c" />
      <span className="ambient-veil" />
      <span className="ambient-rays" />

      <motion.div className="lotus lotus-a" style={calm ? undefined : { y: aY }}>
        <Pond ready={ready} />
      </motion.div>
      <motion.div className="lotus lotus-b" style={calm ? undefined : { y: bY }}>
        <Pond ready={ready} />
      </motion.div>

      {PETALS.map((p, i) => (
        <span
          key={i}
          className={`petal ${p.c}`}
          style={
            {
              "--x": p.x,
              "--s": p.s,
              "--d": `${p.d}s`,
              "--delay": `${p.delay}s`,
              "--dx": p.dx,
              "--r": p.r,
              "--o": p.o,
            } as React.CSSProperties
          }
        >
          <svg viewBox="0 0 12 18">
            <path d="M6 17.5C1.2 13.8.4 6.6 6 .5c5.6 6.1 4.8 13.3 0 17Z" fill="currentColor" />
            <path d="M6 3.5v11" stroke="white" strokeOpacity=".5" strokeWidth=".6" strokeLinecap="round" />
          </svg>
        </span>
      ))}

      {MOTES.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={
            {
              "--x": m.x,
              "--y": m.y,
              "--s": m.s,
              "--d": `${m.d}s`,
              "--delay": `${m.delay}s`,
              "--dx": m.dx,
              "--o": m.o,
            } as React.CSSProperties
          }
        />
      ))}

      <span className="ambient-grain" />
    </div>
  );
}

/** Atraso negativo: ao abrir o site, as pétalas já estão no meio do caminho. */
const PETALS = [
  { x: "8%", s: "0.9rem", d: 38, delay: -6, dx: "9vw", r: "160deg", o: 0.5, c: "text-terracotta-light" },
  { x: "37%", s: "1.05rem", d: 50, delay: -14, dx: "12vw", r: "200deg", o: 0.42, c: "text-terracotta-light" },
  { x: "52%", s: "0.75rem", d: 41, delay: -33, dx: "7vw", r: "-180deg", o: 0.45, c: "text-gold" },
  { x: "80%", s: "0.8rem", d: 36, delay: -20, dx: "5vw", r: "-160deg", o: 0.5, c: "text-terracotta-light" },
  { x: "92%", s: "0.95rem", d: 53, delay: -40, dx: "-6vw", r: "190deg", o: 0.42, c: "text-gold" },
];

/** Pólen de luz: três pontos sobem da flor grande, à direita, e um da menor.
 *  Atraso negativo pelo mesmo motivo das pétalas. */
const MOTES = [
  { x: "58%", y: "18vh", s: "8px", d: 22, delay: -3, dx: "-3vw", o: 0.8 },
  { x: "71%", y: "24vh", s: "9px", d: 30, delay: -9, dx: "-4vw", o: 0.75 },
  { x: "93%", y: "20vh", s: "8px", d: 25, delay: -12, dx: "-5vw", o: 0.7 },
  { x: "22%", y: "4vh", s: "8px", d: 31, delay: -24, dx: "5vw", o: 0.7 },
];

/** Uma lótus do fundo: luz atrás, ondas na água e a flor. O desabrochar é
 *  CSS (`[data-on]`), uma vez só; halo e ondas são HTML animado só em
 *  `transform`/`opacity` — camada própria, sem repintar o SVG. */
function Pond({ ready }: { ready: boolean }) {
  return (
    <div className="lotus-sway relative" data-on={ready}>
      <span className="lotus-halo" />
      <span className="lotus-ripple" />
      <LotusBloom className="relative" />
    </div>
  );
}
