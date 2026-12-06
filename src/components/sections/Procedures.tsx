"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Target, Plus, Check, MessageCircle, CalendarCheck, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { RevealImage, spot, spotGroup } from "@/components/ui/Media";
import { ActionButton } from "@/components/ui/ActionButton";
import { PROCEDURES, CLINIC, waLink, type Procedure } from "@/lib/data";
import { AREAS, joinNames, plural, type Area } from "@/lib/areas";

/**
 * O catálogo de /servicos como um **explorador por área**: à esquerda as
 * cinco áreas (abas), à direita o painel da área escolhida — foto, resumo,
 * quem atende, duração — e os procedimentos dela. Substituiu os cinco
 * cartões de área + o catálogo corrido (cinco telas de rolagem) e a lista de
 * preços, que repetia os mesmos procedimentos: "Consultar valor" agora mora
 * em cada cartão.
 *
 * - Todos os painéis estão no HTML (os inativos com `hidden`), então busca e
 *   leitor de tela acham todos os procedimentos.
 * - `/servicos#facial` etc. continua funcionando: a aba tem o `id` da área, e
 *   o painel abre pela âncora — ao carregar a página e ao clicar num link da
 *   área (menu, rodapé, home) já estando aqui.
 * - Abas no padrão WAI: setas trocam de aba, só a ativa entra no Tab.
 * - No celular as abas viram uma fileira de chips que gruda sob o cabeçalho.
 *   Para ninguém achar que só existem as duas primeiras: a borda esmaece do
 *   lado onde há mais, uma seta (que empurra de leve) rola a fileira, ela
 *   "espia" para o lado uma vez ao entrar na tela, e a aba escolhida vem
 *   para o centro.
 * - Trocar de área: a pílula desliza até a aba (`layoutId`) e os cartões do
 *   painel sobem em cascata (`.panel-in`, CSS — recomeça sozinho quando o
 *   painel sai de `display: none`).
 */
const SLUGS = AREAS.map((a) => a.slug);

