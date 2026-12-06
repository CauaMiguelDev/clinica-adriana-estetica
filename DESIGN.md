# Sistema de design — Espaço Cuide-se Bem

Direção: **aconchegante, natural, spa.** Terroso e caloroso, nunca frio ou clínico.
Elegante mas acessível — o público tem 25 a 55 anos e precisa se sentir convidado,
não intimidado.

Fonte da verdade: os valores vivem em `src/app/globals.css` (`:root`) e são expostos ao
Tailwind em `tailwind.config.ts`. **Nunca escreva um valor de cor direto no componente** —
use sempre a classe utilitária.

---

## 1. Cor

### Neutros

| Token | Hex | Uso |
|---|---|---|
| `bg-bg` | `#FAF6F0` | Fundo da página. Areia clara, quente. |
| `bg-surface` | `#FFFFFF` | Cards e painéis elevados. |
| `bg-sand` | `#F4EDE4` | Faixas de seção alternadas, para separar sem borda. |
| `text-fg` | `#2E2A24` | Texto principal. Marrom quase-preto — nunca preto puro. |
| `text-muted` | `#6B6156` | Texto de apoio, legendas. |
| `border-line` | `#E4DACE` | Bordas. É a cor **padrão** de borda do projeto. |

### Cor de ação — oliva

| Token | Hex | Uso |
|---|---|---|
| `olive` | `#63704F` | **A cor de tudo que é clicável.** Botões primários, links, ícones ativos, foco. |
| `olive-dark` | `#4A5539` | Texto/ícone que precisa de mais peso; hover de botão. |
| `olive-light` | `#8B9878` | Só decorativo (barra de rolagem, filetes). **Nunca texto.** |

### Secundária — terracota

| Token | Hex | Uso |
|---|---|---|
| `terracotta` | `#9A5C42` | Botões secundários, destaque dentro de títulos. |
| `terracotta-dark` | `#7E4832` | A palavra em destaque nos títulos de seção. |
| `terracotta-light` | `#C08A70` | Só decorativo. |

### Acento — dourado

| Token | Hex | Uso |
|---|---|---|
| `gold` | `#C9A35E` | **Raro e cerimonial:** selos de certificação, estrelas de avaliação, um filete. |

> **Regra dura:** dourado tem contraste 2,2:1 sobre o fundo. **Nunca use `text-gold`.**
> Ele só aparece como preenchimento de ícone, borda ou fundo de selo.

### Contraste — todos verificados (WCAG AA, mínimo 4,5:1)

| Combinação | Razão | |
|---|---|---|
| `fg` sobre `bg` | 13,2:1 | ✓ |
| `muted` sobre `bg` | 5,7:1 | ✓ |
| `olive` sobre `bg` | 4,9:1 | ✓ |
| branco sobre `olive` | 5,3:1 | ✓ |
| `terracotta` sobre `bg` | 4,9:1 | ✓ |
| branco sobre `terracotta` | 5,3:1 | ✓ |
| `gold` sobre `bg` | 2,2:1 | ✗ decorativo apenas |

Oliva e terracota foram escolhidos exatamente no ponto em que funcionam nas **duas
direções** — como texto sobre o fundo claro e como fundo sob texto branco. Isso permite
usar um único token para o botão e para o link.

---

## 2. Tipografia

**Títulos — Cormorant Garamond** (serifada de alto contraste, elegante, de spa), pesos `400` e `600`.
Trocou a Fraunces, que lia pesada e "editorial". A Cormorant tem x-height baixo e acentos altos
e finos (o `^` de "você" fica na altura das ascendentes): é o desenho da fonte, não corte — a
máscara das palavras (`MASK` em `TextFx.tsx`) sobra 0,12em em cima e nada encosta.
**Leitura — Karla** (humanista, calorosa, ótima em parágrafo), pesos `400`, `500`, `700`.

5 pesos no total. Antes eram 10 — metade do peso de rede em fontes.

| Papel | Classe | Tamanho |
|---|---|---|
| H1 (Hero) | `font-display text-4xl sm:text-6xl font-semibold` | ramp único |
| H2 (seção) | `<SectionHeading>` — `text-3xl sm:text-4xl lg:text-[2.75rem]` | **igual em toda seção**, sempre pelo componente |
| H3 (card) | `font-display text-xl font-semibold` | |
| Corpo | `text-base text-muted` | |
| Apoio | `text-sm text-muted` | |

**Regras:**
- Todo H2 de seção sai de `<SectionHeading title accent lead>` (`components/ui/TextFx.tsx`). A variação vem do conteúdo, não do tamanho.
- **Sem eyebrow.** O rótulo em versalete acima de cada título saiu do site inteiro: só repetia o que o título já dizia, e catorze seções com a mesma etiqueta liam como template. O título carrega o próprio peso.
- Destaque dentro do título = `text-terracotta-dark`. **Não use texto com gradiente** — era
  a causa dos remendos `leading-normal py-2` para consertar descendentes cortadas.
