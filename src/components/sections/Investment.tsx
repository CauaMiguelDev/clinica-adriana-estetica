"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  MessageCircle,
  ClipboardCheck,
  BadgeCheck,
  QrCode,
  CreditCard,
  Wallet,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { ActionButton } from "@/components/ui/ActionButton";
import { spot, spotGroup } from "@/components/ui/Media";
import { CLINIC, PAYMENT, waLink } from "@/lib/data";

/**
 * Preços e pagamento — uma seção só (antes eram duas e uma página inteira).
 *
 * O valor depende do protocolo, que só sai na avaliação. Em vez de preço
 * inventado, responde o que a pessoa quer saber antes de perguntar: à
 * esquerda, **como o valor é definido** (três passos ligados por um fio que
 * se desenha ao chegar); à direita, **como pagar**, com o parcelamento em
 * destaque. "Consultar valor" de cada procedimento fica no catálogo de
 * /servicos.
 *
 * Na home e em /servicos. `#pagamento` é a seção; `#como-funciona` segue
 * apontando para os passos (links antigos de /precos).
 */
const STEPS = [
  {
    icon: MessageCircle,
    title: "Você chama no WhatsApp",
    text: "Conta o que procura e a gente marca a sua avaliação.",
  },
  {
    icon: ClipboardCheck,
    title: "Avaliação",
    text: "A especialista mapeia suas necessidades e o seu histórico, no rosto ou no corpo.",
  },
  {
    icon: BadgeCheck,
    title: "Protocolo e valor",
    text: "Você recebe o tratamento indicado e o valor fechado, sem compromisso.",
  },
];

// Na mesma ordem de PAYMENT: PIX, crédito, débito.
const PAY_ICON = [QrCode, CreditCard, Wallet];
const EASE = [0.22, 1, 0.36, 1] as const;

export function Investment() {
  const steps = useRef<HTMLOListElement>(null);
  const on = useInView(steps, { once: true, margin: "-15% 0px" });

  return (
    <section id="pagamento" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          align="left"
          title="Preços e"
          accent="pagamento."
          lead="Cada protocolo é montado para um caso — por isso o valor sai na avaliação, sem compromisso, e não numa tabela. Veja como funciona e como pagar."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Como o valor é definido */}
          <Reveal className="h-full">
            <div
              id="como-funciona"
              onPointerMove={spot}
              className="panel-fx relative flex h-full scroll-mt-[calc(var(--bar-h)+2rem)] flex-col overflow-hidden rounded-panel bg-olive-dark p-7 text-white shadow-lift sm:p-9"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgb(var(--gold)/0.28),transparent)]"
              />
              <h3 className="relative font-display text-2xl font-semibold">Como o valor é definido</h3>

              <ol ref={steps} className="relative mt-8 space-y-7">
                {/* Fio que liga os passos: desce quando a lista entra na tela. */}
                <motion.span
                  aria-hidden
                  className="absolute bottom-5 left-[1.375rem] top-5 w-px origin-top bg-gradient-to-b from-gold/80 via-white/30 to-gold/60"
                  initial={{ scaleY: 0 }}
                  animate={on ? { scaleY: 1 } : undefined}
                  transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
                />
                {STEPS.map((s, i) => (
                  <li key={s.title} className="relative flex gap-5">
                    <motion.span
                      className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-olive-dark shadow-soft"
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={on ? { scale: 1, opacity: 1 } : undefined}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.25 + i * 0.35 }}
                    >
                      <s.icon size={19} />
                      <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full border-2 border-olive-dark bg-terracotta text-[0.7rem] font-semibold text-white">
                        {i + 1}
                      </span>
                    </motion.span>
                    <motion.div
                      initial={{ opacity: 0, x: 12 }}
                      animate={on ? { opacity: 1, x: 0 } : undefined}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.35 + i * 0.35 }}
                    >
                      <p className="font-display text-lg font-semibold">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/80">{s.text}</p>
                    </motion.div>
                  </li>
                ))}
              </ol>

              <div className="relative mt-auto pt-9">
                <a
                  href={waLink(`Olá! Gostaria de um orçamento no ${CLINIC.name}.`)}
                  target="_blank"
                  rel="noopener"
                  className="group inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3 text-sm font-semibold text-olive-dark shadow-soft transition-colors duration-500 hover:bg-white active:scale-[0.98]"
                >
                  <MessageCircle size={16} /> Pedir uma estimativa
                </a>
                <p className="mt-3 text-xs leading-relaxed text-white/70">
                  A equipe responde com uma ideia de valor; o fechado sai na avaliação.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Como pagar */}
          <div onPointerMove={spotGroup} className="card-group flex flex-col gap-4">
            {PAYMENT.map((p, i) => {
              const Icon = PAY_ICON[i] ?? Wallet;
              // O parcelamento é o que mais decide; ganha o destaque.
              const featured = /crédito/i.test(p.label);
              return (
                <Reveal key={p.label} variant="left" index={i} className="flex-1">
                  <div
                    // O destaque ganha a luz que corre a borda (`glow-border`).
                    className={`card-fx group flex h-full items-center gap-5 rounded-card border p-6 shadow-soft sm:p-7 ${
                      featured ? "glow-border bg-surface" : "border-line bg-surface"
                    }`}
                  >
                    <span
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105 ${
                        featured ? "bg-olive text-white" : "bg-olive/10 text-olive"
                      }`}
                    >
                      <Icon size={24} />
                    </span>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 font-display text-xl font-semibold">
                        {p.label}
                        {featured && (
                          <span className="rounded-full bg-olive/10 px-2.5 py-0.5 font-sans text-[0.7rem] font-semibold text-olive-dark">
                            Parcelado
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{p.note}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
            <Reveal variant="fade" delay={0.3}>
              <ActionButton
                href="/servicos#procedimentos"
                variant="ghost"
                className="w-full"
              >
                Consultar o valor de um procedimento
              </ActionButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
