"use client";

import { useEffect, useId, useState } from "react";
import { Send, Sun, Sunset, Moon, Clock } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { CLINIC, PROCEDURES, waLink } from "@/lib/data";
import { AREAS } from "@/lib/areas";
import { spot } from "@/components/ui/Media";

/**
 * Agendamento em três passos: **o quê**, **quando** e **quem**.
 *
 * Não há agenda on-line (o site é estático e a clínica confirma pelo
 * WhatsApp), então o formulário faz o que dá para fazer sem back-end:
 * junta numa mensagem só tudo o que a equipe pergunta antes de marcar —
 * procedimento, dia, período e nome — e abre a conversa pronta. A clínica
 * responde já confirmando, em vez de começar um vai e volta.
 *
 * - O dia é o `<input type="date">` nativo: no celular abre o calendário do
 *   próprio aparelho. Domingo (clínica fechada) é avisado e trava o envio.
 * - Os períodos saem do horário real (`CLINIC.hours`, 9h às 20h).
 * - Só o nome é obrigatório. Telefone não é pedido: a mensagem já sai do
 *   WhatsApp da pessoa.
 * - A prévia mostra a mensagem exata antes de enviar. Nada é guardado.
 */
const PERIODS = [
  { id: "", label: "Qualquer", hint: "horário", icon: Clock },
  { id: "manhã", label: "Manhã", hint: "9h às 12h", icon: Sun },
  { id: "tarde", label: "Tarde", hint: "12h às 18h", icon: Sunset },
  { id: "noite", label: "Noite", hint: "18h às 20h", icon: Moon },
] as const;

const DAY = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" });

/** yyyy-mm-dd no fuso local (o `toISOString` usaria UTC e erraria à noite). */
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const FIELD =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg sm:text-sm placeholder:text-muted/70 transition-colors focus:border-olive";