- Nenhum itálico decorativo repetido seção após seção.

---

## 3. Espaçamento e forma

**Seções:** `.section-pad` → `py-16 sm:py-24 lg:py-28`. Rampa suave em três degraus.
**Largura:** `.container-page` → `max-w-7xl px-5 sm:px-8`.

**Raios — três valores, só três:**

| Classe | Valor | Uso |
|---|---|---|
| `rounded-xl` | 12px | Chips, campos de formulário, caixas de ícone |
| `rounded-card` | 20px | Cards, botões grandes |
| `rounded-panel` | 32px | Painéis grandes, imagens, blocos de destaque |

Botões e pílulas continuam `rounded-full`.

**Sombras — quentes e discretas, nunca preto puro:**

| Classe | Uso |
|---|---|
| `shadow-soft` | Repouso. Card apoiado no fundo. |
| `shadow-lift` | Elevado ou em hover. |

Não existe mais "glow". Brilho dourado ao redor de tudo era o que fazia o site parecer
uma vitrine em vez de um espaço de cuidado.

### Celular — regras que a auditoria de 320/360/390/768px e celular deitado cobrou

| Regra | Como |
|---|---|
| **Nada sai da tela** | Grade de uma coluna com conteúdo que não quebra (e-mail, fileira que rola) usa `grid-cols-[minmax(0,1fr)]`; texto sem espaço (e-mail) usa `[overflow-wrap:anywhere]`. Sem isso o cartão de endereço e o mapa de `/contato` ficavam cortados. |
| **Toque ≥ 32–44px** | Botões e abas com 40px+ de altura no celular. Link de texto solto usa `.link-u`, que tem uma camada invisível (`::after`, 8px para cima e para baixo) que aumenta a área de toque sem mexer no desenho. Pontos de carrossel: ponto de 6–8px dentro de um botão de 24×32+. |
| **Campos com 16px** | `input`, `select` e `textarea` em `text-base` no celular (`sm:text-sm`): abaixo de 16px o iPhone dá zoom na página ao tocar no campo. |
| **Rolagem lateral sempre avisada** | Toda fileira que rola de lado mostra que há mais: a próxima peça aparece pela metade e há um indicador — esmaecimento + seta nas abas de `/servicos`, pontos + "Deslize para ver mais" na equipe. |
| **Botões flutuantes não cobrem leitura** | Até o desktop, "voltar ao topo" fica empilhado acima do WhatsApp, à direita (no canto esquerdo cobria o começo das linhas e botões). O rodapé termina com espaço (`pb-36`, `lg:pb-24`) para a última linha não ficar embaixo deles. |
| **Contato tocável** | Telefone (`tel:`), e-mail (`mailto:`) e endereço (Google Maps) são links em todo lugar, inclusive no rodapé. |
| **Lista compacta no celular** | Canais de atendimento viram uma linha por canal (ícone à esquerda) abaixo de `sm`; os quatro cartões altos ocupavam uma tela inteira. Menu: áreas em uma coluna abaixo de 420px. |

---

## 4. Estados

| Estado | Regra |
|---|---|
| **Hover** (botão primário) | fundo `olive` → `olive-dark`, `shadow-soft` → `shadow-lift`. Sem escala. |
| **Hover** (card) | `-translate-y-1` + `shadow-lift` + borda `olive/30`. Nada mais. |
| **Hover** (link) | `text-muted` → `text-olive-dark`, sublinhado aparece. |
| **Foco** | Contorno oliva de 2px com 3px de afastamento. Definido **uma vez** em `globals.css` via `:focus-visible` — vale para todo link, botão, campo e elemento focável do site. |
| **Ativo** | `active:scale-[0.98]`, curto. |
| **Desabilitado** | `opacity-50 cursor-not-allowed`. |

---

## 5. Movimento

A direção é **site vivo**: movimento presente ao longo de toda a página. Mas vivo
não é agitado — tudo aqui é lento, orgânico e de amplitude baixa. A régua é a
elegância de spa: nada pisca, salta ou chama atenção para si.

Os valores vivem em **`src/lib/motion.ts`**. Importe de lá; não digite números
soltos no componente, ou o conjunto fica desigual.

### Durações e curvas

| Papel | Duração | Curva |
|---|---|---|
| Micro (hover, foco, clique) | 240ms | `[0.4, 0, 0.2, 1]` |
| Troca de estado (acordeão, filtro) | 320–450ms | `[0.22, 1, 0.36, 1]` |
| Entrada ao rolar | 900ms | `[0.22, 1, 0.36, 1]` |
| Hover de cartão e botão (CSS) | 500ms | padrão do Tailwind trocado para `cubic-bezier(0.25, 1, 0.5, 1)` |
| Volta do tilt / do ímã | ~600ms | spring (90 / 20) e (160 / 22) |
| Ambiente (perpétuo) | 24–50s por ciclo | senoidal |

