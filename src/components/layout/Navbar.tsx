"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  Menu,
  X,
  MessageCircle,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Instagram,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ActionButton } from "@/components/ui/ActionButton";
import { CLINIC, IMAGES, PROCEDURES, img, waLink } from "@/lib/data";
import { AREAS, areaHref, joinNames, plural, type Area } from "@/lib/areas";
import { DUR, EASE } from "@/lib/motion";
import { spot } from "@/components/ui/Media";

/**
 * ## Cabeçalho
 *
 * Uma barra: marca à esquerda, as três páginas no meio, "Agendar" à
 * direita, numa grade de três colunas — o meio fica no meio de verdade,
 * qualquer que seja a largura da marca ou do botão. (A faixa oliva de
 * horário e contato que ficava em cima saiu: repetia o rodapé e o menu.)
 *
 * "Tratamentos" abre um painel com as cinco áreas e a foto da área sob o
 * cursor: quem chega sem saber o nome do procedimento escolhe pela área.
 * O link continua sendo link (leva a /servicos); quem abre o painel é a seta
 * ao lado, um botão de verdade, com `aria-expanded`.
 *
 * No celular a barra fica só com marca, "Agendar" e menu; o menu abre um
 * painel com as páginas, as áreas com foto e o contato.
 */
// Três páginas além da home (antes eram seis): tratamentos e preços; a
// clínica, com equipe, resultados e dicas; e agendar e contato.
const LINKS = [
  { href: "/servicos", label: "Tratamentos e preços" },
  { href: "/sobre", label: "A clínica" },
  { href: "/contato", label: "Contato" },
];

const BOOK = waLink(`Olá! Gostaria de agendar uma avaliação no ${CLINIC.name}.`);
const TEL = `tel:+${CLINIC.whatsapp}`;
const RATING = CLINIC.rating.toFixed(1).replace(".", ",");

/** Com `trailingSlash` no build, o caminho chega como "/sobre/". */
const clean = (p: string) => p.replace(/\/$/, "") || "/";

export function Navbar() {
  const pathname = clean(usePathname());
  const [drawer, setDrawer] = useState(false);
  const [mega, setMega] = useState(false);
  /** Saiu do topo: a faixa recolhe e a barra ganha sombra. */
  const [scrolled, setScrolled] = useState(false);
  /** Descendo a página: o cabeçalho sai; subindo, volta. */
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      setScrolled(y > 24);
      // Zona morta de 6px contra o repique do toque; abaixo de 320px ele nunca
      // some, senão o topo da página ficaria sem cabeçalho logo na chegada.
      if (Math.abs(dy) > 6) setHidden(dy > 0 && y > 320);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trocou de página: fecha tudo.
  useEffect(() => {
    setDrawer(false);
    setMega(false);
  }, [pathname]);

  // Esc fecha o que estiver aberto.
  useEffect(() => {
    if (!drawer && !mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDrawer(false);
      setMega(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer, mega]);

  // Menu de toque aberto: a página para de rolar por baixo. O Safari iOS
  // ignora isto no toque — lá quem segura é o `touch-none` do véu e o
  // `overscroll-contain` do painel.
  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawer]);

  // Com algo aberto o cabeçalho não pode fugir: o painel mora nele.
  const away = hidden && !drawer && !mega;

  // O que gruda no topo (as abas de /servicos) desce para o lugar do
  // cabeçalho quando ele sai: `--bar-visible` em globals.css.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-bar-away", away);
  }, [away]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          away ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div
          className={`relative border-b transition-[background-color,border-color,box-shadow] duration-500 ${
            scrolled || mega
              ? "border-line bg-bg/95 shadow-soft"
              : "border-line/60 bg-bg/85"
          }`}
        >
          <div className="container-page relative grid h-[--bar-h] grid-cols-[1fr_auto] items-center gap-3 sm:gap-4 lg:grid-cols-[1fr_auto_1fr]">
            <Link
              href="/"
              aria-label={`${CLINIC.name} — início`}
              className="group justify-self-start rounded-xl"
            >
              <Logo />
            </Link>

            <DesktopNav pathname={pathname} mega={mega} setMega={setMega} />

            <div className="flex items-center justify-self-end gap-2">
              <ActionButton
                href={BOOK}
                target="_blank"
                rel="noopener"
                size="sm"
                className="max-[359px]:hidden"
              >
                <MessageCircle size={15} />
                <span className="lg:hidden">Agendar</span>
                <span className="hidden lg:inline">Agendar avaliação</span>
              </ActionButton>
              <button
                onClick={() => setDrawer(true)}
                aria-label="Abrir menu"
                aria-expanded={drawer}
                aria-controls="menu-celular"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-fg transition-colors duration-500 hover:border-olive/40 hover:text-olive-dark lg:hidden"
              >
                <Menu size={19} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu open={drawer} onClose={() => setDrawer(false)} pathname={pathname} />
    </>
  );
}

