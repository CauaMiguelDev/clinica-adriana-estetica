import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Manifesto } from "@/components/sections/Manifesto";
import { AreaMarquee } from "@/components/sections/AreaMarquee";
import { ServicesTeaser } from "@/components/sections/ServicesTeaser";
import { ResultsTeaser } from "@/components/sections/ResultsTeaser";
import { Team } from "@/components/sections/Team";
import { Investment } from "@/components/sections/Investment";
import { Explore } from "@/components/sections/Explore";
import { FAQ } from "@/components/sections/FAQ";
import { BookingTeaser } from "@/components/sections/Booking";

/**
 * A home responde, em ordem, o que quem chega quer saber — e cada resposta
 * já está aqui, sem precisar abrir outra página:
 *
 * Quem faz? (Hero) · Dá pra confiar? (TrustBar) · Quais tratamentos? (as
 * cinco áreas, em cartões que se empilham) · Funciona mesmo? (depoimentos) ·
 * Quem vai me atender? (equipe) · Quanto custa e como pago? (pagamento e
 * como o valor é definido) · E o resto? (mapa do site) · Ficou alguma
 * dúvida? (perguntas frequentes) · Como agendo? (formulário de dia e
 * período, canais e endereço).
 *
 * As páginas internas aprofundam cada parte; ver docs/mapa-do-site.md.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Manifesto />
      <ServicesTeaser />
      <AreaMarquee />
      <ResultsTeaser />
      <Team />
      <Investment />
      <Explore />
      <FAQ />
      <BookingTeaser />
    </>
  );
}