A curva de entrada é uma expo-out: sai rápido e assenta devagar. É ela que faz o
movimento parecer orgânico em vez de mecânico. **Tudo foi suavizado em dez/2026**:
durações maiores, amplitudes menores, molas mais amortecidas. Regra que ficou:
se um efeito chama atenção para si, está forte demais.

### Vocabulário

| Recurso | Regra |
|---|---|
| **Entrada ao rolar** | `<Reveal>` com variantes `fade / up / down / left / right / rise`. Uma vez só, nunca ao voltar. |
| **Cascata** | `<RevealGroup>` ou `index` — 70ms entre irmãos, **teto de 8**. Além disso o último item demora demais. |
| **Deslocamento** | 16px no padrão, 10px em itens de cascata. |
| **Parallax** | **CSS ligado à rolagem** (`.sd-host` + `.sd-drift` / `.sd-page` / `.sd-leave`, bloco "Movimento ligado à rolagem" do `globals.css`): `view-timeline` e `animation-timeline` no lugar do `useScroll`, valores em variáveis (`--y0`/`--y1`, `--r0`/`--r1`). Em foto, `<RevealImage parallax>` desloca a imagem dentro da moldura (padrão `0.06`, `0` desliga — e desliga dentro de cartão sticky, onde a foto andaria com o cartão parado). No Hero, o círculo, o cartão e o selo andam em ritmos diferentes; as lótus do fundo sobem com a página (`scroll(root)`); o `PageHeader` desce e esmaece ao sair. Sem suporte ou com movimento reduzido, fica parado. |
| **Tilt 3D** | Máximo **3,5°**, perspectiva 1200px. Só com ponteiro fino — em tela de toque o card tremeria sob o dedo. |
| **Clique** | Onda a partir do ponto tocado (`ActionButton`) + `active:scale-[0.98]`. No celular não há hover; sem isso o botão parece quebrado. |
| **Fundo** | `<BrandBackground>` — camadas fixas atrás de todo o site: papel que esquenta para baixo; três manchas de luz (dourado no alto à direita, de onde vem a luz; rosado à esquerda; sálvia leve embaixo), **paradas**; um **véu de aurora** (`.ambient-veil`: faixas diagonais em tons claros de dourado, rosa e sálvia, pintadas uma vez e paradas — referência: Aurora da Aceternity e Aurora Bubbles do 21st.dev, que lá animam `background-position` ou canvas; os tons têm luminância ≥ 0,8 para tingir o papel sem escurecer: com o dourado e o rosado puros o fundo caía a 0,68); **raios de luz da manhã** descendo do canto de cima (`.ambient-rays`: um `conic-gradient` pintado uma vez, com máscara radial, que só gira ±3° e respira — referência: SideRays/LightRays do React Bits, refeitos em CSS porque lá são WebGL com laço próprio); duas **lótus ilustradas** (`<LotusBloom>`) boiando entre folhas, que **desabrocham** quando a abertura termina — as pétalas partem fechadas e abrem de fora para dentro enquanto o contorno dourado se desenha —, com uma luz que respira atrás (`.lotus-halo`) e ondas em anel de degradê na água (`.lotus-ripple`); depois **boiam** (`.lotus-sway`) e sobem com o progresso da página, sem girar (a água fica nivelada); cinco **pétalas soltas caindo**, virando no ar (giro 3D só em `transform`); quatro pontinhos de **pólen de luz** (`.mote`) subindo das flores e piscando; e grão de papel por cima. Tudo em CSS com `transform`/`opacity`, exceto a subida da rolagem (motion value do Framer, sem re-render). Nenhum `blur`. As faixas `bg-sand/60` são translúcidas para o fundo aparecer por trás. **Teto de contraste:** o fundo é medido sem o conteúdo (screenshot + luminância, filtro de mediana para ignorar as linhas finas); fora das linhas, nada pode ficar abaixo de 4,5:1 para o texto `muted`. Por isso as pétalas são **opacas** (transparentes, as sobreposições escureciam o miolo) e o tom mais escuro de pétala e folha tem luminância ≥ 0,73 — a flor aparece por **cor** (ponta rosada e dourada), não por sombra. No desktop a flor grande fica atrás da foto do Hero, com as folhas e a água aparecendo embaixo dela; no celular ela aparece ao lado dos botões. |
| **Lótus ilustrada** | `<LotusBloom>` (`src/components/ui/LotusBloom.tsx`) — só geometria: nove pétalas largas de ponta fina nascendo do mesmo pé (100, 112 no viewBox 200×150), pintadas de trás para a frente, cada uma com degradê do pé à ponta, um **brilho** de borda a borda por cima (luz vindo da direita: a pétala ganha volume; só clareia) e três nervuras; nas da frente, **gotas de orvalho**. Entre as de trás e as da frente, o **miolo**: a luz do cálice (clarão marfim) e a **coroa de estames** dourados, que aparece no V entre as pétalas da frente e abre por último. Embaixo, duas folhas em degradê com o corte da lótus, um **botão fechado** na haste (no celular só na flor de baixo: o da de cima cairia atrás dos botões do Hero), o reflexo rosado da flor e linhas d'água com reflexos de luz. Nada dentro do SVG anima para sempre — repintar um SVG desse tamanho a cada quadro pesa; o que respira é HTML em volta. **Cor e movimento vêm do CSS de quem usa** (`--lb-*`, `.lb-petal` com `--shut`/`--o`, `.lb-draw` com `pathLength` 1 para o traço correr em `stroke-dashoffset`): o fundo e a abertura usam o mesmo desenho com paletas diferentes. Espessura em unidades do viewBox (`--lb-w`). **Nunca `vector-effect: non-scaling-stroke`**: com ele o tracejado passa a ser medido em pixels de tela e a linha vira tracinhos soltos. A marca do logo (`LotusMark`) continua a de pétalas finas: em 24px pétalas largas se fundiriam num borrão. |
| **Abertura** | `<Preloader>` — num fundo oliva com uma luz que respira, a lótus (`<LotusBloom>`, marfim com ponta dourada) **desabrocha**: as pétalas abrem de fora para dentro enquanto o contorno se desenha, as folhas aparecem na água e ondas se abrem embaixo; o nome sobe letra a letra com a frase da clínica e uma linha fina dourada mostra o carregamento (sem porcentagem: número correndo lê como sistema, não como spa). **A entrada é toda CSS** (bloco "Abertura" de `globals.css`): anima desde a primeira pintura do HTML, antes do React — com o Framer os estados iniciais vinham escondidos no HTML e a tela ficava ~0,6s vazia até a hidratação. O componente só espera e troca `data-phase` (on → done → leaving → out → off). Só fecha quando `load` + `document.fonts.ready` chegam (mínimo 2,2s, máximo 3,8s); a linha anda até 85% e só fecha nessa hora. Sai como um **véu que sobe** com a borda de baixo em arco, em curva senoidal (`[0.65, 0, 0.35, 1]`, 1,3s). Só na primeira visita da sessão (script no `<head>` marca `data-intro="skip"` antes da primeira pintura); a trava de CSS some com ela aos 5s **só se o JS falhar** — com o JS vivo o componente desliga a trava, senão ela cortaria o véu numa rede lenta. Hero, `PageHeader`, `RevealImage` e o fundo esperam por ela via `useIntroReady()` (`src/lib/intro.ts`). |
| **Sublinhado do título** | `<Ink>` (`TextFx.tsx`) — a parte em terracota de todo `SectionHeading` e `PageHeader`, depois que as palavras sobem: uma **onda** que se desenha da esquerda para a direita em 1,6s — começa embaixo, sobe a uma crista, desce e termina numa pontinha virada para cima, com degradê terracota → terracota clara → dourado e pontas redondas. É um `<svg>` por linha, medido com `getClientRects()` (a posição e a largura de cada linha do destaque, refeitas no `ResizeObserver` e quando as fontes carregam) e posto atrás do texto (`z-index:-1`, o título é `relative isolate`). O traço usa `pathLength=1` + `stroke-dashoffset`, então desenha de verdade em vez de esticar. Se o destaque quebra em duas linhas, a segunda onda começa quando a primeira acaba (`--i` × 1,1s). **Efeitos:** uma faísca dourada vai na ponta enquanto a onda se desenha (`offset-path` com o mesmo caminho); pronta a onda, uma **luz passa** por ela — halo dourado desfocado (blur fixo) com um fio claro no meio — três vezes, com 4,5s de pausa, e para; passar o cursor pelo título faz a luz passar de novo. Nada em loop. Versões anteriores: caneta + marca-texto + luz + estrelinha (agitada) e traço de pincel esticado com brilho (entortava ao crescer). Atraso em `--ink-delay`; com movimento reduzido a onda aparece pronta, sem atraso. |
| **Link sublinhado** | `.link-u` — todo link de texto solto (rodapé, chamadas, painel do menu, FAQ, migalhas). Traço de 1px que entra pela esquerda no hover (0,6s, expo-out) e, na saída, **segue para a direita** e some por lá, em vez de voltar pelo mesmo caminho (troca o lado de ancoragem junto com a largura). Nada de `hover:underline` do Tailwind: aparece de um quadro para o outro, sem transição. |
| **Pilha ao rolar** | `ServicesTeaser` — cada área é um cartão `position: sticky` com `top` 1,1rem maior que o anterior; o próximo sobe e para por cima. Os de baixo encolhem (−2,5% por camada) e escurecem (até 10%) por CSS ligado à rolagem (`.stack` / `.stack-sink` / `.stack-shade`, faixa `exit-crossing` da pilha inteira) — com `useScroll` a escala repintava cartão e foto a cada quadro. Tons alternados (claro / oliva / areia) para a troca ser visível. Sticky exige `overflow-x: clip` (nunca `hidden`) nos ancestrais. |
| **Faixa de confiança** | `TrustBar.tsx` + "Faixa de confiança" no `globals.css`. Os números saem de `STATS` (os mesmos de "A clínica"), em Cormorant `text-4xl/5xl` com `lining-nums tabular-nums` — os algarismos de texto da Cormorant deixavam "12" e "000" na altura do "x", e os tabulares não deixam a contagem tremer. "+" em terracota (`suffixClassName` do `AnimatedCounter`). Divisórias em pseudo-elementos que somem nas pontas e crescem do meio ao chegar; estrelas da nota acendem uma a uma (1,3s, depois da contagem). A segurança, que não é número, fecha a faixa numa linha em areia com o `DrawIcon`. |
| **Cartões da equipe** | `Team.tsx` + "Equipe" no `globals.css`. Cada cartão tem a cor da área (`--tone`/`--tone-ink`; dourado de texto em `--gold-ink`, 6:1). Sem retrato, um **arco** (a janela da marca) com a inicial e um sol dourado — nunca pessoa de banco de imagens, e o "Foto em breve" segue dito. Texto: nome, credencial com selo, uma frase sobre o que ela faz (tirada dos procedimentos dela), três especialidades em etiquetas e "+N tratamentos" para o catálogo. Ao chegar: o arco se desenha, a inicial sobe, o sol nasce, as etiquetas entram em cascata (`backwards`, para o hover continuar valendo). No mouse: inclina (`TiltCard` 0,6), o sol sobe, a inicial cresce um nada, uma luz atravessa o arco. No celular o cartão do centro fica inteiro e os vizinhos recuam (escala 0,94, opacidade 0,7). |
| **Carrossel** | Depoimentos: pilha de cartões na mesma célula de grade, só "pose" por distância (sem montar/desmontar), arrastar com limiar de 70px, setas, teclado, troca sozinha a cada 7,5s com barra de progresso; pausa no hover, no foco, fora da tela e com movimento reduzido. Ao chegar na seção, a pilha **abre em leque** uma vez (lâminas alternando esquerda/direita, 6° por passo, pivô abaixo do cartão; metade no celular) e fecha — só para mostrar que há mais depoimentos. Equipe e áreas no celular: `scroll-snap` nativo, com pontos que seguem o cartão do centro e levam a cada especialista. |
| **Cabeçalho** | Só a barra, em três colunas, com três páginas (a faixa oliva de horário e contato saiu: repetia o rodapé e o menu). "Tratamentos" abre um painel com as cinco áreas e a foto da área em foco (intenção de hover, 160ms para fechar, Esc, clique fora). Pílula de hover e ponto da página atual com `layoutId`. Rolando para baixo o cabeçalho sai e marca `html[data-bar-away]`; `--bar-visible` vai a 0 e o que gruda embaixo dele (as abas de `/servicos`) sobe junto. |
| **Explorador de tratamentos** | `/servicos` (`Procedures.tsx`) — abas das cinco áreas (coluna fixa no desktop, chips que grudam sob o cabeçalho no celular — a borda esmaece do lado em que há mais áreas (máscara `.chip-row`), uma seta que empurra de leve rola a fileira, ela espia para o lado uma vez ao entrar na tela e a aba escolhida vai para o centro) e o painel da área: foto, resumo, quem atende, faixa de duração e os procedimentos. A pílula da aba desliza (`layoutId`); ao trocar, o topo do painel e os cartões sobem em cascata (`.panel-rise` / `.panel-in`, CSS, recomeça quando o painel sai de `display: none`). Todos os painéis ficam no HTML (`hidden`), abas no padrão WAI (setas), `#facial` etc. abre a área. Cada procedimento: duração, quem faz, "Para quem é e benefícios" (altura animada, sempre no HTML), **Agendar** e **Consultar valor**. |
| **Ímã** | Botões deslizam no máximo **3px** na direção do cursor (`MAGNET.maxPx`). Só ponteiro fino. Acima de ~6px vira piada. |
| **Traçado de ícone** | `<DrawIcon>` — `stroke-dashoffset` de 1→0 via variável CSS. `stroke-dasharray: 100` cobre o traço mais longo de um ícone 24×24 sem medir path por path. |
| **Título em máscara** | `<SectionHeading>` / `<SplitWords>` — cada palavra sobe de dentro de uma máscara, 55ms entre palavras; o parágrafo de apoio entra quando o título termina. |
| **Palavra que troca** | `<RotatingWord>` — só no H1 do Hero. A primeira palavra é a que o leitor de tela lê; as outras são `aria-hidden`. Para fora da tela. |
| **Foto em cortina** | `<RevealImage>` (`components/ui/Media.tsx`) — `clip-path` sobe de baixo enquanto a foto assenta de 118% para 100%. Recorte e escala com durações diferentes de propósito. O enquadramento de cada foto (`pos` em `IMAGES`) segura o ponto que não pode sumir quando a mesma foto aparece em pé e deitada. |
| **Cartões e caixas** | Uma linguagem só, em `globals.css` ("Cartões e caixas"), a partir do "Spotlight" e do "Animated Border" do 21st.dev e do GlareHover/SpotlightCard do React Bits. `.card-fx` (cartão): luz quente por dentro sob o cursor, **aro dourado** num anel de 1px por dentro da borda (máscara "exclude"; por dentro porque `overflow-hidden` cortaria), sobe 4px com sombra puxada para o terracota e afunda (`scale .985`) ao toque. `.panel-fx` (caixa grande: formulário, painéis, FAQ, depoimento, menu): só a luz e o aro, sem subir. `.card-group` + `spotGroup` (Media.tsx): a luz é calculada para todos os cartões da grade, então a borda dos vizinhos acende de leve — lê todas as caixas antes de escrever. `.glare` (fotos): um brilho atravessa na diagonal no hover (transform). `.glow-border` (o destaque de cada bloco: crédito em até 10x e o WhatsApp): uma luz dourada corre a borda — conic-gradient com `@property --glow-a`; como isso repinta, dá **três voltas** quando o bloco entra (`data-in`, que o `Reveal` agora marca) e só roda sem parar enquanto o mouse está em cima. Hover só com mouse (`hover: hover` e `pointer: fine`); com movimento reduzido tudo fica parado. Títulos em `font-display` usam `lining-nums` (os algarismos de texto da Cormorant encolhiam os números). |
| **Agendamento** | `<BookingForm>` (`sections/BookingForm.tsx`) — três passos: **o quê** (área em chips + procedimento opcional filtrado pela área), **quando** (`<input type="date">` nativo, domingo bloqueado com aviso; período manhã / tarde / noite tirado do horário real) e **quem** (só o nome é obrigatório). Prévia da mensagem ao vivo; "Enviar pelo WhatsApp" abre a conversa pronta. Sem back-end: nada é guardado nem enviado pelo site. Na home (`#agende`) e em `/contato` (`#agendar`). Chips são rádios reais (`peer sr-only`), então teclado e leitor de tela funcionam. |
| **Manifesto** | `Manifesto.tsx` (home, depois da faixa de confiança) — a frase da história da clínica em Cormorant grande, que **acende palavra por palavra** enquanto atravessa a tela (`.mf` / `.mf-w`: cada palavra com a sua faixa `--a` → `--b` de `cover`, sobrepostas para a luz correr em onda; só `opacity`). O fecho ("no seu tempo, do seu jeito.") em itálico terracota. Sem suporte ou com movimento reduzido, a frase aparece inteira. |
| **Faixa das áreas** | `AreaMarquee.tsx` (home, depois da pilha) — as cinco áreas em itálico grande correndo de lado, com a lótus dourada entre elas, cada uma levando à sua área em `/servicos`. Trilha com a lista duas vezes deslizando meia largura (`.mq`, só `translate`, 46s); pontas esmaecidas por máscara; para no mouse, no foco e no botão de pausa (movimento de mais de 5s precisa de um jeito de parar); parada com movimento reduzido. A segunda cópia é `aria-hidden` e fora do Tab. |
| **Fio de leitura** | `ScrollProgress` — o fio oliva no topo é `.scroll-progress` (`scale` por `scroll(root)`), sem JavaScript; sem suporte, não aparece. |
| **Rolagem** | **Nativa.** Quem rola é o navegador, na thread de composição: não trava quando a página está ocupada. Âncoras deslizam com `scroll-behavior: smooth` e respeitam o `scroll-margin-top`. Já houve Lenis (rolagem suave em JS) — ver seção 7. |

