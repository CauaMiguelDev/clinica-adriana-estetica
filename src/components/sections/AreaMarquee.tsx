"use client";

import { useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { LotusMark } from "@/components/ui/Logo";
import { AREAS, areaHref } from "@/lib/areas";

/**
 * Faixa das cinco áreas correndo de lado, em letra grande — a pausa entre os
 * tratamentos e o que dizem as clientes.
 *
 * É CSS (`.mq`, globals.css): uma trilha com a lista duas vezes desliza meia
 * largura e recomeça sem emenda. Só `translate`, então roda no compositor.
 * Para no mouse e no foco; o botão no canto pausa de vez (movimento que dura
 * mais de 5 s precisa de um jeito de parar). Com movimento reduzido, fica
 * parada. A segunda cópia é só visual: fora do leitor de tela e do Tab. As
 * pontas esmaecem (`.mq-view`), e o botão mora na ponta direita, sem cobrir
 * letra nenhuma.
 */
export function AreaMarquee() {
  const [paused, setPaused] = useState(false);

  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="mq-list">
      {AREAS.map((a) => (
        <li key={a.slug} className="flex items-center">
          <Link
            href={areaHref(a.slug)}
            tabIndex={copy ? -1 : undefined}
            className="mq-item font-display italic"
          >
            {a.category}
          </Link>
          <LotusMark className="mx-6 h-7 w-7 shrink-0 text-gold sm:mx-10 sm:h-9 sm:w-9" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Áreas de tratamento" className="mq relative border-y border-line/70 bg-surface/90 py-7 sm:py-10" data-paused={paused}>
      <div className="mq-view">
        <div className="mq-track">
          {list(false)}
          {list(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Retomar a faixa" : "Pausar a faixa"}
        className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:text-olive-dark sm:right-3"
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </section>
  );
}
