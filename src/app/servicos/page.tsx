import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Procedures } from "@/components/sections/Procedures";
import { Investment } from "@/components/sections/Investment";
import { FAQ } from "@/components/sections/FAQ";
import { PROCEDURES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tratamentos e Preços",
  description:
    "Os procedimentos de estética facial, corporal, harmonização, massoterapia e estética avançada do Espaço Cuide-se Bem, por área, com duração, quem atende, formas de pagamento e como o valor é definido.",
};

/**
 * Tratamentos e preços numa página só (antes eram /servicos e /precos):
 * o explorador por área — com "Agendar" e "Consultar valor" em cada
 * procedimento —, depois como pagar e como o valor é definido, e as dúvidas.
 */
// pt-[--header-h]: o cabeçalho é fixo; sem isto o topo da página encosta nele.
export default function ServicosPage() {
  return (
    <div className="pt-[--header-h]">
      <PageHeader
        crumb="Tratamentos"
        title="Tratamentos para"
        accent="rosto, corpo e mente."
        lead={`${PROCEDURES.length} procedimentos em cinco áreas, com quem atende e quanto tempo leva. O valor sai na avaliação — e você pode consultá-lo pelo WhatsApp em cada procedimento.`}
        links={[
          { id: "procedimentos", label: "Procedimentos" },
          { id: "pagamento", label: "Preços e pagamento" },
          { id: "faq", label: "Dúvidas frequentes" },
        ]}
      />
      <Procedures />
      <Investment />
      <FAQ />
    </div>
  );
}
