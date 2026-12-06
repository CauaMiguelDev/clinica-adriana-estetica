"use client";

import { MessageCircle, MapPin } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { RevealImage, spot } from "@/components/ui/Media";
import { SectionHeading } from "@/components/ui/TextFx";
import { CLINIC, waLink } from "@/lib/data";

/**
 * Fecho da home: foto de um lado, convite do outro, num painel só. O último
 * clique é o mesmo do primeiro — o WhatsApp.
 */
export function CtaBand() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div onPointerMove={spot} className="panel-fx group grid overflow-hidden rounded-panel border border-line bg-sand md:grid-cols-2">
          <RevealImage
            image="cuidado"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="glare aspect-[4/3] md:aspect-auto md:min-h-[26rem]"
          />

          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14">
            <SectionHeading
              align="left"
              title="Agende sua"
              accent="avaliação."
              lead="Conte pelo WhatsApp o que você procura. A gente responde, tira as dúvidas e marca a sua avaliação."
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row md:flex-col xl:flex-row">
              <ActionButton
                href={waLink(`Olá! Gostaria de agendar uma avaliação no ${CLINIC.name}.`)}
                target="_blank"
                rel="noopener"
                className="w-full sm:w-auto"
              >
                <MessageCircle size={16} /> Agendar pelo WhatsApp
              </ActionButton>
              <ActionButton href="/contato#contato" variant="ghost" className="w-full sm:w-auto">
                <MapPin size={16} /> Endereço e horários
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