### Regras invioláveis de desempenho

A versão original deste site tinha partículas, folhas caindo, tilt e feixes de
luz — e **era o gargalo do celular**: dois `requestAnimationFrame` concorrentes
mais blurs de 28–45px. As features voltaram; a arquitetura que as derrubava, não.

1. **Nenhum rAF perpétuo.** Movimento que não acaba é `@keyframes` de CSS
   (roda na composição, fora do JavaScript). Springs do Framer (hover, tilt)
   são exceção — duram o gesto e param sozinhas. Já houve um relógio único
   (`useAmbientMotion`); o último assinante era o Lenis, e os dois saíram
   juntos (seção 7). Se um movimento perpétuo em JS voltar, volte com um
   relógio só, nunca um laço por componente.

   > **Cumprido.** Verificação, a repetir a cada fase:
   > `grep -rn "requestAnimationFrame(" src/` **não pode achar nada**.
   >
   > Houve aqui uma exceção documentada para o react-three-fiber, que roda laço
   > próprio: o `<Canvas>` ficava em `frameloop="demand"` com ponte para o
   > relógio. Ela caiu junto com o 3D. Se WebGL voltar algum dia, volte também
   > essa ponte — r3f no padrão abre um segundo rAF sem avisar.
2. **Só `transform` e `opacity`** no que é perpétuo ou roda no celular. Nunca
   anime `width`, `top`, `filter`, `box-shadow` ou `background-position` num
   laço.

   > **Exceção única e deliberada:** o `WhatsappFloat` expande o rótulo no
   > hover animando `max-width`, `gap` e `padding-right` — as três disparam
   > layout. Fica assim porque hover **não existe no celular**, que é onde a
   > regra importa: dura 300ms, uma vez, numa subárvore de dois nós. Fazer o
   > mesmo só com `transform` exigiria remontar o layout do botão — mais
   > código que o problema merece. Se aparecer uma segunda exceção, a regra
   > está sendo contornada em vez de aplicada; reveja as duas juntas.
