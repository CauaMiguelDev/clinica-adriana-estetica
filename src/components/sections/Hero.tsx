"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Star, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { RevealImage } from "@/components/ui/Media";
import { SplitWords, RotatingWord } from "@/components/ui/TextFx";
import { LotusMark } from "@/components/ui/Logo";
import { CLINIC, TEAM, waLink } from "@/lib/data";
import { DUR, EASE } from "@/lib/motion";
import { useIntroReady } from "@/lib/intro";

/** Entrada em sequência dos blocos que não são título. */
const rise = (delay: number, ready: boolean) => ({
  initial: { opacity: 0, y: 18 },
  animate: ready ? { opacity: 1, y: 0 } : undefined,
  transition: { duration: DUR.enter, ease: EASE.enter, delay },
});

const RATING = CLINIC.rating.toFixed(1).replace(".", ",");

/**
 * Abertura da home, numa dobra só.
 *
 * Esquerda: o título (a palavra final troca), o convite e os dois caminhos —
 * agendar ou ver os tratamentos — com a prova logo embaixo: as quatro
 * especialistas e a nota no Google.
 *
 * Direita: uma composição de spa em camadas, cada uma num ritmo de rolagem —
 * o retrato num **arco** (a forma de porta/janela de clínica de estética), um
 * filete de arco deslocado atrás dele, a foto do atendimento num círculo que
 * sobe mais rápido, o selo da marca girando e um cartão com o número de
 * atendimentos. Fotos de banco, marcadas como ilustrativas.
 *
 * Tudo espera a cortina de abertura (`useIntroReady`) e entra em cascata
 * enquanto ela sobe.
 */
