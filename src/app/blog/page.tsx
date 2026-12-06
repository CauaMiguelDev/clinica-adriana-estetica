import type { Metadata } from "next";
import { Redirect } from "@/components/ui/Redirect";

// Endereço antigo: o conteúdo mudou para /sobre#dicas.
export const metadata: Metadata = { title: "Dicas das especialistas", robots: { index: false } };

export default function Page() {
  return <Redirect to="/sobre#dicas" label="A clínica — dicas das especialistas" />;
}