3. **`blur` é estático.** Ele custa fill rate; fica no CSS e nunca no quadro.
   Isso inclui `backdrop-filter`: desfoque por cima de algo que se mexe (o
   fundo animado, uma foto com parallax) é refeito a cada quadro. O cabeçalho
   e os selos "Imagem ilustrativa" usam fundo quase opaco em vez de vidro.
4. **Tudo pausa** fora da tela (`IntersectionObserver`) e com a aba oculta
   (`visibilitychange`). O `<BrandBackground>` é a exceção natural: ele é fixo,
   então nunca sai da tela, e por ser animação CSS o próprio navegador o
   congela quando a aba fica oculta.

   > As pétalas soltas não são a volta das "folhas caindo" da versão original:
   > aquelas eram partículas num laço de `requestAnimationFrame` com blur.
   > Estas são cinco elementos com `@keyframes` de `transform`/`opacity`, sem
   > JS e sem blur. Pelo mesmo motivo os raios de luz e o degradê animado do
   > React Bits (SideRays, LightRays, Grainient) entraram só como referência:
   > são WebGL com laço próprio, e a seda em WebGL já tinha saído por exagero.
5. **Celular primeiro:** contagens reduzidas por `matchMedia`, conferido em
   390px antes do desktop.
6. **Orçamento de animações infinitas: ~20 na página.** Cada uma é uma camada
   que o navegador recalcula e recompõe a cada quadro em que a página muda —
   e na rolagem isso é todo quadro. Medido com o processador 4× mais lento:
   o fundo com 38 animações dobrava os quadros travados da rolagem. Por isso
   só anima o que se vê animar (raios, lótus, pétalas, pólen); manchas e véu
   são pintados parados. Conferir com
   `document.getAnimations().filter(a => a.effect.getComputedTiming().iterations === Infinity).length`.
