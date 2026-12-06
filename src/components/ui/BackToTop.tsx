"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Voltar ao topo. O progresso de leitura já é mostrado pela barra do topo
 * (ScrollProgress) — aqui basta o botão.
 *
 * Até o desktop ele fica empilhado acima do WhatsApp, à direita: no canto
 * esquerdo cobria o começo das linhas de texto (e botões), que é por onde se lê.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-[5.5rem] right-[1.625rem] z-40 grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-olive-dark shadow-soft transition-all duration-500 hover:border-olive hover:shadow-lift sm:bottom-[6rem] sm:right-[1.875rem] lg:bottom-6 lg:left-6 lg:right-auto lg:h-12 lg:w-12 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp
        size={18}
        className="transition-transform duration-500 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
