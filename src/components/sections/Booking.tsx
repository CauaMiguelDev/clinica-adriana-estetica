"use client";

import Link from "next/link";
import {
  MessageCircle,
  Phone,
  Instagram,
  Mail,
  CalendarCheck,
  Clock,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { RevealImage, spot, spotGroup } from "@/components/ui/Media";
import { CLINIC, waLink } from "@/lib/data";
import { BookingForm } from "@/components/sections/BookingForm";

/**
 * Agendamento — o objetivo nº 2 do site, logo depois de conhecer os serviços.
 *
 * Duas partes: os canais diretos (o WhatsApp em destaque) e o formulário de
 * agendamento em três passos (`BookingForm`), que não tem back-end — monta a
 * mensagem de WhatsApp com procedimento, dia e período e abre a conversa.
 * Nada é armazenado nem enviado a terceiros. Endereço e mapa ficam
 * na seção Contato, logo abaixo, e não se repetem aqui.
 */

const CHANNELS = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "Resposta mais rápida",
    value: CLINIC.phoneDisplay,
    href: waLink(`Olá! Gostaria de agendar um horário no ${CLINIC.name}.`),
    primary: true,
  },
  {
    icon: Phone,
    title: "Telefone",
    detail: CLINIC.hours,
    value: CLINIC.phoneDisplay,
    href: `tel:+${CLINIC.whatsapp}`,
    primary: false,
  },
  {
    icon: Instagram,
    title: "Instagram",
    detail: "Bastidores e novidades",
    value: CLINIC.instagramHandle,
    href: CLINIC.instagram,
    primary: false,
  },
  {
    icon: Mail,
    title: "E-mail",
    detail: "Para assuntos sem pressa",
    // O endereço inteiro não cabe no cartão estreito; ele aparece por extenso
    // na seção Contato, logo abaixo.
    value: "Enviar um e-mail",
    href: `mailto:${CLINIC.email}`,
    primary: false,
  },
];

export function Booking() {
  return (
    <>
      <section id="canais" aria-label="Canais de atendimento" className="relative pb-16 pt-8 sm:pb-20">
        <div className="container-page">
          <Channels />
        </div>
      </section>

      <section id="agendar" className="section-pad relative bg-sand/60">
        <div className="container-page">
          <SectionHeading
            align="left"
            title="Escolha o seu"
            accent="horário."
            lead="Diga o que quer fazer e quando fica melhor. A mensagem abre pronta no seu WhatsApp e a equipe confirma o horário."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <Reveal>
              <BookingForm />
            </Reveal>

            <Reveal delay={0.1}>
              <div onPointerMove={spot} className="panel-fx group flex h-full flex-col overflow-hidden rounded-panel border border-line bg-surface shadow-soft">
                <RevealImage
                  image="skincare"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="glare aspect-[16/9] lg:aspect-auto lg:min-h-[12rem] lg:flex-1"
                />
                <div className="space-y-5 p-6 sm:p-8">
                  <div className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-olive/10 text-olive">
                      <CalendarCheck size={20} />
                    </span>
                    <div>
                      <p className="font-medium">Avaliação primeiro</p>
                      <p className="text-sm leading-relaxed text-muted">
                        A avaliação facial ou corporal com nossas especialistas
                        é o que define o protocolo certo para o seu caso.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-olive/10 text-olive">
                      <Clock size={20} />
                    </span>
                    <div>
                      <p className="font-medium">{CLINIC.hours}</p>
                      <p className="text-sm leading-relaxed text-muted">
                        Atendemos com agendamento prévio, para garantir o seu
                        horário só para você.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/** Os quatro canais, o WhatsApp em destaque. Usado aqui e na home. */
function Channels({ cols = "sm:grid-cols-2 lg:grid-cols-4" }: { cols?: string }) {
  return (
    <div onPointerMove={spotGroup} className={`card-group grid gap-4 ${cols}`}>
      {CHANNELS.map((c, i) => (
        <Reveal key={c.title} variant="rise" index={i} className="h-full">
          <a
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener"
            // O WhatsApp, canal principal, ganha a luz que corre a borda.
            style={c.primary ? ({ "--glow-bg": "var(--olive)", "--glow-track": "var(--olive)" } as React.CSSProperties) : undefined}
            className={`card-fx group grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 rounded-card border p-5 shadow-soft sm:flex sm:flex-col sm:items-start sm:gap-1 sm:p-6 ${
              c.primary
                ? "glow-border bg-olive text-white"
                : "border-line bg-surface hover:border-olive/30"
            }`}
          >
            <span
              className={`row-span-3 grid h-11 w-11 place-items-center rounded-xl transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 ${
                c.primary ? "bg-white/15 text-white" : "bg-olive/10 text-olive"
              }`}
            >
              <c.icon size={20} />
            </span>
            <span className="font-display text-lg font-semibold leading-tight sm:mt-4">
              {c.title}
            </span>
            <span
              className={`text-sm ${c.primary ? "text-white/80" : "text-muted"}`}
            >
              {c.detail}
            </span>
            <span
              className={`mt-0.5 text-sm font-semibold [overflow-wrap:anywhere] sm:mt-2 ${
                c.primary ? "text-white" : "text-olive-dark"
              }`}
            >
              {c.value}
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}

/**
 * Fecho da home: os canais e o endereço, para agendar sem sair da página.
 * O formulário e o mapa ficam em /contato.
 */
export function BookingTeaser() {
  return (
    <section id="agende" className="section-pad relative bg-sand/60">
      <div className="container-page">
        <SectionHeading
          align="left"
          title="Agende o seu"
          accent="horário."
          lead="Escolha o que quer fazer e quando fica melhor: a mensagem abre pronta no seu WhatsApp e a equipe confirma. Prefere falar direto? Use um dos canais."
        />
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <BookingForm />
          </Reveal>
          <div className="space-y-5">
            <Channels cols="grid-cols-1 sm:grid-cols-2" />
            <Reveal>
              <div onPointerMove={spot} className="panel-fx flex flex-col gap-4 rounded-card border border-line bg-surface p-6 shadow-soft">
                <p className="flex items-start gap-3 text-sm leading-relaxed">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-olive/10 text-olive">
                    <MapPin size={19} />
                  </span>
                  <span>
                    <span className="block font-semibold">{CLINIC.address}</span>
                    <span className="text-muted">{CLINIC.hours}</span>
                  </span>
                </p>
                <Link
                  href="/contato#contato"
                  className="link-u inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-olive-dark"
                >
                  Ver no mapa e como chegar <ArrowUpRight size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
