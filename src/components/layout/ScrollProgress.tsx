/**
 * Fio de leitura no topo. CSS ligado à rolagem (`.scroll-progress`,
 * globals.css): cresce com a página sem JavaScript nenhum.
 */
export function ScrollProgress() {
  return <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-olive-grad" />;
}
