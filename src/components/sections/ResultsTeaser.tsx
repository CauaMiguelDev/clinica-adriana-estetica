"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, type PanInfo } from "framer-motion";
import { Star, ArrowRight, ArrowLeft, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { spot } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/TextFx";
import { CLINIC, TESTIMONIALS, type Testimonial } from "@/lib/data";

/**
 * Prova social da home: um **carrossel em pilha**.
 *
 * Os depoimentos ficam empilhados como cartões: o da frente legível, os dois
 * seguintes aparecendo atrás, um pouco menores. Avançar joga o da frente para
 * fora pela esquerda e puxa o de trás; voltar traz o último de volta pela
 * esquerda. Arrastar o cartão da frente (dedo ou mouse) faz o mesmo.
 *
 * Todos os cartões moram na mesma célula de uma grade, então a altura da pilha
 * é a do depoimento mais longo e nada pula quando a frase muda de tamanho.
 * Cada cartão só recebe uma "pose" pela distância até o da frente — sem
 * AnimatePresence, sem montar e desmontar.
 *
 * Ao chegar na seção, a pilha **abre em leque** uma vez — as lâminas de trás
 * saem para os lados, girando em volta de um pivô abaixo do cartão — e fecha
 * de novo: só para mostrar que há mais depoimentos. No celular o leque abre
 * pela metade, para não sair da tela.
 *
 * Troca sozinha a cada 7,5s; para quando o cursor ou o foco estão nele,
 * quando sai da tela e com movimento reduzido. A barra do ponto ativo enche
 * no tempo da troca e congela junto.
 */
const AUTOPLAY_MS = 7500;
const N = TESTIMONIALS.length;

/** Pose de cada cartão pela distância (0 = frente, N-1 = acabou de sair). */
function pose(d: number) {
  if (d === 0) return { x: "0%", y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 5 };
  if (d === 1) return { x: "0%", y: -22, scale: 0.95, rotate: 1.5, opacity: 0.85, zIndex: 4 };
  if (d === 2) return { x: "0%", y: -42, scale: 0.9, rotate: 3, opacity: 0.5, zIndex: 3 };
  if (d === N - 1) return { x: "-115%", y: 20, scale: 0.94, rotate: -8, opacity: 0, zIndex: 6 };
  return { x: "0%", y: -52, scale: 0.86, rotate: 3, opacity: 0, zIndex: 1 };
}

/**
 * Pose no leque: o da frente sobe um pouco e fica reto; os quatro de trás
 * alternam esquerda e direita, cada par mais aberto (6° por passo × `k`).
 */
function fanPose(d: number, k: number) {
  if (d === 0) return { x: "0%", y: -10, scale: 1, rotate: 0, opacity: 1, zIndex: 9 };
  if (d > 4) return pose(d);
  const side = d % 2 ? -1 : 1;
  return { x: "0%", y: 0, scale: 0.97, rotate: side * Math.ceil(d / 2) * 6 * k, opacity: 1, zIndex: 9 - d };
}

export function ResultsTeaser({
  more = { href: "/sobre#antes-depois", label: "Antes e depois e Instagram" },
}: {
  /** Link embaixo dos controles. Na home leva à página da clínica. */
  more?: { href: string; label: string; external?: boolean };
}) {
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  /** Abertura do leque, em graus por passo (0 = fechado). */
  const [fan, setFan] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { margin: "-15% 0px" });
  const arrived = useInView(stage, { once: true, amount: 0.6 });
  const calm = useReducedMotion();
  const playing = !hold && inView && !calm && !fan;

  useEffect(() => {
    if (!arrived || calm) return;
    const k = window.innerWidth < 640 ? 0.5 : 1;
    const open = window.setTimeout(() => setFan(k), 300);
    const close = window.setTimeout(() => setFan(0), 2200);
    return () => {
      window.clearTimeout(open);
      window.clearTimeout(close);
    };
  }, [arrived, calm]);

  const go = useCallback((step: number) => setIndex((i) => (i + step + N) % N), []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, index, go]);

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -70 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 70 || info.velocity.x > 400) go(-1);
  }

  return (
    <section id="resultados" className="section-pad relative overflow-hidden">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            title="O que dizem"
            accent="nossas clientes."
            lead={`Avaliações reais do Google, escritas por quem já passou pelo espaço.`}
          />

          <Reveal variant="fade" delay={0.3}>
            <div className="mt-8 flex items-center gap-4">
              <span className="font-display text-5xl font-semibold leading-none">
                {CLINIC.rating.toFixed(1).replace(".", ",")}
              </span>
              <span className="text-sm leading-tight text-muted">
                <span className="mb-1 flex text-gold" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </span>
                {CLINIC.reviews} avaliações no Google
              </span>
            </div>
          </Reveal>

          {/* Controles */}
          <Reveal variant="fade" delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex gap-2">
                <NavButton label="Depoimento anterior" onClick={() => go(-1)}>
                  <ArrowLeft size={18} />
                </NavButton>
                <NavButton label="Próximo depoimento" onClick={() => go(1)}>
                  <ArrowRight size={18} />
                </NavButton>
              </div>
              <div className="flex items-center" role="group" aria-label="Escolher depoimento">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Depoimento ${i + 1} de ${N}`}
                    aria-current={i === index}
                    // O ponto tem 6px; o botão em volta dá a área de toque.
                    className="group/dot grid h-11 place-items-center px-[9px]"
                  >
                    <span
                      className={`relative block h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-500 ${
                        i === index ? "w-10 bg-olive/20" : "w-1.5 bg-olive/25 group-hover/dot:bg-olive/50"
                      }`}
                    >
                      {i === index && (
                        <span
                          key={index}
                          className="absolute inset-0 origin-left rounded-full bg-olive"
                          // Propriedades separadas, não o atalho `animation`: o React
                          // reclama de atualizar `animationPlayState` ao lado dele.
                          style={{
                            animationName: calm ? "none" : "fill-x",
                            animationDuration: `${AUTOPLAY_MS}ms`,
                            animationTimingFunction: "linear",
                            animationFillMode: "forwards",
                            animationPlayState: playing ? "running" : "paused",
                            transform: calm ? "scaleX(1)" : undefined,
                          }}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="fade" delay={0.5}>
            <Link
              href={more.href}
              target={more.external ? "_blank" : undefined}
              rel={more.external ? "noopener" : undefined}
              className="link-u group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-olive-dark"
            >
              {more.label}
              <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Pilha */}
        <div
          ref={stage}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Depoimentos de clientes"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
          className="relative grid rounded-panel pt-12 outline-offset-8"
        >
          <span aria-live={playing ? "off" : "polite"} className="sr-only">
            {`Depoimento ${index + 1} de ${N}: ${TESTIMONIALS[index].name}`}
          </span>
          {TESTIMONIALS.map((t, i) => {
            const d = (i - index + N) % N;
            const front = d === 0;
            return (
              <motion.div
                key={t.name}
                className="[grid-area:1/1]"
                initial={false}
                animate={fan ? fanPose(d, fan) : pose(d)}
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 22,
                  mass: 1,
                  // Abre em cascata do centro para fora; fecha junto.
                  delay: fan ? Math.min(d, 4) * 0.06 : 0,
                }}
                drag={front ? "x" : false}
                dragSnapToOrigin
                dragElastic={0.35}
                onDragEnd={front ? onDragEnd : undefined}
                aria-hidden={!front}
                role="group"
                aria-roledescription="depoimento"
                aria-label={`${i + 1} de ${N}`}
                // Pivô abaixo do cartão: o giro do leque abre em arco.
                style={{ pointerEvents: front ? "auto" : "none", originY: 1.15 }}
              >
                <Card t={t} grab={front} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Card({ t, grab }: { t: Testimonial; grab: boolean }) {
  // Frase curta em corpo grande, longa em corpo de leitura: o cartão tem a
  // altura do depoimento mais longo, e "São incríveis!" em 18px ficaria
  // perdido no meio dele.
  const size =
    t.text.length > 220
      ? "text-lg sm:text-xl sm:leading-[1.55]"
      : t.text.length > 100
        ? "text-xl sm:text-2xl sm:leading-[1.5]"
        : "text-2xl sm:text-[2rem] sm:leading-[1.35]";

  return (
    <figure
      onPointerMove={spot}
      className={`panel-fx flex h-full select-none flex-col rounded-panel border border-line bg-surface p-7 shadow-lift sm:p-10 ${
        grab ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <Quote size={34} className="text-terracotta-light" aria-hidden />
        <span className="flex text-gold" aria-label="5 estrelas">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={15} fill="currentColor" aria-hidden />
          ))}
        </span>
      </div>
      <blockquote className={`mt-6 flex-1 break-words font-display text-fg ${size}`}>
        {t.text}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-olive font-display font-semibold text-white">
          {t.initial}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-semibold">{t.name}</span>
          <span className="block truncate text-sm text-muted">{t.treatment}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function NavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="group grid h-12 w-12 place-items-center rounded-full border border-line bg-surface text-olive-dark shadow-soft transition-all duration-500 hover:border-olive hover:bg-olive hover:text-white hover:shadow-lift active:scale-95"
    >
      <span className="transition-transform duration-500 group-hover:scale-105">{children}</span>
    </button>
  );
}
