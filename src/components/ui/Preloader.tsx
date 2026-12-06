"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LotusBloom } from "@/components/ui/LotusBloom";
import { setIntroReady } from "@/lib/intro";

/**
 * Abertura do site.
 *
 * 1. Num fundo oliva com uma luz que respira, a lótus da marca **desabrocha**:
 *    as pétalas marfim de ponta dourada abrem de fora para dentro enquanto o
 *    contorno se desenha; as folhas aparecem na água e as ondas se abrem.
 * 2. O nome sobe letra a letra, com a frase da clínica embaixo; uma linha
 *    fina dourada mostra o carregamento.
 * 3. Pronto o site, a linha fecha, o conteúdo sobe e se apaga e o painel
 *    inteiro **se ergue como um véu** — a borda de baixo é curva, então a
 *    página aparece por baixo de um arco. O Hero entra enquanto o véu sobe
 *    (ver lib/intro.ts).
 *
 * A entrada é toda CSS (globals.css, "Abertura"): começa na primeira pintura,
 * antes do React carregar. Este componente só espera e troca `data-phase`:
 * on → done (a linha fecha) → leaving (o conteúdo some) → out (o véu sobe)
 * → off (desmonta).
 *
 * Espera de verdade — as fontes (`document.fonts.ready`) e o `load` da
 * janela, que inclui as fotos do Hero — com dois limites: mínimo de 2,2s (o
 * tempo da flor abrir; sair antes cortaria o desenho) e máximo de 3,8s (rede
 * lenta não prende ninguém aqui).
 *
 * Sem contador de porcentagem — número correndo lê como sistema, não como spa.
 *
 * Só na primeira visita da sessão: o script do `<head>` (layout.tsx) marca
 * `data-intro="skip"` antes da primeira pintura e o CSS esconde o painel.
 * Trocar de página nunca mostra isto, porque o layout não remonta. Se o
 * JavaScript falhar, o CSS some com o painel aos 5s.
 */
const MIN_MS = 2200;
const MAX_MS = 3800;
const NAME = "Cuide-se Bem";

type Phase = "on" | "done" | "leaving" | "out" | "off";

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("on");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    // Com JavaScript vivo quem manda é o React: o failsafe do CSS (5s) cortaria
    // o véu no meio numa rede lenta (saída até ~5,9s).
    root.current?.style.setProperty("animation", "none");
    if (html.dataset.intro === "skip") {
      setIntroReady();
      setPhase("off");
      return;
    }

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    html.style.overflow = "hidden";

    const t0 = performance.now();
    let left = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const leave = () => {
      if (left) return;
      left = true;
      const wait = Math.max(0, (still ? 300 : MIN_MS) - (performance.now() - t0));
      later(() => {
        setPhase("done");
        later(() => {
          setPhase("leaving");
          later(() => {
            html.style.overflow = "";
            try {
              sessionStorage.setItem("intro", "1");
            } catch {
              /* aba anônima sem storage: mostra de novo, sem problema */
            }
            setIntroReady();
            setPhase("out");
            // O `transitionend` do véu desmonta; isto é a garantia.
            later(() => setPhase("off"), 1700);
          }, still ? 0 : 380);
        }, 450);
      }, wait);
    };

    const loaded = new Promise<void>((done) => {
      if (document.readyState === "complete") done();
      else window.addEventListener("load", () => done(), { once: true });
    });
    Promise.all([loaded, document.fonts?.ready]).then(leave, leave);
    later(leave, MAX_MS);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      html.style.overflow = "";
    };
  }, []);

  if (phase === "off") return null;

  return (
    <div
      ref={root}
      data-phase={phase}
      role="presentation"
      className="preloader fixed inset-0 z-[200] touch-none"
    >
      {/* O véu: um pouco mais alto que a tela, com a borda de baixo em arco
          escondida abaixo da dobra até ele começar a subir. */}
      <div
        className="pre-veil absolute inset-x-0 top-0 h-[calc(100%+14vh)] overflow-hidden bg-olive-dark [border-bottom-left-radius:50%_14vh] [border-bottom-right-radius:50%_14vh]"
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && phase === "out") setPhase("off");
        }}
      >
        <span aria-hidden className="preloader-glow absolute -inset-[15%]" />
      </div>

      <div className="pre-content absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-bg">
        <div aria-hidden className="relative w-60 sm:w-72">
          <span className="pre-halo" />
          <span className="pre-ripple" style={{ "--at": "1.1s" } as CSSProperties} />
          <span className="pre-ripple" style={{ "--at": "2.7s" } as CSSProperties} />
          <LotusBloom className="pre-bloom relative" />
        </div>

        <span
          className="pre-fade mt-5 text-[0.68rem] uppercase tracking-[0.36em] text-bg/60"
          style={{ "--at": "0.6s" } as CSSProperties}
        >
          Espaço
        </span>
        <span className="mt-2 flex font-display text-4xl font-semibold leading-none sm:text-5xl" aria-label={NAME}>
          {NAME.split("").map((ch, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em]">
              <span className="pre-letter" style={{ "--i": i } as CSSProperties}>
                {/* Espaço comum num inline-block vazio some; o não separável fica. */}
                {ch === " " ? " " : ch}
              </span>
            </span>
          ))}
        </span>
        <span
          className="pre-fade mt-3 text-sm text-bg/70"
          style={{ "--at": "1.25s" } as CSSProperties}
        >
          Estética e bem-estar em Ceilândia
        </span>

        <span className="mt-8 block h-px w-28 overflow-hidden rounded-full bg-bg/15" aria-hidden>
          <span className="pre-bar block h-full w-full bg-gold" />
        </span>
        <span className="sr-only">Carregando o site</span>
      </div>
    </div>
  );
}