/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */

/**
 * As três páginas. Uma pílula clara segue o cursor de item em item (mesmo
 * `layoutId`, então ela desliza em vez de piscar) e um ponto terracota marca a
 * página atual. Trocar o peso da fonte no ativo mudaria a largura do item e
 * empurraria os vizinhos — por isso a marca é o ponto, não o negrito.
 */
function DesktopNav({
  pathname,
  mega,
  setMega,
}: {
  pathname: string;
  mega: boolean;
  setMega: (v: boolean) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const closeTimer = useRef<number>();
  const megaRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const openSoon = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  // Um respiro antes de fechar: o cursor atravessa o vão entre o item e o
  // painel sem que ele feche no caminho.
  const closeSoon = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 160);
  };

  // Aberto pelo clique (toque, teclado): fecha ao tocar fora.
  useEffect(() => {
    if (!mega) return;
    const onDown = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMega(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [mega, setMega]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <LayoutGroup id="nav">
      <nav aria-label="Principal" className="hidden lg:block">
        <ul className="flex items-center gap-0.5" onPointerLeave={() => setHovered(null)}>
          {LINKS.map((l) => {
            const active = pathname === l.href;
            const lit = hovered === l.href || (l.href === "/servicos" && mega);
            const pill = (
              <AnimatePresence>
                {lit && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full bg-olive/[0.09]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 30, opacity: { duration: 0.3 } }}
                  />
                )}
              </AnimatePresence>
            );
            const dot = active && (
              <motion.span
                layoutId="nav-dot"
                aria-hidden
                className="absolute inset-x-0 bottom-0.5 mx-auto h-1 w-1 rounded-full bg-terracotta"
                transition={{ type: "spring", stiffness: 200, damping: 30 }}
              />
            );
            const text = `transition-colors duration-300 ${
              active || lit ? "text-olive-dark" : "text-fg/70 hover:text-fg"
            }`;

            if (l.href === "/servicos") {
              return (
                <li key={l.href}>
                  {/* O wrapper não é `relative`: o painel se posiciona pela
                      barra inteira, mas continua descendente daqui — sair do
                      item para o painel não conta como sair. */}
                  <div
                    ref={megaRef}
                    onPointerEnter={(e) => {
                      setHovered(l.href);
                      openSoon(e);
                    }}
                    onPointerLeave={closeSoon}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) setMega(false);
                    }}
                  >
                    <div className="relative z-0 flex items-center rounded-full">
                      <Link
                        href={l.href}
                        aria-current={active ? "page" : undefined}
                        className={`rounded-full py-2 pl-4 pr-1 text-[0.95rem] font-medium ${text}`}
                      >
                        {l.label}
                      </Link>
                      <button
                        ref={toggleRef}
                        type="button"
                        onClick={() => setMega(!mega)}
                        aria-expanded={mega}
                        aria-controls="painel-tratamentos"
                        aria-label="Ver as áreas de tratamento"
                        className={`mr-1.5 grid h-7 w-7 place-items-center rounded-full ${text}`}
                      >
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-500 ${mega ? "rotate-180" : ""}`}
                        />
                      </button>
                      {pill}
                      {dot}
                    </div>

                    <AnimatePresence>
                      {mega && (
                        <MegaPanel
                          onPick={() => setMega(false)}
                          onEscape={() => {
                            setMega(false);
                            toggleRef.current?.focus();
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </div>
                </li>
              );
            }

            return (
              <li key={l.href} onPointerEnter={() => setHovered(l.href)}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative z-0 block rounded-full px-4 py-2 text-[0.95rem] font-medium ${text}`}
                >
                  {l.label}
                  {pill}
                  {dot}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </LayoutGroup>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Painel de Tratamentos. À esquerda as cinco áreas (quantos procedimentos e
 * quem atende); à direita a foto da área em foco, que troca com o cursor ou
 * com o Tab. Embaixo, os atalhos de quem já sabe o que quer.
 */
function MegaPanel({ onPick, onEscape }: { onPick: () => void; onEscape: () => void }) {
  const [focus, setFocus] = useState<Area>(AREAS[0]);

  return (
    <motion.div
      id="painel-tratamentos"
      role="region"
      aria-label="Áreas de tratamento"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onEscape();
        }
      }}
      initial={{ opacity: 0, y: -10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.99, transition: { duration: 0.16, ease: EASE.exit } }}
      transition={{ duration: 0.32, ease: EASE.enter }}
      onPointerMove={spot}
      className="panel-fx absolute inset-x-5 top-[calc(100%+0.6rem)] origin-top overflow-hidden rounded-panel border border-line bg-surface shadow-lift sm:inset-x-8"
    >
      <div className="grid grid-cols-[1.35fr_1fr]">
        <div className="p-6 xl:p-8">
          <ul className="grid grid-cols-2 gap-1.5">
            {AREAS.map((area) => {
              const Icon = area.icon;
              const on = focus.slug === area.slug;
              return (
                <li key={area.slug}>
                  <Link
                    href={areaHref(area.slug)}
                    onClick={onPick}
                    onPointerEnter={() => setFocus(area)}
                    onFocus={() => setFocus(area)}
                    className={`group/area flex items-start gap-3.5 rounded-card p-3.5 transition-colors duration-200 ${
                      on ? "bg-sand/80" : "hover:bg-sand/60"
                    }`}
                  >
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${
                        on ? "bg-olive text-white" : "bg-olive/10 text-olive"
                      }`}
                    >
                      <Icon size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 font-display text-base font-semibold leading-snug">
                        {area.category}
                        <ArrowRight
                          size={14}
                          className={`text-olive transition-all duration-500 ${
                            on ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
                          }`}
                        />
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                        {plural(area.procedures.length, "procedimento", "procedimentos")} · com{" "}
                        {joinNames(area.pros.map((p) => p.replace(/^Dra\.\s*/, "")))}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-sm font-semibold text-olive-dark">
            <PanelLink href="/servicos#procedimentos" onClick={onPick}>
              Ver os {PROCEDURES.length} procedimentos
            </PanelLink>
            <PanelLink href="/servicos#pagamento" onClick={onPick}>
              Preços e pagamento
            </PanelLink>
            <PanelLink href="/servicos#faq" onClick={onPick}>
              Dúvidas frequentes
            </PanelLink>
          </div>
        </div>

        {/* Foto da área em foco. Cruza uma na outra; a de baixo só sai quando a
            de cima já cobriu, então nunca aparece o fundo vazio. */}
        <Link
          href={areaHref(focus.slug)}
          onClick={onPick}
          tabIndex={-1}
          aria-hidden
          className="glare group/photo relative m-3 ml-0 min-h-[18rem] overflow-hidden rounded-card bg-sand"
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={focus.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.15 } }}
              transition={{ duration: 0.45, ease: EASE.enter }}
            >
              <Image
                src={img(IMAGES[focus.image].src)}
                alt=""
                fill
                sizes="420px"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover/photo:scale-[1.05]"
                style={{ objectPosition: IMAGES[focus.image].pos }}
              />
            </motion.div>
          </AnimatePresence>
          <span className="absolute inset-0 bg-gradient-to-t from-fg/80 via-fg/15 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 p-5 text-white">
            <span className="block font-display text-xl font-semibold">{focus.category}</span>
            <span className="mt-1 block text-sm leading-relaxed text-white/85">{focus.blurb}</span>
          </span>
          <span className="absolute right-3 top-3 rounded-full bg-fg/60 px-2.5 py-1 text-[0.68rem] text-white">
            Imagem ilustrativa
          </span>
        </Link>
      </div>
    </motion.div>
  );
}

function PanelLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} onClick={onClick} className="link-u group/pl inline-flex items-center gap-1.5">
      {children}
      <ArrowRight size={14} className="transition-transform duration-500 group-hover/pl:translate-x-0.5" />
    </Link>
  );
}

/* ------------------------------------------------------------------ */

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: { duration: DUR.state, ease: EASE.enter } },
};

/**
 * Menu do celular. Fica FORA do <header>: o `transform` da barra (que a
 * esconde ao descer) vira bloco de contenção para `position: fixed` e
 * prenderia o painel dentro dela.
 *
 * ponytail: autoFocus + aria-modal, sem armadilha de foco. Se o painel ganhar
 * formulário, aí sim prender o Tab.
 */
function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] touch-none bg-fg/55"
          />
          <motion.aside
            id="menu-celular"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%", transition: { duration: 0.28, ease: EASE.exit } }}
            transition={{ type: "spring", stiffness: 230, damping: 34 }}
            className="fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col overflow-y-auto overscroll-contain bg-bg shadow-lift sm:border-l sm:border-line"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 sm:h-[4.5rem] sm:px-8">
              <Link href="/" onClick={onClose} className="group rounded-xl">
                <Logo />
              </Link>
              <button
                autoFocus
                onClick={onClose}
                aria-label="Fechar menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition-colors hover:border-olive/40"
              >
                <X size={19} />
              </button>
            </div>

            <motion.div
              variants={list}
              initial="hidden"
              animate="show"
              className="flex flex-1 flex-col px-5 pb-8 pt-4 sm:px-8"
            >
              <nav aria-label="Páginas">
                <ul>
                  {[{ href: "/", label: "Início" }, ...LINKS].map((l) => {
                    const active = pathname === l.href;
                    return (
                      <motion.li key={l.href} variants={item}>
                        <Link
                          href={l.href}
                          onClick={onClose}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center justify-between border-b border-line/70 py-3.5"
                        >
                          <span
                            className={`flex items-center gap-3 font-display text-[1.6rem] leading-tight ${
                              active ? "font-semibold text-olive-dark" : "text-fg"
                            }`}
                          >
                            {active && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-terracotta" />}
                            {l.label}
                          </span>
                          <ArrowUpRight
                            size={18}
                            className="text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-olive"
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.p variants={item} className="mt-7 text-sm font-semibold text-muted">
                Áreas de tratamento
              </motion.p>
              {/* Duas colunas só a partir de 420px: abaixo disso "Harmonização"
                  e "Massoterapia" não cabiam inteiras e eram cortadas. */}
              <motion.ul variants={item} className="mt-3 grid gap-2.5 min-[420px]:grid-cols-2">
                {AREAS.map((area, i) => (
                  <li key={area.slug} className={i === AREAS.length - 1 ? "min-[420px]:col-span-2" : ""}>
                    <Link
                      href={areaHref(area.slug)}
                      onClick={onClose}
                      className="group flex items-center gap-3 rounded-card border border-line bg-surface p-2 pr-3 transition-colors hover:border-olive/40"
                    >
                      <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <Image
                          src={img(IMAGES[area.image].src)}
                          alt=""
                          fill
                          sizes="44px"
                          className="object-cover"
                          style={{ objectPosition: IMAGES[area.image].pos }}
                        />
                      </span>
                      <span className="min-w-0 text-sm font-semibold leading-tight">{area.category}</span>
                    </Link>
                  </li>
                ))}
              </motion.ul>

              <motion.ul variants={item} className="mt-7 space-y-2.5 text-sm text-muted">
                <li className="flex items-center gap-2.5">
                  <Clock size={15} className="text-olive" aria-hidden /> {CLINIC.hours}
                </li>
                <li>
                  <a href={TEL} className="flex items-center gap-2.5 hover:text-olive-dark">
                    <Phone size={15} className="text-olive" aria-hidden /> {CLINIC.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC.instagram}
                    target="_blank"
                    rel="noopener"
                    className="flex items-center gap-2.5 hover:text-olive-dark"
                  >
                    <Instagram size={15} className="text-olive" aria-hidden /> {CLINIC.instagramHandle}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-olive" aria-hidden /> {CLINIC.address}
                </li>
              </motion.ul>

              <motion.div variants={item} className="mt-auto pt-8">
                <ActionButton href={BOOK} target="_blank" rel="noopener" onClick={onClose} className="w-full">
                  <MessageCircle size={16} /> Agendar pelo WhatsApp
                </ActionButton>
              </motion.div>
            </motion.div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
