import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { About } from "@/components/sections/About";
import { Team } from "@/components/sections/Team";
import { ResultsTeaser } from "@/components/sections/ResultsTeaser";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { InstagramFeed } from "@/components/sections/InstagramFeed";
import { Blog } from "@/components/sections/Blog";
import { CtaBand } from "@/components/sections/CtaBand";
import { CLINIC, googleReviewLink } from "@/lib/data";

export const metadata: Metadata = {
  title: "A Clínica, Resultados e Dicas",
  description:
    "Quem cuida de você no Espaço Cuide-se Bem: a história da clínica em Ceilândia, as quatro especialistas, os valores, depoimentos reais do Google, antes e depois e dicas das especialistas.",
};

/**
 * Tudo sobre a clínica numa página (antes eram /sobre, /resultados e /blog):
 * quem é, quem atende, o que as clientes dizem e o que as especialistas
 * ensinam.
 */
export default function SobrePage() {
  return (
    <div className="pt-[--header-h]">
      <PageHeader
        crumb="A clínica"
        title="Conheça o"
        accent="Espaço Cuide-se Bem."
        lead={`Uma casa em Ceilândia com quatro especialistas, nota ${CLINIC.rating.toFixed(1).replace(".", ",")} no Google — e um atendimento que começa por ouvir você.`}
        links={[
          { id: "historia", label: "Nossa história" },
          { id: "equipe", label: "Equipe" },
          { id: "resultados", label: "Resultados" },
          { id: "dicas", label: "Dicas" },
        ]}
      />
      <About />
      <Team />
      <ResultsTeaser
        more={{ href: googleReviewLink(), label: "Avaliar no Google", external: true }}
      />
      <BeforeAfter />
      <InstagramFeed />
      <Blog />
      <CtaBand />
    </div>
  );
}
