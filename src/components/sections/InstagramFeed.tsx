"use client";

import Image from "next/image";
import { Instagram } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CLINIC, INSTAGRAM_POSTS } from "@/lib/data";
import { spot } from "@/components/ui/Media";

/**
 * Instagram.
 *
 * O convite para o perfil aparece sempre. A grade de posts só entra quando
 * houver imagens reais em INSTAGRAM_POSTS (src/lib/data.ts) — mostrar fotos
 * de banco como se fossem publicações da clínica seria enganoso, e seis
 * molduras vazias só ocupavam a página.
 */
export function InstagramFeed() {
  const posts = INSTAGRAM_POSTS.filter((p) => p.image);

  return (
    <section id="instagram" className="relative pt-14 sm:pt-20">
      <div className="container-page">
        <Reveal>
          <div onPointerMove={spot} className="panel-fx flex flex-col items-start gap-6 rounded-panel border border-line bg-surface/90 p-7 shadow-soft sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-terracotta/10 text-terracotta-dark">
                <Instagram size={28} />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  O dia a dia, <span className="text-terracotta-dark">no Instagram.</span>
                </h2>
                <p className="mt-1.5 text-muted">
                  Bastidores, cuidados e novidades da clínica.
                </p>
              </div>
            </div>
            <a
              href={CLINIC.instagram}
              target="_blank"
              rel="noopener"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-olive px-6 py-3 text-sm font-semibold text-white shadow-soft transition-colors duration-500 hover:bg-olive-dark hover:shadow-lift active:scale-[0.98] md:w-auto"
            >
              <Instagram size={17} /> Seguir {CLINIC.instagramHandle}
            </a>
          </div>
        </Reveal>

        {posts.length > 0 && (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.caption} variant="rise" index={i}>
                <a
                  href={CLINIC.instagram}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Ver no Instagram: ${post.caption}`}
                  className="card-fx glare group relative block aspect-square overflow-hidden rounded-card border border-line shadow-soft"
                >
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 33vw"
                  />
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-fg/60 px-3 text-center text-sm text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <Instagram size={24} />
                    {post.caption}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
