"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { useIntroReady } from "@/lib/intro";
import { IMAGES, img, type ImageKey } from "@/lib/data";

/**
 * Foto que entra por uma cortina: o recorte (`clip-path`) sobe de baixo para
 * cima enquanto a imagem assenta de 118% para 100%. As duas durações são
 * diferentes de propósito — a escala termina depois do recorte, e é esse
 * descompasso que faz parecer lente focando e não slide de apresentação.
 *
 * `clip-path` não é transform, então o `MotionConfig` da raiz não o anula no
 * movimento reduzido: a guarda é explícita aqui.
 *
 * Os filhos ficam por cima da foto (legenda, selo, degradê).
 *
 * **Parallax:** a foto anda mais devagar que a moldura enquanto atravessa a
 * tela (`parallax` = fração da altura; 0 desliga). Ela é ampliada na mesma
 * medida, então a borda nunca aparece. É CSS ligado à rolagem (`.sd-host` +
 * `.sd-drift`, globals.css): nada de JavaScript a cada quadro. Com movimento
 * reduzido, fica parada.
 *
 * Nada disso roda antes da abertura do site terminar (`useIntroReady`): a
 * cortina do Hero aconteceria escondida atrás do preloader.
 */
export function RevealImage({
  image,
  sizes,
  priority = false,
  className = "",
  imgClassName = "",
  parallax = 0.06,
  position,
  children,
}: {
  image: ImageKey;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  parallax?: number;
  /** Troca o enquadramento padrão da foto (`pos` em IMAGES) só aqui. */
  position?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const ready = useIntroReady();
  const show = useInView(ref, { once: true, margin: "-8% 0px" }) && ready;
  const calm = useReducedMotion();
  const { src, alt, pos } = IMAGES[image];

  const amt = calm ? 0 : parallax * 100;

  return (
    <div ref={ref} className={`sd-host relative overflow-hidden bg-sand ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={calm ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        animate={show ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 1.05, ease: EASE.enter }}
      >
        <div
          className={amt ? "sd-drift absolute inset-0" : "absolute inset-0"}
          style={
            amt
              ? ({ scale: String(1 + (2 * amt) / 100), "--y0": `${-amt}%`, "--y1": `${amt}%` } as CSSProperties)
              : undefined
          }
        >
        <motion.div
          className="absolute inset-0"
          initial={calm ? false : { scale: 1.18 }}
          animate={show ? { scale: 1 } : undefined}
          transition={{ duration: 1.5, ease: EASE.enter }}
        >
          <Image
            src={img(src)}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={`object-cover ${imgClassName}`}
            style={{ objectPosition: position ?? pos }}
          />
        </motion.div>
        </div>
      </motion.div>
      {children}
    </div>
  );
}

/**
 * Luz que segue o cursor dentro do card. O desenho mora em `.card-fx` / `.panel-fx`
 * (globals.css); aqui só se escreve a posição em variáveis CSS — nada de
 * estado React, então mover o mouse não re-renderiza o card.
 */
export function spot(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/**
 * A luz da grade inteira (`.card-group`): calcula o ponto do cursor em
 * relação a cada `.card-fx` de dentro, então o aro dos vizinhos também
 * acende onde a luz alcança. Lê todas as caixas antes de escrever qualquer
 * variável, para não forçar layout a cada cartão.
 */
export function spotGroup(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const cards = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(".card-fx"));
  const rects = cards.map((c) => c.getBoundingClientRect());
  cards.forEach((c, k) => {
    c.style.setProperty("--mx", `${e.clientX - rects[k].left}px`);
    c.style.setProperty("--my", `${e.clientY - rects[k].top}px`);
  });
}
