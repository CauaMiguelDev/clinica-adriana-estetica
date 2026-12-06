"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";

/**
 * Movimento de texto do site — duas peças, cada uma com um trabalho.
 *
 * - `SplitWords` / `SectionHeading`: o título sobe palavra a palavra de dentro
 *   de uma máscara. É a entrada de toda seção; substituiu o "eyebrow" (rótulo
 *   em versalete acima do título), que só repetia o que o título já dizia.
 * - `RotatingWord`: a palavra final do Hero troca sozinha.
 *
 * Movimento reduzido: o `MotionConfig reducedMotion="user"` da raiz anula o
 * `y` das máscaras (o texto aparece parado), e a palavra que troca checa
 * `useReducedMotion` e fica parada.
 */

/** Respiro da máscara para acentos e descendentes dos títulos não cortarem. */
const MASK = "inline-block overflow-hidden pt-[0.12em] -mt-[0.12em] pb-[0.16em] -mb-[0.16em] align-bottom";

/** Atraso entre palavras. Abaixo de 40ms vira bloco; acima de 70ms, espera. */
const WORD_STEP = 0.055;

export function SplitWords({
  text,
  show,
  delay = 0,
  className = "",
}: {
  text: string;
  show: boolean;
  delay?: number;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className={MASK}>
          <motion.span
            className={`inline-block ${className}`}
            initial={{ y: "110%" }}
            animate={show ? { y: "0%" } : undefined}
            transition={{ duration: DUR.enter, ease: EASE.enter, delay: delay + i * WORD_STEP }}
          >
            {w}
          </motion.span>
          {/* O espaço mora dentro da máscara: fora dela o navegador o descarta
              entre dois inline-block e as palavras colam. */}
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

/**
 * Sublinhado dos títulos: uma onda desenhada à mão sob a parte em destaque,
 * depois que as palavras sobem. Sobe da esquerda, faz uma crista larga,
 * desce e termina numa curvinha para cima; traço grosso de pontas redondas,
 * em degradê de terracota para dourado. O traço **corre** de verdade
 * (`stroke-dashoffset`, ver `.ink-wave` em globals.css), sem esticar.
 *
 * Por que SVG medido e não `background`: um fundo só "desenha" crescendo de
 * largura, e uma onda esticada enquanto cresce vira zigue-zague. Então o
 * componente mede as linhas do destaque (`getClientRects`) e põe uma onda
 * sob cada uma, em pixels, atrás das letras. Quando o destaque quebra em
 * duas linhas, a segunda onda começa quando a primeira está terminando — o
 * traço passa de uma linha para a outra. Mede de novo quando o título muda
 * de tamanho e quando as fontes terminam de carregar.
 *
 * O título que contém o `Ink` precisa de `relative isolate`: a onda se
 * posiciona nele e fica atrás do texto (`z-index: -1`) sem sumir atrás do
 * fundo da seção.
 */
type Line = { x: number; y: number; w: number; h: number; sw: number };

export function Ink({
  on,
  delay = 0,
  children,
}: {
  on: boolean;
  delay?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const id = useId();
  const [lines, setLines] = useState<Line[]>([]);

  useEffect(() => {
    const el = ref.current;
    const host = el?.offsetParent;
    if (!el || !(host instanceof HTMLElement)) return;
    const measure = () => {
      const fs = parseFloat(getComputedStyle(el).fontSize);
      const hb = host.getBoundingClientRect();
      const next = Array.from(el.getClientRects())
        .filter((r) => r.width > 1)
        .map((r) => ({
          x: Math.round(r.left - hb.left - fs * 0.04),
          y: Math.round(r.bottom - hb.top - fs * 0.25),
          w: Math.round(r.width + fs * 0.1),
          h: Math.round(fs * 0.36),
          sw: +(fs * 0.07).toFixed(1),
        }));
      setLines((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className="ink-u"
      data-on={on}
      style={{ "--ink-delay": `${delay.toFixed(2)}s` } as React.CSSProperties}
    >
      {children}
      {lines.map((l, i) => {
        const d = wave(l);
        return (
          // Uma caixa por linha: a onda e a faísca da ponta dividem as mesmas
          // coordenadas (a faísca corre o mesmo caminho com `offset-path`).
          <span
            key={i}
            aria-hidden
            className="ink-line"
            style={{ left: l.x, top: l.y, width: l.w, height: l.h, "--i": i } as React.CSSProperties}
          >
            <svg className="ink-wave" width={l.w} height={l.h} viewBox={`0 0 ${l.w} ${l.h}`} fill="none">
              <defs>
                <linearGradient id={`${id}${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={l.w} y2="0">
                  <stop offset="0" style={{ stopColor: "rgb(var(--terracotta))" }} />
                  <stop offset="0.55" style={{ stopColor: "rgb(var(--terracotta-light))" }} />
                  <stop offset="1" style={{ stopColor: "rgb(var(--gold))" }} />
                </linearGradient>
                <filter id={`${id}${i}b`} x="-20%" y="-200%" width="140%" height="500%">
                  <feGaussianBlur stdDeviation={l.sw * 0.9} />
                </filter>
              </defs>
              <path className="ink-stroke" d={d} pathLength={1} stroke={`url(#${id}${i})`} strokeWidth={l.sw} strokeLinecap="round" />
              {/* A luz que passa: um halo dourado desfocado e um fio claro no
                  meio, os dois um trecho curto que corre a onda. */}
              <path className="ink-shine" d={d} pathLength={1} stroke="rgb(var(--gold))" strokeWidth={l.sw * 2.6} strokeLinecap="round" filter={`url(#${id}${i}b)`} />
              <path className="ink-shine" d={d} pathLength={1} stroke="rgb(255 251 242)" strokeWidth={l.sw * 0.45} strokeLinecap="round" />
            </svg>
            <span
              className="ink-tip"
              style={{ width: l.sw * 2.6, height: l.sw * 2.6, offsetPath: `path('${d}')` }}
            />
          </span>
        );
      })}
    </span>
  );
}

/** A onda em pixels, dentro da caixa da linha (com folga para as pontas
 *  redondas): começa baixa, crista larga até ~40%, vale perto do fim e uma
 *  curvinha para cima. */
function wave({ w, h, sw }: Line) {
  const X = (u: number) => (sw + u * (w - 2 * sw)).toFixed(1);
  const Y = (v: number) => (sw + v * (h - 2 * sw)).toFixed(1);
  return (
    `M${X(0)} ${Y(0.85)}C${X(0.2)} ${Y(0.2)} ${X(0.42)} ${Y(0.1)} ${X(0.58)} ${Y(0.45)}` +
    `C${X(0.72)} ${Y(0.78)} ${X(0.86)} ${Y(1)} ${X(0.94)} ${Y(0.72)}` +
    `C${X(0.97)} ${Y(0.6)} ${X(0.99)} ${Y(0.4)} ${X(1)} ${Y(0.15)}`
  );
}

/** Quantas palavras um texto tem — para encadear o atraso do que vem depois. */
const count = (s?: string) => (s ? s.split(" ").length : 0);

/**
 * Cabeçalho de seção: título em duas partes (a segunda em terracota) e um
 * parágrafo de apoio que entra quando o título termina de subir.
 */
export function SectionHeading({
  title,
  accent,
  lead,
  align = "center",
  className = "",
}: {
  title: string;
  accent?: string;
  lead?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true, margin: "-70px 0px" });
  const words = count(title) + count(accent);

  return (
    <div
      ref={ref}
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      <h2 className="relative isolate text-balance font-display text-[2.35rem] font-semibold leading-[1.06] tracking-[-0.015em] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.04]">
        <SplitWords text={title} show={show} />
        {accent && (
          <>
            {" "}
            <Ink on={show} delay={0.3 + words * WORD_STEP}>
              <SplitWords
                text={accent}
                show={show}
                delay={count(title) * WORD_STEP}
                className="text-terracotta-dark"
              />
            </Ink>
          </>
        )}
      </h2>
      {lead && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: DUR.enter, ease: EASE.enter, delay: 0.12 + words * WORD_STEP }}
          className="mt-5 max-w-2xl text-pretty text-muted sm:text-lg"
        >
          {lead}
        </motion.div>
      )}
    </div>
  );
}

/**
 * Palavra que troca sozinha, de baixo para cima.
 *
 * A primeira da lista é a que o servidor renderiza e a que o leitor de tela
 * lê: o título fica completo e estável para quem não vê a troca. As outras são
 * só visuais (`aria-hidden`) — um `aria-live` aqui anunciaria uma frase nova a
 * cada 3,6s, o que é hostil.
 *
 * A largura reservada é a da palavra mais longa, então nada à volta pula.
 * Fora da tela ou com movimento reduzido, o relógio para.
 */
export function RotatingWord({
  words,
  interval = 3600,
  delay = 0,
  start = true,
  className = "",
}: {
  words: string[];
  interval?: number;
  /** Atraso da primeira entrada, para encadear com o resto do título. */
  delay?: number;
  /** Segura a primeira entrada (o Hero espera a abertura do site). */
  start?: boolean;
  className?: string;
}) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref);
  // Contador, não índice: cada troca ganha chave nova, e o 0 identifica a
  // primeira entrada (a única com atraso).
  const [n, setN] = useState(0);
  const i = n % words.length;

  useEffect(() => {
    if (calm || !visible || !start) return;
    const id = window.setInterval(() => setN((v) => v + 1), interval);
    return () => window.clearInterval(id);
  }, [calm, visible, start, interval]);

  // A troca é em dois tempos: a palavra que sai sobe pouco e se apaga rápido
  // (450ms), e só então a nova sobe. Antes as duas cruzavam a máscara juntas
  // e a de saída passava por cima das descendentes da linha de cima.
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden className={`relative ${MASK}`}>
        <AnimatePresence initial={false}>
          <motion.span
            key={n}
            className="absolute left-0 top-[0.12em] whitespace-nowrap"
            initial={{ y: "45%", opacity: 0, filter: "blur(3px)" }}
            animate={start ? { y: "0%", opacity: 1, filter: "blur(0px)" } : undefined}
            exit={{
              y: "-40%",
              opacity: 0,
              filter: "blur(3px)",
              transition: { duration: 0.45, ease: EASE.exit },
            }}
            transition={{ duration: 0.9, ease: EASE.enter, delay: n === 0 ? delay : 0.25 }}
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
        {/* Ocupante invisível: todas as palavras empilhadas na mesma célula,
            então a máscara tem a largura da MAIS LARGA de verdade (não a de
            mais letras) e nada à volta pula. */}
        <span className="invisible inline-grid">
          {words.map((w) => (
            <span key={w} className="[grid-area:1/1]">
              {w}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