export function BookingForm() {
  const uid = useId();
  const [area, setArea] = useState("");
  const [procedure, setProcedure] = useState("");
  const [date, setDate] = useState("");
  const [period, setPeriod] = useState("");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  // "Hoje" só no navegador: no build estático seria a data do build.
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(iso(new Date())), []);

  const chosen = AREAS.find((a) => a.slug === area);
  const options = chosen ? chosen.procedures : PROCEDURES;
  const day = date ? new Date(`${date}T12:00:00`) : null;
  const sunday = day?.getDay() === 0;

  const what = procedure
    ? `o procedimento "${procedure}"`
    : chosen
      ? `uma avaliação de ${chosen.category}`
      : "uma avaliação";
  const when = [day ? DAY.format(day) : "", period ? `no período da ${period}` : ""]
    .filter(Boolean)
    .join(", ");
  const message =
    `Olá! ${name.trim() ? `Sou ${name.trim()}. ` : ""}Gostaria de agendar ${what} no ${CLINIC.name}.` +
    `\nPreferência: ${when || "qualquer dia e horário"}.` +
    (note.trim() ? `\n${note.trim()}` : "");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sunday) {
      document.getElementById(`${uid}-date`)?.focus();
      return;
    }
    window.open(waLink(message), "_blank", "noopener");
  }

  function pickArea(slug: string) {
    setArea(slug);
    setProcedure("");
  }

  return (
    <form
      onSubmit={submit}
      onPointerMove={spot}
      className="panel-fx rounded-panel border border-line bg-surface p-6 shadow-soft sm:p-8"
    >
      <Step n={1} title="O que você quer fazer?">
        <fieldset>
          <legend className="sr-only">Área do tratamento</legend>
          <div className="flex flex-wrap gap-2">
            <Chip name={`${uid}-area`} checked={area === ""} onChange={() => pickArea("")}>
              Ainda não sei
            </Chip>
            {AREAS.map((a) => (
              <Chip
                key={a.slug}
                name={`${uid}-area`}
                checked={area === a.slug}
                onChange={() => pickArea(a.slug)}
              >
                <a.icon size={15} aria-hidden /> {a.category}
              </Chip>
            ))}
          </div>
        </fieldset>

        <label className="mt-4 block text-sm font-medium" htmlFor={`${uid}-proc`}>
          Procedimento <span className="font-normal text-muted">(opcional)</span>
        </label>
        <select
          id={`${uid}-proc`}
          value={procedure}
          onChange={(e) => setProcedure(e.target.value)}
          className={`${FIELD} mt-1.5`}
        >
          <option value="">
            {chosen ? `Quero uma avaliação de ${chosen.category}` : "Quero uma avaliação"}
          </option>
          {options.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </Step>

      <Step n={2} title="Quando fica melhor para você?">
        <label className="block text-sm font-medium" htmlFor={`${uid}-date`}>
          Dia <span className="font-normal text-muted">(opcional)</span>
        </label>
        <input
          id={`${uid}-date`}
          type="date"
          min={today}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-invalid={sunday || undefined}
          aria-describedby={`${uid}-date-hint`}
          className={`${FIELD} mt-1.5 ${sunday ? "border-terracotta" : ""}`}
        />
        <p
          id={`${uid}-date-hint`}
          aria-live="polite"
          className={`mt-1.5 text-xs ${sunday ? "font-medium text-terracotta-dark" : "text-muted"}`}
        >
          {sunday ? "Aos domingos a clínica fecha — escolha outro dia." : `Atendimento ${CLINIC.hours}.`}
        </p>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium">
            Período <span className="font-normal text-muted">(opcional)</span>
          </legend>
          <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PERIODS.map((p) => (
              <Chip
                key={p.label}
                name={`${uid}-period`}
                checked={period === p.id}
                onChange={() => setPeriod(p.id)}
                box
              >
                <p.icon size={16} aria-hidden />
                <span className="leading-tight">
                  <span className="block font-medium">{p.label}</span>
                  <span className="block text-xs opacity-75">{p.hint}</span>
                </span>
              </Chip>
            ))}
          </div>
        </fieldset>
      </Step>

      <Step n={3} title="Como podemos te chamar?">
        <label className="sr-only" htmlFor={`${uid}-name`}>
          Seu nome
        </label>
        <input
          id={`${uid}-name`}
          required
          autoComplete="given-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome"
          className={FIELD}
        />
        <label className="mt-3 block text-sm font-medium" htmlFor={`${uid}-note`}>
          Alguma dúvida ou observação? <span className="font-normal text-muted">(opcional)</span>
        </label>
        <textarea
          id={`${uid}-note`}
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={`${FIELD} mt-1.5 resize-y`}
        />
      </Step>

      <div className="mt-6 rounded-xl border border-dashed border-olive/30 bg-bg/60 p-4">
        <p className="text-xs font-semibold text-olive-dark">Sua mensagem</p>
        <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-muted">{message}</p>
      </div>

      <ActionButton type="submit" className="mt-5 w-full">
        <Send size={16} /> Enviar pelo WhatsApp
      </ActionButton>
      <p className="mt-3 text-center text-xs leading-relaxed text-muted">
        A equipe responde confirmando o horário disponível. Nada é enviado ou
        guardado por este site.
      </p>
    </form>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line pt-6 first:border-t-0 first:pt-0 [&:not(:first-child)]:mt-6">
      <h3 className="mb-4 flex items-center gap-3 font-display text-lg font-semibold">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-olive font-sans text-xs font-semibold text-white">
          {n}
        </span>
        {title}
      </h3>
      {children}
    </div>
  );
}

/** Rádio com cara de botão: o `<input>` real fica (teclado, leitor de tela). */
function Chip({
  name,
  checked,
  onChange,
  box = false,
  children,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  /** Cartão de duas linhas em vez de pílula. */
  box?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="cursor-pointer">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`flex h-full items-center gap-2 border text-sm transition-colors duration-500 hover:border-olive/40 peer-checked:border-olive peer-checked:bg-olive peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-olive/40 peer-focus-visible:ring-offset-2 ${
          box ? "rounded-xl px-3 py-2.5" : "rounded-full px-4 py-2"
        } ${checked ? "" : "border-line bg-surface text-fg"}`}
      >
        {children}
      </span>
    </label>
  );
}
