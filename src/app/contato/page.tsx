import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Booking } from "@/components/sections/Booking";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Agendar e Contato",
  description:
    "WhatsApp, telefone, Instagram e e-mail do Espaço Cuide-se Bem. Monte seu agendamento, veja o endereço em Ceilândia, os horários e como chegar.",
};

export default function ContatoPage() {
  return (
    <div className="pt-[--header-h]">
      <PageHeader
        crumb="Contato"
        title="Agende o seu"
        accent="horário."
        lead="Fale direto pelo WhatsApp ou escolha o dia e o período no formulário — a mensagem abre pronta para você enviar."
        links={[
          { id: "canais", label: "Canais de atendimento" },
          { id: "agendar", label: "Escolher horário" },
          { id: "contato", label: "Endereço e mapa" },
        ]}
      />
      <Booking />
      <Contact />
    </div>
  );
}