export function Hero() {
  const ready = useIntroReady();

  return (
    <section
      id="inicio"
      className="relative flex items-center pb-16 pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)] lg:min-h-[100svh] lg:pb-14 lg:pt-[calc(var(--header-h)+2rem)]"
    >
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-16">
        <div>
          <h1 className="font-display text-[2.85rem] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-[4.1rem] lg:text-[4.3rem] xl:text-[5.1rem]">
            <span className="block">
              <SplitWords text="Um tempo" show={ready} delay={0.15} />
            </span>
            <span className="block">
              <SplitWords text="para cuidar" show={ready} delay={0.27} />
            </span>
            <RotatingWord
              words={["de você.", "da sua pele.", "do seu corpo.", "da sua mente."]}
              delay={0.42}
              start={ready}
              className="text-terracotta-dark"
            />
          </h1>

          <motion.p
            {...rise(0.6, ready)}
            className="mt-7 max-w-lg text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            Limpeza de pele, drenagem, harmonização e massoterapia com quatro
            especialistas, num espaço acolhedor em Ceilândia, Brasília. Tudo
            começa com uma avaliação — sem pressa e sem compromisso.
          </motion.p>

          <motion.div {...rise(0.72, ready)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ActionButton
              href={waLink(`Olá! Gostaria de agendar uma avaliação no ${CLINIC.name}.`)}
              target="_blank"
              rel="noopener"
              className="w-full sm:w-auto"
            >
              <MessageCircle size={16} /> Agendar pelo WhatsApp
            </ActionButton>
            <ActionButton href="/servicos" variant="outline" className="w-full sm:w-auto">
              Ver os tratamentos
              <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
            </ActionButton>
          </motion.div>

          <motion.p {...rise(0.78, ready)} className="mt-4 text-sm text-muted">
            Prefere escolher o dia e o período?{" "}
            <Link href="#agende" className="link-u font-semibold text-olive-dark">
              Agende em 1 minuto
            </Link>
          </motion.p>

          {/* Prova: quem atende e o que as clientes dizem. */}
          <motion.div
            {...rise(0.84, ready)}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-line pt-7"
          >
            <Link href="#equipe" className="group flex items-center gap-3">
              <span className="flex -space-x-2.5" aria-hidden>
                {TEAM.map((p, i) => (
                  <span
                    key={p.id}
                    className={`grid h-10 w-10 place-items-center rounded-full border-2 border-bg font-display text-sm font-semibold text-white transition-transform duration-500 group-hover:-translate-y-0.5 ${
                      i % 2 ? "bg-terracotta" : "bg-olive"
                    }`}
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    {p.name.replace(/^Dra\.\s*/, "").charAt(0)}
                  </span>
                ))}
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-semibold">{TEAM.length} especialistas</span>
                <span className="text-muted group-hover:text-olive-dark">Conheça a equipe</span>
              </span>
            </Link>

            <span className="hidden h-9 w-px bg-line sm:block" aria-hidden />

            <Link href="#resultados" className="group text-sm leading-tight">
              <span className="flex items-center gap-1.5">
                <span className="flex text-gold" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </span>
                <span className="font-semibold">{RATING}</span>
              </span>
              <span className="mt-1 block text-muted group-hover:text-olive-dark">
                {CLINIC.reviews} avaliações no Google
              </span>
            </Link>
          </motion.div>
        </div>

        <HeroArt ready={ready} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function HeroArt({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Três ritmos: o arco anda com a página, o círculo sobe mais rápido e o
  // cartão um pouco menos — é a diferença que dá profundidade.
  const circleY = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [36, -48]);
  const chipY = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [20, -26]);
  const sealR = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [-16, 32]);

  const pop = (delay: number) => ({
    initial: { opacity: 0, scale: 0.88 },
    animate: ready ? { opacity: 1, scale: 1 } : undefined,
    transition: { duration: 0.9, ease: EASE.enter, delay },
  });

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[31rem] pb-6 lg:max-w-none">
      {/* Filete de arco deslocado: a moldura que "sobra" atrás da foto. */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="absolute right-0 top-0 aspect-[4/5] w-[78%] translate-x-3 -translate-y-3 rounded-b-[2rem] rounded-t-[999px] border border-terracotta/35 sm:translate-x-5 sm:-translate-y-5"
      />

      <RevealImage
        image="beleza"
        priority
        position="45% 30%"
        parallax={0.05}
        sizes="(max-width: 1024px) 80vw, 40vw"
        className="relative ml-auto aspect-[4/5] w-[78%] rounded-b-[2rem] rounded-t-[999px] shadow-lift"
      >
        <span className="absolute bottom-3 right-4 rounded-full bg-fg/60 px-2.5 py-1 text-[0.68rem] text-white">
          Imagem ilustrativa
        </span>
      </RevealImage>

      {/* Atendimento, no círculo que sobe mais rápido. */}
      <motion.div style={{ y: circleY }} className="absolute bottom-0 left-0 w-[44%] sm:w-[42%]">
        <motion.div {...pop(0.55)}>
          <RevealImage
            image="hero"
            parallax={0}
            position="62% 45%"
            sizes="(max-width: 1024px) 45vw, 20vw"
            className="aspect-square rounded-full shadow-lift ring-[8px] ring-bg sm:ring-[10px]"
          />
        </motion.div>
      </motion.div>

      {/* Selo da marca: gira devagar sozinho e mais um pouco com a rolagem. */}
      <motion.div
        style={{ rotate: sealR }}
        className="absolute left-[3%] top-[4%] w-[27%] max-w-[8.5rem]"
      >
        <motion.div {...pop(0.8)}>
          <Seal />
        </motion.div>
      </motion.div>

      {/* Cartão de prova. */}
      <motion.div style={{ y: chipY }} className="absolute bottom-[16%] right-[-0.5rem] sm:right-[-1.25rem]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: DUR.enter, ease: EASE.enter, delay: 1 }}
          className="flex items-center gap-3 rounded-card border border-line bg-surface/95 py-3 pl-3 pr-5 shadow-lift"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-olive/10 text-olive">
            <Sparkles size={19} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold">+5.000</span>
            <span className="text-xs text-muted">atendimentos em 12 anos</span>
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Selo redondo: o nome da clínica correndo em volta da lótus. O giro é CSS
 * (só `transform`) e para quando sai da tela; com movimento reduzido, o
 * bloco global de `globals.css` o congela.
 */
function Seal() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);

  return (
    <div
      ref={ref}
      className="relative aspect-square rounded-full bg-surface/95 shadow-lift"
    >
      <svg
        viewBox="0 0 120 120"
        aria-hidden
        className="absolute inset-0 h-full w-full animate-[spin_48s_linear_infinite]"
        style={{ animationPlayState: visible ? "running" : "paused" }}
      >
        <defs>
          <path id="seal-ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
        </defs>
        {/* `textLength` estica o espaçamento até a frase fechar o círculo
            (2π·44 ≈ 276), sem buraco nem sobreposição no encontro. */}
        <text className="fill-olive-dark font-sans text-[9px] font-bold uppercase">
          <textPath href="#seal-ring" textLength={274} lengthAdjust="spacing">
            Estética · Bem-estar · Ceilândia ·
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-[30%] grid place-items-center rounded-full bg-olive-grad text-white">
        <LotusMark className="h-[62%] w-[62%]" />
      </span>
    </div>
  );
}
