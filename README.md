# Espaço Cuide-se Bem

Site da clínica de estética Espaço Cuide-se Bem, em Ceilândia,
Brasília. O objetivo é levar o visitante de *conhecer os serviços* a *agendar
pelo WhatsApp* no menor caminho possível.

### [Ver o site no ar →](https://cauamigueldev.github.io/clinica-adriana-estetica/)

`cauamigueldev.github.io/clinica-adriana-estetica`

**Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide**

## Características

- **Home completa + páginas de aprofundamento** — a home responde tudo o que importa (tratamentos, depoimentos, equipe, pagamento, agendamento); as rotas aprofundam cada parte. O shell (navbar, rodapé, WhatsApp flutuante) persiste entre navegações.
- **Agendamento sem backend** — o formulário (o quê · dia e período · nome) monta a mensagem e abre a conversa no WhatsApp; nada é armazenado nem enviado por este site.
- **Movimento com propósito** — abertura com a lótus da marca, títulos que sobem palavra a palavra com sublinhado dourado, fotos em cortina com parallax, cartões que se empilham ao rolar, carrossel de depoimentos, sobre um fundo vivo: luz da manhã entrando pelo canto, lótus ilustradas que desabrocham na água e pétalas caindo, só em CSS.
- **Tudo à vista** — o menu mostra as três páginas (Tratamentos e preços, A clínica, Contato), toda página interna abre com um índice do que tem nela, e o mapa completo está em [`docs/mapa-do-site.md`](./docs/mapa-do-site.md).
- **SEO e prévia de link prontos** — metadados, JSON-LD de negócio local e imagem de Open Graph (`opengraph-image.png`) montada com a marca.
- **Publicação estática** — exportado com `output: export` e servido de graça no GitHub Pages.
- **Fotos ilustrativas só onde não enganam** — os tratamentos usam fotos de banco do Unsplash (avisadas no rodapé); equipe, espaço, antes & depois e Instagram continuam esperando as fotos reais.

O sistema de design — paleta, tipografia, escala, estados e regras de movimento —
está documentado em [`DESIGN.md`](./DESIGN.md). Leia antes de mexer no visual.

## Publicação (GitHub Pages)

O site é estático e mora na branch `gh-pages` do repositório, servida pelo
GitHub Pages.