export function Procedures() {
  const [active, setActive] = useState(SLUGS[0]);
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  // Há abas escondidas à esquerda / à direita da fileira (só no celular).
  const [moreL, setMoreL] = useState(false);
  const [moreR, setMoreR] = useState(false);

  const measure = () => {
    const r = row.current;
    if (!r) return;
    setMoreL(r.scrollLeft > 4);
    setMoreR(r.scrollLeft + r.clientWidth < r.scrollWidth - 4);
  };

  useEffect(() => {
    const r = row.current;
    if (!r) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(r);
    // Ao entrar na tela, a fileira espia para o lado e volta: mostra que rola.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (still || r.scrollLeft > 0 || r.scrollWidth <= r.clientWidth) return;
        setTimeout(() => r.scrollTo({ left: 64, behavior: "smooth" }), 400);
        setTimeout(() => r.scrollLeft < 70 && r.scrollTo({ left: 0, behavior: "smooth" }), 1300);
      },
      { threshold: 1 },
    );
    io.observe(r);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  // A aba escolhida vai para o centro da fileira (no desktop não rola: no-op).
  useEffect(() => {
    const r = row.current;
    const chip = document.getElementById(`${active}-aba`);
    if (!r || !chip || r.scrollWidth <= r.clientWidth) return;
    r.scrollTo({ left: chip.offsetLeft - (r.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const slide = (dir: 1 | -1) => {
    const r = row.current;
    r?.scrollBy({ left: dir * r.clientWidth * 0.7, behavior: "smooth" });
  };

  // Âncora → aba. Lê ao montar e a cada clique num link para uma área: o
  // roteador do Next muda a URL sem disparar `hashchange`.
  useEffect(() => {
    const open = (hash: string) => {
      const slug = hash.slice(1);
      if (SLUGS.includes(slug)) setActive(slug);
    };
    open(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a?.hash) return;
      const url = new URL(a.href);
      if (url.pathname.replace(/\/$/, "").endsWith("/servicos")) open(url.hash);
    };
    const onHash = () => open(window.location.hash);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  function pick(slug: string) {
    setActive(slug);
    window.history.replaceState(null, "", `#${slug}`);
    // Trocou lá embaixo de um painel longo: volta ao começo do explorador.
    const top = box.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - 96, behavior: "smooth" });
  }

  function onKey(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = SLUGS[(SLUGS.indexOf(active) + step + SLUGS.length) % SLUGS.length];
    pick(next);
    document.getElementById(`${next}-aba`)?.focus();
  }

  return (
    <section id="procedimentos" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          align="left"
          title="Escolha uma área,"
          accent="veja cada tratamento."
          lead={`${PROCEDURES.length} procedimentos em cinco áreas. Toque numa área para ver o que ela trata, quem atende, quanto tempo leva — e agende ou consulte o valor ali mesmo.`}
        />

        {/* minmax(0, …): sem isso a fileira de chips (larga, rola de lado)
            esticava a coluna e o painel saía da tela no celular. */}
        <div ref={box} className="relative mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
          {/* Alvos de /servicos#<área>: o começo do explorador. A âncora não
              pode ser a aba — ela é sticky, e a rolagem até ela caía fora do
              painel (de outra página, ia parar em "Preços e pagamento"). */}
          {SLUGS.map((s) => (
            <span key={s} id={s} aria-hidden className="pointer-events-none absolute top-0 scroll-mt-[calc(var(--bar-h)+1rem)]" />
          ))}
          <div className="sticky top-[--bar-visible] z-20 -mx-5 bg-bg/95 px-5 py-3 sm:-mx-8 sm:px-8 transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:top-[calc(var(--bar-visible)+1.5rem)] lg:mx-0 lg:self-start lg:bg-transparent lg:p-0">
            <div className="relative">
              <div
                ref={row}
                role="tablist"
                aria-label="Áreas de tratamento"
                aria-orientation="vertical"
                onKeyDown={onKey}
                onScroll={measure}
                data-l={moreL}
                data-r={moreR}
                className="chip-row no-scrollbar relative -mx-5 flex scroll-px-5 gap-2 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
              >
                {AREAS.map((a) => (
                  <AreaTab key={a.slug} area={a} on={a.slug === active} onPick={pick} />
                ))}
              </div>
              <RowArrow dir={-1} show={moreL} onClick={() => slide(-1)} />
              <RowArrow dir={1} show={moreR} onClick={() => slide(1)} />
            </div>
            <Help className="mt-6 hidden lg:flex" />
          </div>

          <div>
            {AREAS.map((a, i) => (
              <Panel key={a.slug} area={a} n={i + 1} on={a.slug === active} />
            ))}
            <Help className="mt-6 lg:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Seta sobre a borda esmaecida da fileira: só no celular, só se há mais. */
function RowArrow({ dir, show, onClick }: { dir: 1 | -1; show: boolean; onClick: () => void }) {
  const Icon = dir > 0 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir > 0 ? "Ver mais áreas à direita" : "Ver áreas à esquerda"}
      className={`absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-olive-dark shadow-soft transition-[opacity,visibility,transform] duration-500 active:scale-95 lg:hidden ${
        dir > 0 ? "-right-1" : "-left-1"
      } ${show ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      <Icon size={18} className={dir > 0 ? "nudge-x" : undefined} />
    </button>
  );
}

function AreaTab({ area, on, onPick }: { area: Area; on: boolean; onPick: (slug: string) => void }) {
  const Icon = area.icon;
  return (
    <button
      type="button"
      role="tab"
      id={`${area.slug}-aba`}
      aria-selected={on}
      aria-controls={`${area.slug}-painel`}
      tabIndex={on ? 0 : -1}
      onClick={() => onPick(area.slug)}
      className={`group relative flex shrink-0 items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-colors duration-500 lg:w-full lg:px-4 lg:py-3.5 ${
        on ? "border-transparent text-white" : "border-line bg-surface/80 text-fg hover:border-olive/40"
      }`}
    >
      {on && (
        <motion.span
          layoutId="area-pill"
          className="absolute inset-0 rounded-2xl bg-olive shadow-lift"
          transition={{ type: "spring", stiffness: 230, damping: 30 }}
        />
      )}
      <span
        className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-[background-color,transform] duration-500 group-hover:-rotate-3 ${
          on ? "bg-white/15" : "bg-olive/10 text-olive"
        }`}
      >
        <Icon size={18} />
      </span>
      <span className="relative whitespace-nowrap text-sm font-semibold leading-tight">
        {area.category}
        <span className={`block text-xs font-normal ${on ? "text-white/80" : "text-muted"}`}>
          {plural(area.procedures.length, "procedimento", "procedimentos")}
        </span>
      </span>
    </button>
  );
}

/** "45 min" → 45. */
const minutes = (p: Procedure) => parseInt(p.duration, 10);

function Panel({ area, n, on }: { area: Area; n: number; on: boolean }) {
  const Icon = area.icon;
  const times = area.procedures.map(minutes).filter(Number.isFinite);
  const lo = Math.min(...times);
  const hi = Math.max(...times);

  return (
    <div
      id={`${area.slug}-painel`}
      role="tabpanel"
      aria-labelledby={`${area.slug}-aba`}
      hidden={!on}
    >
      <div onPointerMove={spot} className="panel-rise panel-fx group grid overflow-hidden rounded-panel border border-line bg-surface shadow-soft md:grid-cols-[1.05fr_1fr]">
        <RevealImage
          image={area.image}
          sizes="(max-width: 768px) 100vw, 40vw"
          className="glare h-48 sm:h-64 md:h-auto md:min-h-[20rem]"
        >
          <span className="absolute bottom-3 left-4 rounded-full bg-fg/60 px-2.5 py-1 text-[0.68rem] text-white">
            Imagem ilustrativa
          </span>
        </RevealImage>

        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-olive/10 text-olive">
              <Icon size={22} />
            </span>
            <span className="font-display text-sm tabular-nums text-muted">
              0{n} <span className="opacity-60">/ 0{AREAS.length}</span>
            </span>
          </div>
          <h3 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            {area.category}
          </h3>
          <p className="mt-2 leading-relaxed text-muted sm:text-lg">{area.blurb}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-bg/70 px-3 py-3 sm:px-4">
              <dt className="text-xs text-muted">Procedimentos</dt>
              <dd className="font-display text-xl font-semibold">{area.procedures.length}</dd>
            </div>
            <div className="rounded-xl bg-bg/70 px-3 py-3 sm:px-4">
              <dt className="text-xs text-muted">Duração da sessão</dt>
              <dd className="font-display text-xl font-semibold">
                {lo === hi ? `${lo} min` : `${lo}–${hi} min`}
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm text-muted">
            Com <span className="font-semibold text-olive-dark">{joinNames(area.pros)}</span>
          </p>

          <div className="mt-auto pt-6">
            <ActionButton
              href={waLink(`Olá! Gostaria de agendar uma avaliação de ${area.category} no ${CLINIC.name}.`)}
              target="_blank"
              rel="noopener"
              aria-label={`Agendar avaliação de ${area.category}`}
              className="w-full sm:w-auto"
            >
              <CalendarCheck size={16} /> Agendar avaliação
            </ActionButton>
          </div>
        </div>
      </div>

      <ul onPointerMove={spotGroup} className="card-group panel-in mt-5 grid gap-4 sm:grid-cols-2">
        {area.procedures.map((p, i) => (
          <li key={p.id} style={{ "--i": i + 1 } as React.CSSProperties}>
            <ProcedureCard p={p} i={i} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProcedureCard({ p, i }: { p: Procedure; i: number }) {
  const [open, setOpen] = useState(false);
  const id = `${p.id}-mais`;

  return (
    <article
      className="card-fx group flex h-full flex-col rounded-card border border-line bg-surface p-5 shadow-soft hover:border-olive/30 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-sm lining-nums tabular-nums text-terracotta">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-olive/10 px-2.5 py-1 text-xs font-medium text-olive-dark">
          <Clock size={12} aria-hidden /> {p.duration}
        </span>
      </div>

      <h4 className="mt-3 font-display text-lg font-semibold leading-snug">{p.name}</h4>
      <p className="mt-1 text-xs text-muted">
        com <span className="font-semibold text-olive-dark">{p.pro}</span>
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="mt-4 flex w-full items-center justify-between gap-3 rounded-xl bg-bg/70 px-3.5 py-2.5 text-sm font-semibold transition-colors duration-500 hover:bg-sand"
      >
        Para quem é e benefícios
        <Plus
          size={16}
          aria-hidden
          className={`text-olive transition-transform duration-500 ${open ? "rotate-45" : ""}`}
        />
      </button>
      {/* Sempre no HTML (busca, leitor de tela); só a altura abre e fecha. */}
      <motion.div
        id={id}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden={!open}
        className="overflow-hidden"
      >
        <p className="flex items-start gap-2 pt-3 text-sm text-muted">
          <Target size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden />
          {p.indication}
        </p>
        <ul className="mt-2 space-y-1.5">
          {p.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm">
              <Check size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden />
              {b}
            </li>
          ))}
        </ul>
      </motion.div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <a
          href={waLink(`Olá! Gostaria de agendar o procedimento "${p.name}" (${p.pro}) no ${CLINIC.name}.`)}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 rounded-full bg-olive px-4 py-3 text-xs font-semibold sm:py-2 text-white shadow-soft transition-colors duration-500 hover:bg-olive-dark active:scale-[0.98]"
        >
          <MessageCircle size={14} /> Agendar
        </a>
        <a
          href={waLink(`Olá! Gostaria de saber o valor do procedimento "${p.name}" (${p.pro}) no ${CLINIC.name}.`)}
          target="_blank"
          rel="noopener"
          aria-label={`Consultar valor: ${p.name}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-olive/40 px-4 py-3 text-xs font-semibold sm:py-2 text-olive-dark transition-colors duration-500 hover:border-olive hover:bg-olive/5"
        >
          Consultar valor
        </a>
      </div>
    </article>
  );
}

/** Para quem chega sem saber qual procedimento quer. */
function Help({ className = "" }: { className?: string }) {
  return (
    <Reveal variant="fade" className={className}>
      <div className="flex flex-col gap-3 rounded-card border border-dashed border-olive/40 bg-surface/95 p-5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold/20 text-gold-dark">
          <Sparkles size={17} />
        </span>
        <p className="font-display text-lg font-semibold leading-snug">Não sabe por onde começar?</p>
        <p className="text-sm leading-relaxed text-muted">
          A avaliação com nossas especialistas define o protocolo certo para o seu caso — sem
          compromisso.
        </p>
        <a
          href={waLink(`Olá! Gostaria de agendar uma avaliação no ${CLINIC.name}.`)}
          target="_blank"
          rel="noopener"
          className="link-u inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-olive-dark"
        >
          <MessageCircle size={15} /> Agendar avaliação
        </a>
      </div>
    </Reveal>
  );
}
