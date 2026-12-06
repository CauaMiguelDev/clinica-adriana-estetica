"use client";

import Link from "next/link";
import { Sparkles, Users, Star, MapPin, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { spotGroup } from "@/components/ui/Media";
import { TiltCard } from "@/components/ui/TiltCard";
import { BLOG, CLINIC, PAYMENT, PROCEDURES, TEAM } from "@/lib/data";
import { joinNames } from "@/lib/areas";

/**
 * O mapa do site na home: as três páginas (e os resultados, que moram na da
 * clínica), um cartão cada. A linha de baixo de cada cartão é um dado real —
 * o motivo para clicar.
 */
const ITEMS = [
  {
    href: "/servicos",
    icon: Sparkles,
    title: "Tratamentos e preços",
    text: "Cada procedimento por área, com duração, quem atende, formas de pagamento e como o valor é definido.",
    meta: `${PROCEDURES.length} procedimentos · ${PAYMENT.length} formas de pagar`,
  },
  {
    href: "/sobre",
    icon: Users,
    title: "A clínica e a equipe",
    text: "A história do espaço, os valores e as especialistas que vão cuidar de você.",
    meta: joinNames(TEAM.map((p) => p.name.replace(/^Dra\.\s*/, ""))),
  },
  {
    href: "/sobre#resultados",
    icon: Star,
    title: "Resultados e dicas",
    text: "Depoimentos reais, antes e depois, Instagram e dicas das especialistas.",
    meta: `Nota ${CLINIC.rating.toFixed(1).replace(".", ",")} no Google · ${BLOG.length} dicas`,
  },
  {
    href: "/contato",
    icon: MapPin,
    title: "Agendar e contato",
    text: "Escolha o dia e o período, fale pelo WhatsApp ou veja o endereço e o mapa.",
    meta: CLINIC.hours,
  },
];

export function Explore() {
  return (
    <section id="explorar" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          title="Quer saber"
          accent="mais?"
          lead="O site tem só três páginas além desta. Escolha por onde seguir."
        />

        <div onPointerMove={spotGroup} className="card-group mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <Reveal key={item.href} variant="rise" index={i} className="h-full">
              <TiltCard strength={0.5} className="h-full">
              <Link
                href={item.href}
                className="card-fx group flex h-full flex-col rounded-card border border-line bg-surface/90 p-6 shadow-soft hover:border-olive/30 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-olive/10 text-olive transition-all duration-500 group-hover:-rotate-3 group-hover:scale-105 group-hover:bg-olive group-hover:text-white">
                    <item.icon size={22} />
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-olive-dark"
                  />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
                <p className="mt-5 border-t border-line pt-4 text-sm font-medium text-olive-dark">
                  {item.meta}
                </p>
              </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
