"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Página que mudou de lugar. O site é estático (GitHub Pages, sem redirect
 * de servidor), então o endereço antigo vira uma página que leva ao novo
 * assim que abre — e mostra o link, caso o JavaScript não rode.
 */
export function Redirect({ to, label }: { to: string; label: string }) {
  const router = useRouter();
  useEffect(() => router.replace(to), [router, to]);
  return (
    <div className="pt-[--header-h]">
      <div className="container-page py-32 text-center">
        <p className="text-muted">Esta página agora faz parte de outra.</p>
        <Link href={to} className="link-u mt-3 inline-block font-semibold text-olive-dark">
          Ir para {label}
        </Link>
      </div>
    </div>
  );
}
