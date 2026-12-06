# Mapa do site — Espaço Cuide-se Bem

Para que serve o site: **mostrar o trabalho da clínica e levar a pessoa a
agendar pelo WhatsApp**. Toda página responde a uma dúvida de quem está
decidindo e termina num caminho para agendar.

```mermaid
flowchart TD
  H["/ Home — tudo o que importa numa página"]
  H --> S["/servicos — tratamentos por área, preços e pagamento, dúvidas"]
  H --> A["/sobre — história, valores, equipe, resultados, dicas"]
  H --> C["/contato — canais, formulário, endereço e mapa"]
  S & A --> W(("WhatsApp"))
  C --> W
  H --> W
```

## A home, dobra por dobra

A home responde às nove perguntas de quem chega, na ordem em que elas
aparecem. Cada resposta já está ali; as páginas internas só aprofundam.

| # | Pergunta | Seção | O que tem | Movimento | Caminho para agendar |
|---|---|---|---|---|---|
| 1 | Quem faz? | **Hero** (`Hero.tsx`) | Título com palavra que troca, convite, as quatro especialistas e a nota do Google | Abertura em véu, palavras subindo, arco + círculo em parallax, selo girando | "Agendar pelo WhatsApp" + "Agende em 1 minuto" (desce até o formulário) |
| 2 | Dá pra confiar? | **Faixa de confiança** (`TrustBar.tsx`) | 12+ anos, 5.000+ atendimentos, 4 especialistas, nota 5,0 com estrelas (os números de `STATS`); segurança numa linha embaixo | Números contando, divisórias crescendo, estrelas acendendo, escudo se desenhando, luz sob o cursor | "Ver depoimentos" (leva aos depoimentos da home) |
| 2b | Como é ser atendida aí? | **Manifesto** (`Manifesto.tsx`) | A frase da história da clínica: começa por uma conversa, no seu tempo | A frase **acende palavra por palavra** enquanto atravessa a tela (CSS ligado à rolagem) | "Conheça a clínica e a equipe" (`/sobre`) |
| 3 | Quais tratamentos? | **Nossos tratamentos** (`ServicesTeaser.tsx`) | As cinco áreas, cada uma com foto, procedimentos, especialistas | **Cartões que se empilham ao rolar** (o de baixo encolhe e escurece) | "Agendar avaliação" em cada área |
| 3b | — | **Faixa das áreas** (`AreaMarquee.tsx`) | As cinco áreas em letra grande | Correm de lado sem parar (para no mouse, no foco e no botão de pausa) | Cada área leva à sua aba em `/servicos` |
| 4 | Funciona mesmo? | **Depoimentos** (`ResultsTeaser.tsx`) | Avaliações reais do Google, nota | **Carrossel em pilha** que **abre em leque** ao chegar: arrastar, setas, teclado, troca sozinha | link para `/sobre#resultados` |
| 5 | Quem vai me atender? | **Nossa equipe** (`Team.tsx`) | As quatro especialistas, credencial, uma frase sobre o que cada uma faz, três especialidades | Arco que se desenha com a inicial e um sol dourado, etiquetas em cascata, cartão que inclina no mouse; no celular, **carrossel de arrastar** com o cartão do centro em destaque | "Agendar com …" em cada cartão |
| 6 | Quanto custa? | **Preços e pagamento** (`Investment.tsx`) | Os três passos até o valor (painel oliva) ao lado de PIX, crédito em até 10x (destaque) e débito | Fio dos passos se desenha, passos entram em sequência | "Pedir uma estimativa", "Consultar o valor de um procedimento" |
| 7 | E o resto? | **Quer saber mais?** (`Explore.tsx`) | Quatro cartões: tratamentos e preços, a clínica, resultados e dicas, contato — cada um com um dado real | Cartões inclinam seguindo o cursor | — |
| 8 | Ficou alguma dúvida? | **Dúvidas frequentes** (`FAQ.tsx`) | Agendamento, segurança, consultoria on-line, pagamento, público masculino | Acordeão suave | A primeira resposta explica o formulário |
| 9 | Como agendo? | **Agende o seu horário** (`BookingTeaser` em `Booking.tsx`) | **Formulário em três passos** (o quê · quando · quem) que monta a mensagem e abre o WhatsApp; os quatro canais; endereço e horário | Cascata, prévia da mensagem ao vivo | "Enviar pelo WhatsApp" ou um dos canais |

