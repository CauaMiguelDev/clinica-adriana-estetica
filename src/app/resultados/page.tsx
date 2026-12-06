import type { Metadata } from "next";
import { Redirect } from "@/components/ui/Redirect";

// Endereço antigo: o conteúdo mudou para /sobre#resultados.
export const metadata: Metadata = { title: "Resultados", robots: { index: false } };

export default function Page() {
  return <Redirect to="/sobre#resultados" label="A clínica — resultados" />;
}
