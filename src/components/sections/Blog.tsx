"use client";

import { Clock, Check, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/TextFx";
import { RevealImage, spotGroup } from "@/components/ui/Media";
import { BLOG, CLINIC, waLink, type BlogPost } from "@/lib/data";

/**
 * Dicas das especialistas — em /sobre (antes era a página /blog).
 *
 * Os artigos lado a lado, todos do mesmo tamanho: quatro no desktop, dois no
 * tablet. Cada um tem âncora (`#artigo-1`…) e termina num "saber mais" que
 * abre o WhatsApp sobre o procedimento do artigo.
 */
const postId = (i: number) => `artigo-${i + 1}`;

export function Blog() {
  return (
    <section id="dicas" className="section-pad relative scroll-mt-[calc(var(--bar-h)+1rem)]">
      <div className="container-page">
        <SectionHeading
          align="left"
          title="Dicas das"
          accent="especialistas."
          lead="O que elas explicam sobre cada tratamento — e como manter o resultado em casa, entre as sessões."
        />
        <div onPointerMove={spotGroup} className="card-group mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {BLOG.map((post, i) => (
            <Reveal key={post.title} variant="rise" index={i} className="h-full">
              <Post post={post} id={postId(i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Post({ post, id }: { post: BlogPost; id: string }) {
  return (
    <article
      id={id}
      className="card-fx group flex h-full scroll-mt-[calc(var(--bar-h)+1rem)] flex-col overflow-hidden rounded-card border border-line bg-surface shadow-soft hover:border-olive/30"
    >
      <RevealImage
        image={post.image}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        className="glare aspect-[16/10]"
        imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
      >
        <span className="absolute bottom-3 left-3 rounded-full bg-fg/60 px-2.5 py-1 text-[0.68rem] text-white">
          Imagem ilustrativa
        </span>
      </RevealImage>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="rounded-full bg-olive/10 px-3 py-1 text-xs font-semibold text-olive-dark">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">
            <Clock size={13} /> {post.readTime} de leitura
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold leading-snug">{post.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>

        <ul className="mt-5 space-y-2 border-t border-line pt-5">
          {post.tips.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5 text-sm">
              <Check size={15} className="mt-0.5 shrink-0 text-olive" />
              {tip}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <a
            href={waLink(
              `Olá! Li sobre "${post.relatedPro}" no site do ${CLINIC.name} e gostaria de saber mais.`
            )}
            target="_blank"
            rel="noopener"
            className="link-u inline-flex items-center gap-2 text-sm font-semibold text-olive-dark"
          >
            Saber mais sobre {post.relatedPro}
            <ArrowRight
              size={15}
              className="transition-transform duration-500 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
