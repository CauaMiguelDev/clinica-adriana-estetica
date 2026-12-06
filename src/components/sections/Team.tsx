"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "framer-motion";
import { ArrowRight, BadgeCheck, ImagePlus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { spotGroup } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/TextFx";
import { TEAM, CLINIC, waLink } from "@/lib/data";

/**
 * Equipe — quem cuida de você.
 *
 * Cada cartão tem a cor da área da profissional (`TONE`) e, enquanto não há
 * retrato real, um **arco** — a janela da marca, como o arco do Hero — com a
 * inicial dentro e um sol dourado no canto. Nunca uma pessoa de banco de
 * imagens; o "Foto em breve" continua dito.
 *
 * Movimento (globals.css, "Equipe"): ao chegar, o arco se desenha, a inicial
 * sobe, o sol nasce e as especialidades entram em cascata. No mouse, o cartão
 * inclina (`TiltCard`), o sol sobe um pouco e uma luz atravessa o arco. No
 * celular é um carrossel de arrastar: o cartão do centro fica inteiro e os
 * vizinhos recuam, e os pontos embaixo dizem em qual das quatro você está.
 *
 * Só três especialidades por pessoa: o catálogo completo vive em /servicos.
 */
const TONE: Record<string, [tint: string, ink: string]> = {
  adriana: ["--olive", "--olive-dark"],
  adrielhe: ["--terracotta", "--terracotta-dark"],
  angelica: ["--gold", "--gold-ink"],
  shay: ["--terracotta-light", "--terracotta-dark"],
};

export function Team() {
  const rail = useRef<HTMLDivElement>(null);
  const on = useInView(rail, { once: true, margin: "-80px" });
  const [at, setAt] = useState(0);

  // Cartão mais perto do centro = o atual.
  const onScroll = () => {
    const r = rail.current;
    if (!r) return;
    const mid = r.scrollLeft + r.clientWidth / 2;
    const kids = Array.from(r.children) as HTMLElement[];
    const near = kids.reduce(
      (best, el, i) =>
        Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid) <
        Math.abs(kids[best].offsetLeft + kids[best].offsetWidth / 2 - mid)
          ? i
          : best,
      0,
    );
    setAt(near);
  };

  const goTo = (i: number) => {
    const r = rail.current;
    const el = r?.children[i] as HTMLElement | undefined;
    if (r && el) r.scrollTo({ left: el.offsetLeft - (r.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <section id="equipe" className="section-pad relative bg-sand/60">
      <div className="container-page">
        <SectionHeading
          align="left"
          title="Nossa"
          accent="equipe."
          lead="Quatro especialistas, cada uma na sua área — e todas avaliam o seu caso antes de qualquer procedimento."
        />

        {/* No celular, carrossel de arrastar (scroll-snap nativo); do tablet
            para cima, grade. */}
        <div
          ref={rail}
          onScroll={onScroll}
          onPointerMove={spotGroup}
          className="card-group no-scrollbar relative -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 pt-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {TEAM.map((p, i) => {
            const firstName = p.name.replace(/^Dra\.\s*/, "");
            const [tint, ink] = TONE[p.id] ?? TONE.adriana;
            const extra = p.procedures.length - 3;
            return (
              <Reveal key={p.id} variant="rise" index={i} className="h-full w-[82%] shrink-0 snap-center sm:w-auto">
                <TiltCard strength={0.6} className="h-full">
                  <article
                    data-on={on}
                    data-active={i === at}
                    style={
                      {
                        "--tone": `var(${tint})`,
                        "--tone-ink": `var(${ink})`,
                        "--d": `${(i * 0.12).toFixed(2)}s`,
                      } as CSSProperties
                    }
                    className="team-card card-fx group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft hover:border-[rgb(var(--tone)/0.35)]"
                  >
                    {p.image ? (
                      <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          quality={88}
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                    ) : (
                      <div className="tc-portrait relative h-44 w-full overflow-hidden">
                        <svg viewBox="0 0 160 150" aria-hidden className="absolute inset-x-0 bottom-0 mx-auto h-[92%]">
                          <path className="tc-arch" pathLength={1} d="M38 150V74a42 42 0 0 1 84 0v76" />
                          <path className="tc-arch tc-arch-in" pathLength={1} d="M48 150V76a32 32 0 0 1 64 0v74" />
                        </svg>
                        <span aria-hidden className="tc-sun" />
                        <span
                          aria-hidden
                          className="tc-initial absolute inset-x-0 bottom-5 text-center font-display text-6xl font-semibold leading-none"
                        >
                          {firstName.charAt(0)}
                        </span>
                        <span aria-hidden className="tc-sheen" />
                        <span className="absolute left-3 top-2.5 inline-flex items-center gap-1 text-[0.7rem] text-muted">
                          <ImagePlus size={12} aria-hidden />
                          Foto em breve
                          <span className="sr-only">: retrato de {p.name}</span>
                        </span>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-2xl font-semibold leading-tight">{p.name}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--tone-ink))]">
                        <BadgeCheck size={15} aria-hidden className="shrink-0" />
                        {p.credential}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-muted">{p.bio}</p>

                      <p className="mt-5 text-xs font-semibold text-fg">Especialidades</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {p.procedures.slice(0, 3).map((s, j) => (
                          <li
                            key={s}
                            style={{ "--j": j } as CSSProperties}
                            className="tc-chip rounded-lg bg-[rgb(var(--tone)/0.1)] px-2.5 py-1 text-xs leading-snug text-fg"
                          >
                            {s}
                          </li>
                        ))}
                        {extra > 0 && (
                          <li style={{ "--j": 3 } as CSSProperties} className="tc-chip">
                            <Link
                              href="/servicos#procedimentos"
                              className="inline-flex rounded-lg border border-dashed border-[rgb(var(--tone)/0.45)] px-2.5 py-1 text-xs font-medium text-[rgb(var(--tone-ink))] transition-colors duration-300 hover:bg-[rgb(var(--tone)/0.1)]"
                            >
                              +{extra} {extra === 1 ? "tratamento" : "tratamentos"}
                            </Link>
                          </li>
                        )}
                      </ul>

                      <div className="mt-auto pt-6">
                        <a
                          href={waLink(`Olá! Gostaria de agendar um atendimento com a ${p.name} no ${CLINIC.name}.`)}
                          target="_blank"
                          rel="noopener"
                          className="group/btn flex w-full items-center justify-center gap-2 rounded-full bg-olive py-3 text-sm font-semibold text-white transition-colors duration-500 hover:bg-olive-dark active:scale-[0.98]"
                        >
                          Agendar com {firstName}
                          <ArrowRight
                            size={15}
                            aria-hidden
                            className="transition-transform duration-300 group-hover/btn:translate-x-1"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 sm:hidden">
          <div className="-ml-2 flex items-center" role="group" aria-label="Escolher especialista">
            {TEAM.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ver ${p.name}`}
                aria-current={i === at}
                className="grid h-10 place-items-center px-2"
              >
                <span
                  className={`block h-2 rounded-full transition-[width,background-color] duration-500 ${
                    i === at ? "w-7 bg-olive" : "w-2 bg-olive/25"
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="flex items-center gap-1.5 text-sm text-muted" aria-hidden>
            {at < TEAM.length - 1 ? "Deslize para ver mais" : `${TEAM.length} de ${TEAM.length}`}
            <ArrowRight size={14} className={at < TEAM.length - 1 ? "nudge-x" : "opacity-0"} />
          </p>
        </div>
      </div>
    </section>
  );
}
