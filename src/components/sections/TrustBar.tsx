"use client";

import { useRef, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { DrawIcon } from "@/components/ui/DrawIcon";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { spot } from "@/components/ui/Media";
import { CLINIC, STATS } from "@/lib/data";

/**
 * Faixa de confiança, logo abaixo do Hero.
 *
 * Os quatro números da clínica (os mesmos de `STATS`, que a página "A
 * clínica" também usa) em tamanho de título, contando ao chegar, com uma
 * linha de apoio cada. A nota do Google ganha as cinco estrelas e leva aos
 * depoimentos. A segurança, que não é número, fecha a faixa numa linha
 * própria, com o escudo se desenhando.
 *
 * Movimento em globals.css ("Faixa de confiança"): as divisórias crescem do
 * meio e as estrelas acendem uma a uma depois da contagem.
 */
const NOTES: Record<string, string> = {
  "Anos de experiência": "cuidando de gente em Ceilândia",
  "Atendimentos realizados": "de rosto, corpo e bem-estar",
  Especialistas: "certificadas, cada uma na sua área",
  "Nota no Google": `em ${CLINIC.reviews} avaliações reais`,
};

export function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section aria-label="Diferenciais da clínica" className="relative pt-12 sm:pt-16">
      <div className="container-page">
        <div
          ref={ref}
          data-on={on}
          onPointerMove={spot}
          className="trust panel-fx overflow-hidden rounded-panel border border-line bg-surface shadow-soft"
        >
          <div className="trust-grid grid grid-cols-2 xl:grid-cols-4">
            {STATS.map((s, i) => {
              const rating = s.label === "Nota no Google";
              const body = (
                <>
                  <div className="flex flex-wrap items-end gap-x-2.5 gap-y-1.5">
                    {/* Algarismos alinhados: os da Cormorant são de texto
                        (o "1" e o "0" na altura do "x") e encolhiam os números; tabulares
                        para a contagem não tremer. */}
                    <p className="font-display text-4xl font-semibold leading-none text-fg [font-variant-numeric:lining-nums_tabular-nums] sm:text-5xl">
                      <AnimatedCounter
                        value={s.value}
                        suffix={s.suffix}
                        suffixClassName={s.suffix === "+" ? "text-terracotta" : undefined}
                      />
                    </p>
                    {rating && (
                      <span className="mb-1 flex gap-0.5 text-gold" role="img" aria-label="5 de 5 estrelas">
                        {[0, 1, 2, 3, 4].map((k) => (
                          <Star
                            key={k}
                            size={14}
                            aria-hidden
                            className="trust-star fill-current"
                            style={{ "--k": k } as CSSProperties}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-fg">{s.label}</p>
                  <p className="mt-0.5 text-sm leading-snug text-muted">{NOTES[s.label]}</p>
                </>
              );
              return (
                <Reveal key={s.label} variant="up" index={i} className="h-full">
                  <div className="h-full px-4 py-5 sm:px-7 sm:py-8">
                    {rating ? (
                      <a href="#resultados" className="group/r flex h-full flex-col">
                        {body}
                        <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-olive-dark">
                          Ver depoimentos
                          <ArrowRight
                            size={12}
                            aria-hidden
                            className="transition-transform duration-300 group-hover/r:translate-x-0.5"
                          />
                        </span>
                      </a>
                    ) : (
                      body
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="flex items-center gap-3 border-t border-line bg-sand/50 px-5 py-3 sm:justify-center sm:px-7">
            <DrawIcon className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-olive/10 text-olive-dark">
              <ShieldCheck size={16} />
            </DrawIcon>
            <p className="text-sm text-muted">
              <span className="font-semibold text-fg">Segurança em primeiro lugar:</span> protocolos
              rigorosos e material descartável.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
