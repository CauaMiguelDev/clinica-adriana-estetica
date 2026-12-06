import {
  ScanFace,
  PersonStanding,
  Gem,
  HandHeart,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  PROCEDURES,
  CATEGORY_IMAGE,
  type Category,
  type ImageKey,
  type Procedure,
} from "@/lib/data";

/**
 * As cinco áreas de atendimento — a espinha do site.
 *
 * Home, Serviços, Preços e rodapé leem daqui, então ícone, resumo, foto e
 * âncora nunca desencontram. Contagem e especialistas saem de `PROCEDURES`:
 * cadastrou um procedimento lá, ele aparece em todo lugar.
 */
export interface Area {
  category: Category;
  /** Âncora do grupo no catálogo: `/servicos#<slug>`. */
  slug: string;
  icon: LucideIcon;
  blurb: string;
  image: ImageKey;
  procedures: Procedure[];
  /** Quem atende na área, na ordem em que aparece no catálogo. */
  pros: string[];
}

const BASE: Pick<Area, "category" | "slug" | "icon" | "blurb">[] = [
  {
    category: "Facial",
    slug: "facial",
    icon: ScanFace,
    blurb: "Limpeza de pele, peelings e design de sobrancelhas.",
  },
  {
    category: "Corporal",
    slug: "corporal",
    icon: PersonStanding,
    blurb: "Modelagem, firmeza, estrias e gordura localizada.",
  },
  {
    category: "Harmonização Facial",
    slug: "harmonizacao",
    icon: Gem,
    blurb: "Botox, preenchimento labial e equilíbrio das proporções.",
  },
  {
    category: "Massoterapia",
    slug: "massoterapia",
    icon: HandHeart,
    blurb: "Drenagem, liberação muscular e massagem relaxante.",
  },
  {
    category: "Estética Avançada",
    slug: "estetica-avancada",
    icon: Zap,
    blurb: "Microagulhamento, jato de plasma e rejuvenescimento.",
  },
];

export const AREAS: Area[] = BASE.map((a) => {
  const procedures = PROCEDURES.filter((p) => p.category === a.category);
  return {
    ...a,
    image: CATEGORY_IMAGE[a.category],
    procedures,
    pros: Array.from(new Set(procedures.map((p) => p.pro))),
  };
});

export const areaHref = (slug: string) => `/servicos#${slug}`;

/** "3 procedimentos" / "1 procedimento". */
export const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

const LIST = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" });
/** ["Dra. Adrielhe", "Dra. Shay"] → "Dra. Adrielhe e Dra. Shay". */
export const joinNames = (names: string[]) => LIST.format(names);