- **URL:** [https://cauamigueldev.github.io/clinica-adriana-estetica/](https://cauamigueldev.github.io/clinica-adriana-estetica/)
- Como o site vive sob `/<repo>/`, o build de produção liga `basePath`,
  `images.unoptimized` e `trailingSlash` — só no `next build` (via *phase* em
  [`next.config.mjs`](./next.config.mjs)), então `npm run dev` local segue sem
  prefixo.

**Republicar** (depois de mudar conteúdo ou visual):

```bash
npm run deploy
```

> `npm run deploy` faz o build e um push forçado da pasta `out/` para `gh-pages`
> — essa branch é só artefato de build, não edite nela à mão.

Para um domínio próprio depois, aponte o CNAME, ajuste `basePath` (ou remova, se
o domínio servir na raiz) e a origem em `metadataBase`
([`src/app/layout.tsx`](./src/app/layout.tsx)). Quer publicação automática a cada
push? Dá para trocar por um workflow do GitHub Actions.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm start        # servir a build
```

> Não rode `npm run build` com o `npm run dev` ligado: os dois escrevem em
> `.next` e o build derruba os artefatos do dev (a página passa a carregar sem
> CSS nem JS). Se acontecer, pare tudo, apague `.next` e suba o dev de novo.

## Rotas

| Rota | O que tem |
|---|---|
| `/` | Hero · Faixa de confiança · Manifesto (a frase acende ao rolar) · Nossos tratamentos (pilha de cartões ao rolar) · Faixa das áreas (correndo de lado) · Depoimentos (carrossel que abre em leque) · Equipe · Preços e pagamento · Quer saber mais? (as três páginas) · Dúvidas frequentes · Agende o seu horário (formulário em três passos + canais) |
| `/servicos` | **Tratamentos e preços**: explorador por área (`#facial`, `#corporal`…) com Agendar e Consultar valor em cada procedimento · Preços e pagamento (`#pagamento`) · Dúvidas (`#faq`) |
| `/sobre` | **A clínica**: Nossa história + números + valores · Equipe · Resultados (depoimentos, `#resultados`) · Antes & depois · Instagram · Dicas das especialistas (`#dicas`) · Chamada final |
| `/contato` | Canais de atendimento · Formulário em três passos que abre o WhatsApp · Endereço e mapa |
| `/precos`, `/resultados`, `/blog` | Endereços antigos: levam a `/servicos#pagamento`, `/sobre#resultados` e `/sobre#dicas` (`components/ui/Redirect.tsx`, sem índice) |

Toda página interna abre com o `PageHeader` (`src/components/ui/PageHeader.tsx`):
onde você está, o título e atalhos para as partes da página.

O shell (navbar, rodapé, fundo, WhatsApp flutuante, voltar ao topo) vive em
`src/app/layout.tsx` e **persiste entre as rotas** — por isso a navbar não
pisca e o fundo não reinicia ao navegar. A transição de entrada de cada página está em
`src/app/template.tsx`, que é a única parte que remonta a cada navegação.

A home responde uma pergunta por dobra — quem faz, dá pra confiar, quais
tratamentos, funciona, quem atende, quanto custa, como agendar — sem precisar
abrir outra página. Tudo que aprofunda mora nas rotas. Dobra por dobra em
[`docs/mapa-do-site.md`](./docs/mapa-do-site.md).

## Onde mexer

| O quê | Onde |
|---|---|
| Todo o conteúdo (clínica, equipe, procedimentos, FAQ, blog, pagamento) | `src/lib/data.ts` |
| Cores, fontes, raios, sombras | `src/app/globals.css` (tokens) e `tailwind.config.ts` |
| Animações de texto (títulos, palavra que troca) | `src/components/ui/TextFx.tsx` |
| Fotos dos tratamentos (mapa, textos alternativos e enquadramento) | `IMAGES` e `CATEGORY_IMAGE` em `src/lib/data.ts` |
| Itens e agrupamento do menu | `PRIMARY` / `SECONDARY` em `src/components/layout/Navbar.tsx` |
| As cinco áreas (ícone, resumo, âncora) | `src/lib/areas.ts` — home, serviços, preços e rodapé leem daqui |
| Fundo animado | `src/components/ui/BrandBackground.tsx` + bloco “Fundo da marca” em `src/app/globals.css` |
| Abertura do site | `src/components/ui/Preloader.tsx` + bloco “Abertura” em `src/app/globals.css` + `src/lib/intro.ts` (quem espera por ela) |
| Lótus ilustrada (fundo e abertura) | `src/components/ui/LotusBloom.tsx` (desenho) — cores e movimento no CSS de quem usa |
| Mapa do site (o que tem em cada página e por quê) | `docs/mapa-do-site.md` |
| Composição das rotas | `src/app/<rota>/page.tsx` |
| Durações e curvas de animação | `src/lib/motion.ts` |
| Número do WhatsApp | `CLINIC.whatsapp` em `src/lib/data.ts` |

## Graphify (obrigatório)

O projeto tem um grafo de conhecimento do código em `graphify-out/`
(`graph.json`, `graph.html` para ver no navegador, `GRAPH_REPORT.md`). As
regras estão em [`CLAUDE.md`](./CLAUDE.md):

```bash
graphify query "onde fica o fundo animado?"   # antes de procurar no código
graphify update .                              # depois de mudar código (só AST, sem custo de API)
```

Os ganchos do Claude Code em `.claude/settings.json` lembram de consultar o
grafo antes de buscas e leituras. Para reconstruir o grafo a cada commit,
rode uma vez `graphify hook install` (instala ganchos de git). Instalação do
CLI: `uv tool install graphifyy`.

## Fotos

As fotos dos **tratamentos** (Hero, cards de serviço, catálogo e blog) são
ilustrativas, fotos de banco do Unsplash (licença livre para uso comercial) —
origem de cada uma em [`docs/fotos.md`](./docs/fotos.md), arquivos em
`public/images/photos/`, aviso no rodapé. Elas **nunca** entram
onde a pessoa leria "esta é a clínica": equipe, espaço, antes & depois e
Instagram seguem com espaço reservado. Para esses, coloque o arquivo em
`public/images/` e preencha o campo correspondente em `src/lib/data.ts`, que o
espaço reservado dá lugar à foto sozinho.

| Onde aparece | Campo |
|---|---|
| Retratos da equipe | `TEAM[].image` |
| Fotos do espaço | `CLINIC_PHOTOS[].src` |
| Antes & depois (liga o comparador) | `RESULTS[].before` e `.after` |
| Publicações do Instagram | `INSTAGRAM_POSTS[].image` |

## Pendências

Nada aqui exige backend — são dados que só a clínica tem.

| O quê | Onde | Por quê |
|---|---|---|
| Place ID do Google | `CLINIC.googlePlaceId` | Sem ele, "Avaliar no Google" abre uma busca em vez do formulário de avaliação |
| CNPJ real e Política de Privacidade | `src/components/layout/Footer.tsx` | Está com CNPJ zerado e link que não leva a lugar nenhum; o formulário pede só o nome e não guarda nada, mas a política ainda é exigida pela LGPD |
| Registro profissional de cada especialista | `TEAM[].credential` | Hoje diz "certificada"; um número de registro é verificável |
| As fotos reais | ver a tabela acima | Equipe, espaço e antes & depois ainda são espaço reservado; é a maior lacuna visual restante |

O agendamento **não precisa de backend**: o formulário monta a mensagem e abre a
conversa no WhatsApp para a pessoa revisar antes de enviar. Nada é armazenado
nem enviado por este site.