7. **Nada de JavaScript a cada quadro de rolagem.** O que anda com a rolagem
   é CSS (`animation-timeline`: `view()`/`scroll()`), que o navegador resolve
   junto com a própria rolagem. `useScroll` reescrevendo estilo a cada quadro
   era o que ainda engasgava a página: trocado por CSS, os quadros lentos da
   rolagem da home caíram ~38% (CPU 4× mais lenta, duas medições de cada
   lado) mesmo com duas seções a mais. Verificação:
   `grep -rn "useScroll" src/ --include=*.tsx` **não pode achar nada**.

### Movimento reduzido

`prefers-reduced-motion` **não é uma versão quebrada, é uma versão calma**.
Parallax e ambiente causam desconforto vestibular real em parte das pessoas —
aqui isso é requisito funcional, não detalhe de acessibilidade.

- As transições **de CSS** são anuladas em `globals.css`.
- As animações **do Framer** são anuladas pelo `<Motion>` na raiz
  (`src/components/ui/Motion.tsx`), que aplica `MotionConfig
  reducedMotion="user"`. Um ponto só cobre `Reveal`, `RevealGroup`, `Hero`,
  `TiltCard` e `ActionButton`.

  > **Armadilha:** o Framer **não** respeita a preferência sozinho — é opt-in.
  > E como ele anima por rAF em estilo inline, o bloco de `globals.css` não o
  > alcança: aquele bloco só vale para CSS. Antes desta correção, movimento
  > reduzido ligado ainda deslizava 24px em toda entrada ao rolar.
