"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarRange,
  ShieldCheck,
  Video,
  CreditCard,
  Users,
  Sparkles,
  Clock,
  MapPin,
  Plus,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { FAQ as ITEMS, CLINIC, waLink } from "@/lib/data";
import { spot } from "@/components/ui/Media";

const iconMap: Record<string, typeof Sparkles> = {
  calendar: CalendarRange,
  shield: ShieldCheck,
  video: Video,
  card: CreditCard,
  users: Users,
  sparkles: Sparkles,
  clock: Clock,
  mapPin: MapPin,
};

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          title="Dúvidas"
          accent="frequentes."
          lead="Atendimento, pagamento e segurança, respondidos sem rodeio."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            const Icon = iconMap[item.icon || "sparkles"] || Sparkles;
            const panelId = `faq-panel-${i}`;

            return (
              <Reveal key={item.q} variant="up" index={i}>
                <div
                  onPointerMove={spot}
                  className={`panel-fx overflow-hidden rounded-card border bg-surface transition-[border-color,box-shadow] duration-500 ${
                    isOpen ? "border-olive/40 shadow-soft" : "border-line"
                  }`}
                >
                  <h3>
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center gap-4 p-5 text-left"
                    >
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${
                          isOpen
                            ? "bg-olive text-white"
                            : "bg-olive/10 text-olive"
                        }`}
                      >
                        <Icon size={20} />
                      </span>

                      <span className="flex-1 font-display text-base font-semibold leading-snug">
                        {item.q}
                      </span>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-olive/10 text-olive"
                        aria-hidden
                      >
                        <Plus size={16} />
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:pl-[4.75rem]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <p className="text-sm text-muted">
            Ficou com outra dúvida?{" "}
            <a
              href={waLink(
                `Olá! Tenho uma dúvida sobre os atendimentos do ${CLINIC.name}.`
              )}
              target="_blank"
              rel="noopener"
              className="link-u font-semibold text-olive-dark"
            >
              Pergunte no WhatsApp
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
