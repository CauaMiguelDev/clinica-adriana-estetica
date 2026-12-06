"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";
import { Ink, SplitWords } from "@/components/ui/TextFx";
import { DUR, EASE } from "@/lib/motion";
import { useIntroReady } from "@/lib/intro";

const rise = (delay: number, ready: boolean) => ({
  initial: { opacity: 0, y: 14 },
  animate: ready ? { opacity: 1, y: 0 } : undefined,
  transition: { duration: DUR.enter, ease: EASE.enter, delay },
});

/**
 * Abertura de toda página interna: onde você está, o título (o único `h1` da
 * página) e um índice do que vem abaixo.
 *
 * O índice é o que deixa a página "fácil de ver": antes de rolar, a pessoa já
 * sabe o que tem ali e pula direto para a parte que quer. São âncoras comuns —
 * o `scroll-behavior: smooth` do CSS faz a rolagem suave.
 *
 * Ao rolar, o bloco sobe mais devagar que a página e vai se apagando — o
 * conteúdo de baixo passa por cima dele. Espera a abertura do site
 * (`useIntroReady`) quando a pessoa chega direto numa página interna.
 */
export function PageHeader({
  crumb,
  title,
  accent,
  lead,
  links,
}: {
  crumb: string;
  title: string;
  accent?: string;
  lead?: React.ReactNode;
  links?: { id: string; label: string }[];
}) {
  const words = title.split(" ").length + (accent?.split(" ").length ?? 0);
  const ready = useIntroReady();
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [0, 56]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, calm ? 1 : 0.35]);

  return (
    <motion.div ref={ref} style={{ y, opacity: fade }} className="container-page pb-4 pt-10 sm:pt-14 lg:pt-16">
      <motion.nav
        {...rise(0, ready)}
        aria-label="Você está em"
        className="flex items-center gap-1.5 text-sm text-muted"
      >
        <Link href="/" className="link-u hover:text-olive-dark">
          Início
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page" className="text-fg">
          {crumb}
        </span>
      </motion.nav>

      <h1 className="relative isolate mt-5 max-w-4xl text-balance font-display text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.015em] sm:text-6xl lg:text-[4.2rem]">
        <SplitWords text={title} show={ready} delay={0.05} />
        {accent && (
          <>
            {" "}
            <Ink on={ready} delay={0.4 + words * 0.055}>
              <SplitWords
                text={accent}
                show={ready}
                delay={0.05 + title.split(" ").length * 0.055}
                className="text-terracotta-dark"
              />
            </Ink>
          </>
        )}
      </h1>

      {lead && (
        <motion.p
          {...rise(0.15 + words * 0.055, ready)}
          className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
        >
          {lead}
        </motion.p>
      )}

      {links && links.length > 0 && (
        <motion.ul
          {...rise(0.3 + words * 0.055, ready)}
          aria-label="Nesta página"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2 text-sm font-medium text-fg shadow-soft transition-colors duration-500 hover:border-olive/40 hover:text-olive-dark"
              >
                {l.label}
                <ArrowDown
                  size={14}
                  className="text-olive transition-transform duration-500 group-hover:translate-y-0.5"
                />
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.div>
  );
}