- As manchas, os raios e o balanço das lótus do `<BrandBackground>` ficam
  parados na posição inicial e as pétalas soltas não aparecem: o bloco de
  `globals.css` encurta a animação para um quadro, e a pétala parte de
  `opacity: 0`. As lótus aparecem já abertas e não andam com a rolagem.
- A abertura espera só 300ms e some com um fade de 400ms, sem desenho nem véu.
  A flor e o nome aparecem **inteiros de uma vez**: o bloco também zera o
  *atraso* das animações dentro de `.preloader` e `.lotus` — zerar só a
  duração deixava cada pétala e cada letra surgir na sua vez, aos pedaços.
- A pilha de tratamentos continua empilhando (é só rolagem), sem encolher.
- O traçado do `<DrawIcon>` é **variável CSS**, que o `MotionConfig` não anula
  (ele cobre transform e escala). Por isso `globals.css` fixa `--draw: 0` no
  bloco de movimento reduzido — mesma classe de armadilha do Framer, um andar
  abaixo.
- A palavra do Hero não
  troca; a cortina das fotos não roda
  (`clip-path` não é transform, então a guarda é explícita em `RevealImage`).
- O conteúdo aparece **inteiro e legível** — nada fica preso em opacidade 0.

---

## 6. Ícones

**Lucide** (`lucide-react`), já instalado. Traço padrão, `size={20}` em cards e
`size={14}` no eyebrow. Um ícone só entra se **acrescenta compreensão** — categoria de
serviço, meio de contato, item de FAQ. Nunca como enfeite.

