import { Instagram, Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Link from "next/link";
import { LotusMark } from "@/components/ui/Logo";
import { CLINIC, mapsSearch, waLink } from "@/lib/data";
import { AREAS, areaHref } from "@/lib/areas";

// O rodapé é o mapa completo do site: as cinco áreas levam direto ao grupo
// delas no catálogo, e as páginas trazem também as âncoras mais procuradas.
const PAGES = [
  { href: "/", label: "Início" },
  { href: "/servicos", label: "Tratamentos" },
  { href: "/servicos#pagamento", label: "Preços e pagamento" },
  { href: "/servicos#faq", label: "Dúvidas frequentes" },
  { href: "/sobre", label: "A clínica" },
  { href: "/sobre#equipe", label: "Equipe" },
  { href: "/sobre#resultados", label: "Resultados" },
  { href: "/sobre#dicas", label: "Dicas das especialistas" },
  { href: "/contato", label: "Agendar e contato" },
];

// No celular, tocar no telefone liga, no endereço abre o mapa.
const CONTACT = [
  { icon: MapPin, value: CLINIC.address, href: mapsSearch },
  { icon: Phone, value: CLINIC.phoneDisplay, href: `tel:+${CLINIC.whatsapp}` },
  { icon: Mail, value: CLINIC.email, href: `mailto:${CLINIC.email}` },
  { icon: Clock, value: CLINIC.hours, href: undefined },
];

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-sand">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-olive text-white">
              <LotusMark className="h-6 w-6" />
            </span>
            <span className="font-display text-xl font-semibold">
              {CLINIC.name}
            </span>
          </div>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Estética e bem-estar em Ceilândia, Brasília. Cuidado, técnica e
            acolhimento em cada atendimento.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={waLink(
                `Olá! Gostaria de agendar um horário no ${CLINIC.name}.`
              )}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-olive px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-olive-dark"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a
              href={CLINIC.instagram}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm transition-colors hover:border-olive hover:text-olive-dark"
            >
              <Instagram size={16} /> {CLINIC.instagramHandle}
            </a>
          </div>
        </div>

        <nav aria-label="Tratamentos">
          <h2 className="font-display text-lg font-semibold">Tratamentos</h2>
          <ul className="mt-4 space-y-3.5 text-sm text-muted sm:space-y-2.5">
            {AREAS.map((a) => (
              <li key={a.slug}>
                <Link href={areaHref(a.slug)} className="link-u hover:text-olive-dark">
                  {a.category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Páginas">
          <h2 className="font-display text-lg font-semibold">Páginas</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5 text-sm text-muted sm:grid-cols-1 sm:gap-y-2.5">
            {PAGES.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-u hover:text-olive-dark">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-semibold">Contato</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {CONTACT.map((c, i) => (
              <li key={i} className="flex gap-2.5">
                <c.icon size={16} className="mt-0.5 shrink-0 text-olive" />
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener"
                    className="link-u min-w-0 [overflow-wrap:anywhere] hover:text-olive-dark"
                  >
                    {c.value}
                  </a>
                ) : (
                  <span className="min-w-0">{c.value}</span>
                )}
              </li>
            ))}
          </ul>

          <Link
            href="/contato#contato"
            className="link-u mt-4 inline-block text-sm font-semibold text-olive-dark"
          >
            Ver no mapa
          </Link>
        </div>
      </div>

      {/* Espaço no fim para os botões flutuantes (WhatsApp e voltar ao topo)
          não cobrirem as últimas linhas: até o desktop eles ficam empilhados
          à direita (pb-36); no desktop, um em cada canto (pb-24). */}
      <div className="border-t border-line pb-36 pt-6 lg:pb-24">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CLINIC.name}. Todos os direitos
            reservados.
          </p>
          {/* TODO: quando a clínica enviar, mostrar aqui o CNPJ real e o link
              da Política de Privacidade. Um CNPJ de mentira no ar lia como
              site falso, então a linha saiu até lá. */}
          <p>Ceilândia, Brasília · DF</p>
        </div>
        <p className="container-page mt-3 text-center text-xs text-muted sm:text-left">
          As fotos de tratamentos são ilustrativas, de banco de imagens: não
          retratam a equipe, o espaço nem resultados de clientes.
        </p>
      </div>
    </footer>
  );
}
