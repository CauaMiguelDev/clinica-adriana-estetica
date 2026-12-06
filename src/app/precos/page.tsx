import type { Metadata } from "next";
import { Redirect } from "@/components/ui/Redirect";

// Endereço antigo: o conteúdo mudou para /servicos#pagamento.
export const metadata: Metadata = { title: "Preços e pagamento", robots: { index: false } };

export default function Page() {
  return <Redirect to="/servicos#pagamento" label="Tratamentos e preços" />;
}