---

## 7. O que foi removido e por quê

| Removido | Motivo |
|---|---|
| Tema escuro (`ThemeProvider`, botão de lua/sol) | Um tema calibrado vale mais que dois medianos. |
| `AmbientBackground`, `ParticlesBackground`, `LeavesBackground` | Três fundos animados simultâneos — dois loops de `requestAnimationFrame` e blurs de 28–45px eram o gargalo do celular. |
| `PetalScene` + `three`, `@react-three/fiber`, `@react-three/drei` | A cena 3D nunca assentou: no celular disputava o texto do Hero, e o custo era desproporcional ao que entregava. Trocada por `<Contours>`, em SVG. **−66 pacotes** e o WebGL inteiro fora do projeto. |
| `AmbientShapes` (blobs desfocados) | `blur(60px)` sobre 10% de opacidade não vira atmosfera, vira sujeira — e em monitor mais claro sumia. Trocado por linha fina, que tem forma e aparece igual nos dois. |
| `Preloader` (a versão antiga) | `setTimeout` fixo de 1,6s que não esperava carregamento nenhum. Atraso puro. A abertura atual espera fontes e fotos de verdade e só aparece uma vez por sessão; ver Vocabulário. |
| `ChatWidget` | Respostas fixas, e disputava o canto inferior com o WhatsApp. |
| Gradiente dourado em texto | Cortava descendentes e exigia remendos de `padding` nos títulos. |
| Seletor global `* { border-color }` | Trocado por `borderColor.DEFAULT` na config do Tailwind. |
| `.eyebrow` | Rótulo acima de todo título. Repetia o título e lia como template; ver Tipografia. |
| `<Contours>` / `PageTexture` (linhas de nível girando no fundo) e `<SilkGradient>` (seda em WebGL no Hero e na chamada final) | Fundo animado em toda página mais a seda por cima lia como exagero. Trocados pelo `<DriftBackground>`, só CSS, e o Hero passou a se apoiar numa foto larga. |
| `ProcedureRail` (trilho horizontal preso por 3 telas em `/servicos`) e o painel fixo do `ValuesStory` (4 telas em `/sobre`) | Prendiam a rolagem para mostrar pouco conteúdo e deixavam grandes vazios. O catálogo virou grupos por área com âncora, e os valores, uma fileira de quatro cartões. |
| Filtro e "ver mais" do catálogo | Escondiam procedimentos. Agora o catálogo inteiro fica à vista, agrupado por área (`src/lib/areas.ts`). |
| Manifesto (`ScrollLitText`) e faixa de nomes correndo (`Marquee`) na home | A home ficou mais curta: o mapa da clínica sobe para logo abaixo do topo. |
| Assinatura gigante "Cuide-se Bem" e o CNPJ de exemplo no rodapé | O rodapé ficou compacto; um CNPJ de mentira no ar lia como site falso. Volta com o número real. |
| Molduras vazias de "foto em breve" (espaço, Instagram, antes & depois) | Liam como site inacabado. Cada seção mostra a versão compacta até as fotos reais chegarem em `data.ts`. |
| `<SmoothScroll>` (Lenis) e o relógio `useAmbientMotion` | A rolagem suave em JS amarrava cada passo da rolagem a um quadro do JavaScript: bastava a página engasgar (ou o navegador segurar os quadros de uma aba sem foco) para a rolagem travar — medido: na prévia, a página ficava parada e pulava 500px de uma vez. A rolagem nativa do navegador já é suave e não depende da página. O relógio só existia para o Lenis. |
| `backdrop-filter` (cabeçalho, selos, véu do menu, barra de abas) | Vidro fosco sobre o fundo animado: o desfoque era refeito a cada quadro. Trocado por fundo quase opaco, que dá a mesma leitura. |
| `<DriftBackground>` | Discreto demais: o fundo não tinha identidade. Trocado pelo `<BrandBackground>`, com a lótus da marca e pétalas. |
| Grade de fotos das cinco áreas na home | Mostrava só nome e uma frase. Virou a pilha de cartões, com procedimentos, especialistas e dois botões por área. |
| Chamada final (`CtaBand`) na home | Trocada pelo `BookingTeaser`: os quatro canais e o endereço, para agendar sem sair da página. A `CtaBand` segue em `/sobre`. |
| Imagens geradas por IA (`public/images/generated/`) | Trocadas por fotos reais de banco (Unsplash), mais naturais. Origem de cada uma em `docs/fotos.md`. |
