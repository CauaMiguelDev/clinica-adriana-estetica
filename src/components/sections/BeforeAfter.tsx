"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal, ImagePlus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { RESULTS, type ResultPair } from "@/lib/data";
import { spot } from "@/components/ui/Media";

/**
 * Antes & Depois.
 *
 * Só os pares com as duas fotos preenchidas em `RESULTS` (src/lib/data.ts)
 * viram comparador. Enquanto nenhum estiver pronto, a seção mostra uma linha
 * compacta com os comparativos que vêm por aí.
 *
 * O controle é um `input[type=range]` nativo, invisível por cima da imagem:
 * arrasto no mouse e no toque, setas do teclado e leitura por leitor de tela
 * vêm prontos do navegador — sem handler de drag próprio.
 */

function Comparator({ pair }: { pair: ResultPair }) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-panel">
      <Image
        src={pair.after}
        alt={`${pair.label} — depois`}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      <span className="absolute right-3 top-3 z-10 rounded-full bg-olive px-3 py-1 text-xs font-semibold text-white">
        Depois
      </span>

      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={pair.before}
          alt={`${pair.label} — antes`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <span className="absolute left-3 top-3 z-10 rounded-full bg-fg/75 px-3 py-1 text-xs font-semibold text-white">
          Antes
        </span>
      </div>

      {/* Linha e pega — puramente visuais, seguem o valor do range. */}
      <div
        className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-white shadow-lift"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-olive-dark shadow-lift">
          <MoveHorizontal size={20} />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Comparar antes e depois: ${pair.label}`}
        // touch-pan-y devolve o gesto vertical ao navegador: sem isso o range
        // cobre a imagem inteira e o dedo não consegue rolar a página por cima dela.
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}

export function BeforeAfter() {
  const ready = RESULTS.filter((p) => p.before && p.after);

  return (
    <section
      id="antes-depois"
      className={`relative bg-sand/60 ${ready.length ? "section-pad" : "py-14 sm:py-20"}`}
    >
      <div className="container-page">
        <SectionHeading
          align="left"
          title="Antes e depois,"
          accent={ready.length ? "lado a lado." : "em breve."}
          lead={
            ready.length
              ? "Arraste o controle de cada imagem para revelar a transformação."
              : "Estamos reunindo as fotos das nossas clientes, com a autorização de cada uma. Os primeiros comparativos que vão entrar aqui:"
          }
        />

        {ready.length ? (
          <>
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {ready.map((pair, i) => (
                <Reveal key={pair.label} variant="rise" index={i}>
                  <div onPointerMove={spot} className="panel-fx rounded-panel border border-line bg-surface p-4 shadow-soft transition-shadow duration-500 hover:shadow-lift sm:p-5">
                    <Comparator pair={pair} />
                    <div className="mt-5 flex items-center justify-between gap-4 px-1">
                      <h3 className="font-display text-lg font-semibold">{pair.label}</h3>
                      <span className="rounded-full border border-line bg-sand px-3 py-1 text-xs font-semibold text-olive-dark">
                        {pair.pro}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-muted">
              Fotos publicadas com autorização. Resultados variam conforme cada
              cliente.
            </p>
          </>
        ) : (
          // Sem fotos ainda: uma linha de cartões pequenos dizendo o que vem,
          // em vez de quatro molduras vazias do tamanho do comparador.
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS.map((pair, i) => (
              <Reveal key={pair.label} variant="rise" index={i} className="h-full">
                <div onPointerMove={spot} className="panel-fx flex h-full items-center gap-4 rounded-card border border-dashed border-olive/35 bg-surface/70 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-olive/10 text-olive">
                    <ImagePlus size={20} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold leading-snug">
                      {pair.label}
                    </h3>
                    <p className="text-sm text-muted">{pair.pro}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
