"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RevealImage, spot } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/TextFx";
import { CLINIC, PROCEDURES, waLink } from "@/lib/data";
import { AREAS, areaHref, joinNames, type Area } from "@/lib/areas";

/**
 * As cinco áreas na home, em **cartões que se empilham ao rolar**.
 *
 * Cada cartão é `position: sticky` com um `top` um pouco maior que o do
 * anterior: ao rolar, o próximo sobe e para por cima, deixando a borda do de
 * baixo à mostra, como um baralho. Quem ficou embaixo encolhe e escurece de
 * leve: animação ligada à rolagem no CSS (`.stack-sink` / `.stack-shade` em
 * globals.css), que roda junto com o sticky e não repinta o cartão. Aqui só se
 * passam as faixas em variáveis. Os tons alternam para a troca ser visível.
 *
 * Sticky exige que nenhum ancestral tenha `overflow: hidden` — por isso a
 * guarda de overflow horizontal do site é `overflow-x: clip` (globals.css).
 *
 * A foto não tem parallax aqui: o cartão fica parado (sticky) e a foto
 * andaria dentro dele.
 *
 * Movimento reduzido: a pilha continua (é só rolagem), sem encolher.
 */
const N = AREAS.length;

/** Tom de cada cartão. `dark` troca a cor do texto e dos detalhes. */
const TONE = [
  { card: "bg-surface", dark: false },
  { card: "bg-olive-dark", dark: true },
  { card: "bg-sand", dark: false },
  { card: "bg-surface", dark: false },
  { card: "bg-olive-dark", dark: true },
];

export function ServicesTeaser() {
  return (
    <section id="servicos" className="section-pad relative">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            title="Nossos"
            accent="tratamentos."
            lead={`${PROCEDURES.length} procedimentos em cinco áreas, cada uma com a especialista que mais entende dela. Role para conhecer.`}
          />
          <Reveal variant="fade" delay={0.4}>
            <Link
              href="/servicos#procedimentos"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface/80 px-5 py-2.5 text-sm font-semibold text-olive-dark shadow-soft transition-colors hover:border-olive/40"
            >
              Ver os {PROCEDURES.length} procedimentos
              <ArrowRight
                size={16}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        {/* A pilha inteira é a régua da rolagem: o cartão i começa a encolher
            em i/N e termina quando o último chega, em (N-1)/N. */}
        <div className="stack mt-12" style={{ "--end": `${((N - 1) / N) * 100}%` } as CSSProperties}>
          {AREAS.map((area, i) => (
            <StackCard key={area.slug} area={area} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StackCard({ area, i }: { area: Area; i: number }) {
  // O último nunca é coberto: sem efeito.
  const last = i === N - 1;
  const { card, dark } = TONE[i % TONE.length];

  const Icon = area.icon;
  const shown = area.procedures.slice(0, 4);
  const more = area.procedures.length - shown.length;
  const soft = dark ? "text-white/75" : "text-muted";

  return (
    <div
      className="sticky pb-6 sm:pb-10"
      style={
        {
          top: `calc(var(--bar-h) + 1rem + ${i * 1.1}rem)`,
          "--from": `${(i / N) * 100}%`,
          "--to": 1 - (N - 1 - i) * 0.025,
        } as CSSProperties
      }
    >
      <article
        onPointerMove={spot}
        className={`${last ? "" : "stack-sink "}panel-fx group relative origin-top overflow-hidden rounded-panel border shadow-lift ${card} ${
          dark ? "border-olive-dark text-white" : "border-line text-fg"
        }`}
      >
        <div className="grid md:grid-cols-[1.1fr_1fr]">
          <RevealImage
            image={area.image}
            sizes="(max-width: 768px) 100vw, 55vw"
            parallax={0}
            className="glare h-44 sm:h-64 md:h-auto md:min-h-[27rem]"
          >
            <span className="absolute bottom-3 left-4 rounded-full bg-fg/60 px-2.5 py-1 text-[0.68rem] text-white">
              Imagem ilustrativa
            </span>
          </RevealImage>

          <div className="flex flex-col p-6 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between">
              <span
                className={`grid h-12 w-12 place-items-center rounded-xl ${
                  dark ? "bg-white/10 text-white" : "bg-olive/10 text-olive"
                }`}
              >
                <Icon size={22} />
              </span>
              <span className={`font-display text-sm lining-nums tabular-nums ${soft}`}>
                0{i + 1} <span className="opacity-60">/ 0{N}</span>
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {area.category}
            </h3>
            <p className={`mt-2 leading-relaxed sm:text-lg ${soft}`}>{area.blurb}</p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Procedimentos de ${area.category}`}>
              {shown.map((p) => (
                <li
                  key={p.id}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    dark ? "border-white/20 text-white/90" : "border-line bg-bg/60 text-fg"
                  }`}
                >
                  {p.name}
                </li>
              ))}
              {more > 0 && (
                <li className={`rounded-full px-3 py-1 text-xs font-semibold ${soft}`}>+{more}</li>
              )}
            </ul>

            <p className={`mt-5 text-sm ${soft}`}>Com {joinNames(area.pros)}</p>

            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
              <Link
                href={areaHref(area.slug)}
                className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold shadow-soft transition-colors duration-500 active:scale-[0.98] ${
                  dark
                    ? "bg-bg text-olive-dark hover:bg-white"
                    : "bg-olive text-white hover:bg-olive-dark"
                }`}
              >
                Ver os procedimentos
                <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <a
                href={waLink(`Olá! Gostaria de agendar uma avaliação de ${area.category} no ${CLINIC.name}.`)}
                target="_blank"
                rel="noopener"
                className={`link-u inline-flex items-center gap-2 text-sm font-semibold ${
                  dark ? "text-white" : "text-olive-dark"
                }`}
              >
                <MessageCircle size={16} /> Agendar avaliação
              </a>
            </div>
          </div>
        </div>

        {/* Sombra que cresce quando o próximo cartão cobre este. */}
        {!last && (
          <span aria-hidden className="stack-shade pointer-events-none absolute inset-0 bg-fg opacity-0" />
        )}
      </article>
    </div>
  );
}
