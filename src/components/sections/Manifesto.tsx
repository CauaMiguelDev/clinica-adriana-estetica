import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Manifesto — o jeito da casa, numa frase grande que se acende palavra por
 * palavra enquanto atravessa a tela.
 *
 * O texto é o da história da clínica (Sobre), não uma frase inventada. O
 * acender é CSS ligado à rolagem (`.mf` / `.mf-w`, globals.css): cada palavra
 * tem a sua faixa (`--a` → `--b`) dentro da passagem da seção, e as faixas se
 * sobrepõem para a luz correr em onda, não em degraus. Sem suporte ou com
 * movimento reduzido, a frase aparece inteira.
 */
const LINE = "Cada atendimento começa com uma conversa: a gente escuta o que você sente, explica o que vai fazer e só então começa —";
const CODA = "no seu tempo, do seu jeito.";

export function Manifesto() {
  const words = [...LINE.split(" "), ...CODA.split(" ")];
  const lead = LINE.split(" ").length;
  const n = words.length;
  // A frase acende entre 18% e 58% da passagem da seção pela tela.
  const at = (k: number) => `${(18 + (40 * k) / n).toFixed(2)}%`;

  return (
    <section aria-labelledby="manifesto-t" className="mf section-pad relative">
      <div className="container-page">
        <p className="flex items-center gap-3 text-sm font-semibold text-olive-dark">
          <span aria-hidden className="h-px w-10 bg-gold" />
          Nosso jeito
        </p>
        <h2
          id="manifesto-t"
          className="mt-6 max-w-5xl text-balance font-display text-[2.1rem] font-medium leading-[1.12] tracking-[-0.015em] sm:text-5xl lg:text-[4rem] lg:leading-[1.08]"
        >
          {words.map((w, k) => (
            <span
              key={k}
              className={`mf-w${k >= lead ? " italic text-terracotta-dark" : ""}`}
              style={{ "--a": at(k), "--b": at(k + 3) } as CSSProperties}
            >
              {w}{k < n - 1 ? " " : ""}
            </span>
          ))}
        </h2>
        <Link
          href="/sobre"
          className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-olive-dark sm:text-base"
        >
          <span className="link-u">Conheça a clínica e a equipe</span>
          <ArrowRight size={16} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
