"use client";

import { useSyncExternalStore } from "react";

/**
 * Sinal de "a abertura terminou".
 *
 * O `<Preloader>` cobre a primeira carga do site. Enquanto ele está na tela,
 * as entradas do topo (título do Hero, cabeçalho das páginas, cortina das
 * fotos, lótus do fundo) esperam: se rodassem no mount, terminariam escondidas
 * atrás da cortina e a pessoa veria tudo já parado.
 *
 * Um booleano de módulo com assinantes, lido por `useSyncExternalStore` — não
 * precisa de Provider, e quem só lê não re-renderiza ninguém além de si.
 */
let ready = false;
const subs = new Set<() => void>();

export function setIntroReady() {
  if (ready) return;
  ready = true;
  subs.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  subs.add(notify);
  return () => {
    subs.delete(notify);
  };
}

/** `true` depois que a cortina de abertura começa a subir (ou foi pulada). */
export function useIntroReady() {
  return useSyncExternalStore(
    subscribe,
    () => ready,
    () => false
  );
}