Fixos em todas as páginas: cabeçalho (barra com três páginas + painel de
tratamentos), WhatsApp flutuante, voltar ao topo, rodapé.

## O que mudou em cada ponto

| Ponto | Antes | Agora |
|---|---|---|
| Home | Mapa de links logo abaixo do topo; equipe, pagamento e agendamento só em outras páginas | As nove perguntas respondidas na própria home; o mapa de links desceu para o fim; dúvidas frequentes antes do agendamento |
| Tratamentos | Grade de cinco fotos | Pilha de cartões ao rolar, com procedimentos, especialistas e dois botões por área |
| Equipe (celular) | Quatro cartões altos, um embaixo do outro (três telas) | Carrossel de arrastar |
| Títulos | Palavras subindo | + **sublinhado dourado** que se desenha sob a parte em destaque (`Ink`) |
| Fundo | Três manchas discretas | Manchas mais fortes e mais rápidas, duas lótus da marca que se desenham e balançam, **pétalas subindo**, grão de papel |
| Abertura | — | Anel dourado se fecha, a lótus se desenha e floresce, o nome sobe letra a letra com a frase da clínica, linha fina de carregamento (sem porcentagem); sai como um véu de borda curva. Só na primeira visita da sessão |
| Agendar | Formulário de nome e telefone só em `/contato` | Formulário em três passos na home e em `/contato`: área e procedimento, dia (domingo bloqueado) e período, nome. A mensagem sai pronta, com prévia; só o nome é obrigatório |
| Movimento | Efeitos mais rápidos e amplos | Tudo suavizado: entradas de 900ms, deslocamentos de 16px, tilt de 3,5°, ímã de 3px, fundo em voltas de 38–50s, curva padrão do Tailwind trocada por uma expo-out |
| Páginas | Seis abas: Tratamentos, Preços, Resultados, Sobre, Blog, Contato | Três: **Tratamentos e preços** (`/servicos`), **A clínica** (`/sobre`, com resultados e dicas), **Contato**. Os endereços antigos levam à seção nova |
| Cabeçalho | Barra única | Barra com três páginas e painel de tratamentos (a faixa de serviço oliva saiu) |
| Tratamentos | Cinco cartões de área + catálogo corrido (cinco telas) + lista de preços repetindo os mesmos procedimentos | Explorador por área: abas + painel com foto, quem atende, duração e os procedimentos, cada um com Agendar e Consultar valor |
| Fundo | Lótus em véu chapado | Lótus que desabrocham pétala a pétala, degradê com ponta dourada, contorno dourado, luz que respira, ondas na água |
| Sublinhado | Traço que corre; depois caneta + marca-texto + luz que passa + estrelinha que cintila (agitado) | Onda em degradê terracota → dourado que se desenha da esquerda para a direita, sobe a uma crista, desce e termina numa pontinha virada para cima; cada linha do destaque com a sua onda, uma depois da outra. Uma faísca dourada puxa o traço e, pronto, uma luz passa pela onda (três vezes e para; de novo ao passar o cursor). Links: traço que entra pela esquerda e sai pela direita, igual em todo o site (menu e FAQ incluídos). Menu com a pílula e o ponto deslizando sem repique |
| Depoimentos | Pilha | A pilha abre em leque ao chegar e fecha |
| Celular | — | Auditoria em 320/360/390/768px e deitado: endereço e mapa de `/contato` cabem na tela; campos em 16px (sem zoom no iPhone); toques de 32–44px (links, pontos, botões dos procedimentos, rodapé); "voltar ao topo" empilhado sobre o WhatsApp à direita; equipe com pontos de posição; canais em lista compacta; telefone, e-mail e endereço tocáveis no rodapé |
| Fundo e abertura (ilustração) | Lótus de pétalas finas, que de grandes liam como folhas; ondas em borda fina que liam como risco; mancha esverdeada no canto; pétalas subindo como sementes; abertura ~0,6s vazia antes de animar | Lótus ilustrada (`LotusBloom`): pétalas largas e opacas em camadas, folhas boiando e água; raios de luz da manhã no canto de cima; manchas de luz dourada, rosada e sálvia; pétalas caindo e virando no ar. A abertura anima em CSS desde a primeira pintura, com a mesma lótus em marfim e dourado desabrochando |
| Hero (atalhos) | "Conheça a equipe" e a nota levavam para outras páginas | Levam para a equipe e os depoimentos na própria home |
| Cabeçalho no celular | O nome quebrava em duas linhas | Uma linha só |
| Cartões e caixas | Cada seção com um hover diferente (uns subiam, outros só mudavam a sombra, outros nada); luz sob o cursor só em alguns | O mesmo efeito em todos: luz quente sob o cursor, borda que acende em dourado perto dele (e de leve nos cartões vizinhos), cartão que sobe e afunda ao toque, brilho atravessando as fotos; caixas grandes (formulário, FAQ, depoimentos, menu) só acendem, sem subir. Os destaques (crédito em até 10x, WhatsApp) têm uma luz dourada que corre a borda |
| Faixa de confiança | Quatro cartões com ícone cinza e título pequeno; o número sumia no meio do texto | Números grandes contando ao chegar (algarismos alinhados, "+" em terracota), nota com cinco estrelas e atalho para os depoimentos, segurança numa linha própria com o escudo |
| Equipe (cartões) | Monograma num quadro tracejado, "Foto em breve" no meio, cargo e credencial repetidos, lista de bolinhas | Cor da área em cada cartão, arco da marca com a inicial e um sol, credencial com selo, frase mais humana, especialidades em etiquetas; arco se desenha, etiquetas em cascata, inclinação e luz no hover |
| Fonte dos títulos | Fraunces (pesada, editorial) | **Cormorant Garamond**: serifada fina, de alto contraste, mais leve e elegante. Textos corridos seguem em Karla |
| Fundo e lótus (detalhes) | Lótus de contorno marcado, sem miolo; fundo só com manchas e raios | Lótus com **coroa de estames dourados** e luz no cálice, brilho que dá volume às pétalas, gotas de orvalho, **botão fechado na haste**, reflexo rosado e reflexos de luz na água. No fundo, um **véu de aurora** (faixas claras de dourado, rosa e sálvia cruzando o papel) e **pólen de luz** subindo das flores. O contraste do texto foi medido de novo e segue em 4,5:1 |

## Páginas internas

| Página | Seções | Ação principal |
|---|---|---|
| `/servicos` | Explorador por área (`#procedimentos`, `#facial`, `#corporal`, …) · Preços e pagamento (`#pagamento`, `#como-funciona`) · Dúvidas (`#faq`) | Agendar ou consultar o valor de cada procedimento |
| `/sobre` | História + números + valores (`#historia`, `#valores`) · Equipe · Resultados (`#resultados`) · Antes & depois · Instagram · Dicas (`#dicas`) | Agendar |
| `/contato` | Canais · Formulário em três passos (`#agendar`) · Endereço e mapa | Enviar pelo WhatsApp |
| `/precos`, `/resultados`, `/blog` | Endereços antigos que levam à seção nova | — |

## O que ainda depende da clínica

Nada disso é código — são dados que só a clínica tem (ver `README.md`,
"Pendências"):

- **Fotos reais** da equipe, do espaço, antes & depois e Instagram — é a maior
  lacuna para "analisar o trabalho". O site troca o espaço reservado pela foto
  sozinho quando o arquivo entra em `src/lib/data.ts`.
- Place ID do Google, CNPJ e política de privacidade, registro profissional de
  cada especialista.
