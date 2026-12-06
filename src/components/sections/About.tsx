"use client";

import Image from "next/image";
import { Gem, ShieldCheck, HeartHandshake, Leaf } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { spot, spotGroup } from "@/components/ui/Media";
import { CLINIC_PHOTOS, STATS } from "@/lib/data";

/**
 * A história da clínica: texto de um lado, números do outro e, embaixo, os
 * quatro valores da casa numa fileira (antes eram uma seção à parte).
 *
 * A galeria do espaço só aparece quando houver fotos reais em `CLINIC_PHOTOS`
 * (src/lib/data.ts). Três molduras vazias de "foto em breve" no meio da
 * página liam como site inacabado.
 */
const VALUES = [
  { icon: Gem, title: "Excelência", text: "Padrão premium em cada atendimento, do primeiro contato ao retorno." },
  { icon: ShieldCheck, title: "Segurança", text: "Protocolos rigorosos e profissionais certificadas em cada procedimento." },
  { icon: HeartHandshake, title: "Acolhimento", text: "Atendimento humano e personalizado — você não é mais um horário na agenda." },
  { icon: Leaf, title: "Bem-estar", text: "Cuidado integral do corpo e da mente, porque um não anda sem o outro." },
];

export function About() {
  const photos = CLINIC_PHOTOS.filter((p) => p.src);

  return (
    <section id="historia" className="section-pad relative">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              title="Nossa"
              accent="história."
            />
            <Reveal delay={0.2}>
              <div className="mt-6 max-w-xl space-y-4 text-pretty leading-relaxed text-muted sm:text-lg">
                <p>
                  O Espaço Cuide-se Bem nasceu em Ceilândia para juntar técnica,
                  tecnologia e um atendimento sem pressa. Quatro especialistas,
                  cada uma na sua área, e um cuidado que começa por ouvir você.
                </p>
                <p>
                  Cada atendimento começa com uma conversa: a gente escuta o que
                  você sente, explica o que vai fazer e só então começa — no seu
                  tempo, do seu jeito.
                </p>
                <p>
                  Acolhedor, limpo e organizado: é o que mais aparece nas
                  avaliações de quem já veio.
                </p>
              </div>
            </Reveal>
          </div>

          <div onPointerMove={spot} className="panel-fx grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-line bg-line shadow-soft">
            {STATS.map((s, i) => (
              <Reveal key={s.label} variant="rise" index={i} className="h-full">
                <div className="flex h-full flex-col justify-center bg-surface px-5 py-8 sm:px-7 sm:py-10">
                  <p className="font-display text-4xl font-semibold text-olive-dark sm:text-5xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div id="valores" onPointerMove={spotGroup} className="card-group mt-14 grid scroll-mt-[calc(var(--bar-h)+2rem)] gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} variant="rise" index={i} className="h-full">
              <div className="card-fx group flex h-full flex-col rounded-card border border-line bg-surface p-6 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-olive/10 text-olive transition-[background-color,color,transform] duration-500 group-hover:-rotate-6 group-hover:bg-olive group-hover:text-white">
                    <v.icon size={20} />
                  </span>
                  <span className="font-display text-2xl font-semibold text-line" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {photos.length > 0 && (
          <div onPointerMove={spotGroup} className="card-group mt-16 grid gap-5 sm:grid-cols-3">
            {photos.map((photo, i) => (
              <Reveal key={photo.label} variant="rise" index={i}>
                <figure className="card-fx group overflow-hidden rounded-panel border border-line shadow-soft">
                  <div className="glare relative aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={`${photo.label} do Espaço Cuide-se Bem`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <figcaption className="bg-surface px-4 py-3 text-sm font-medium">
                    {photo.label}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
