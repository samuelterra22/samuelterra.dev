Marca pessoal de Samuel Terra Vieira, engenheiro de software e mestre em Ciência da Computação. Vale para o site samuelterra.dev e sua seção Artigos, para posts e carrosséis no LinkedIn, para o Instagram, para documentos (currículo, material de aula, pesquisa) e para slides. É a marca da pessoa; a Volpa é a marca da empresa e tem sistema próprio, separado.

Versão 3, de 2026-12-18: a identidade passou a ser escura e técnica (linha "Engenharia escura"), com verde-água para ação e laranja para projetos. Substitui a versão de outubro (papel claro, serifa e verde-terra). Fonte da verdade: o artefato "Samuel Terra Vieira" no Claude; os valores estão em `src/styles/tokens.css`.

## Princípios

- Técnico e direto: a página se lê como a documentação de um bom projeto. Código, diagrama e número aparecem logo, sem rodeio.
- Fundo escuro por padrão. Duas cores com papéis fixos: `signal` (verde-água) para ação e leitura, `warm` (laranja) para projetos e destaques. O resto é cinza.
- Bordas, não sombras. Profundidade vem de `hairline` e de `paper-raised`, nunca de sombra ou gradiente.
- Celular primeiro. Cada tela é desenhada em 390px antes do desktop; tudo que se toca tem 44px ou mais.
- Nada parece feito por máquina: sem ilustração genérica, sem foto de banco, sem frase mecânica.

## Conteúdo

- Escreva em português do Brasil, com "eu" quando é experiência de Samuel e "você" quando é instrução. Nunca "nós" para falar dele.
- Títulos em caixa de frase ("Como ficou a arquitetura"), nunca em Title Case. Caixa alta só no estilo `label`.
- Números sempre com unidade: "8 segundos", "6 min", "44px". Datas no formato AAAA-MM-DD em metadados e por extenso no corpo.
- Sem travessão longo na prosa, sem emoji, sem exclamação, sem paralelismo de três itens por reflexo. Parágrafos de até três frases. Exemplo concreto antes da abstração.
- Todo artigo abre com a frase-resumo no estilo `lead`, logo abaixo do título.
- Todo artigo traz pelo menos um caso real (algo que Samuel implementou ou viu em produção), um trecho de código ou um diagrama, e termina com uma pergunta para quem lê.
- O nome completo "Samuel Terra Vieira" aparece no topo da Home, na página Sobre, na autoria do artigo e em documentos. No cabeçalho do site a assinatura é o domínio `samuelterra.dev` em mono.
- Revise cada texto antes de publicar para tirar vício de IA: frase genérica, redundância, tom robótico. É regra, não sugestão.
- O que não entra: vida pessoal, nome de cliente sem autorização, valor de contrato, dado de sistema de terceiro, regionalismo.

## Cor

- `paper` é o fundo de tudo; `ink` para títulos, `ink-body` para o corpo do artigo, `ink-muted` para metadado, data e legenda.
- `paper-raised` com borda `hairline` de 1px para card de artigo e caixas; `paper-sunken` para o campo de busca e o sumário.
- `signal` é a cor de ação: botão principal (texto em `on-signal`), chip de filtro ativo, nível preenchido, barra de progresso de leitura, anel de foco e o ".dev" da assinatura. `signal-text` para links no corpo. `signal-tint` para fundo de bloco de código e de chip ativo.
- `warm` é a segunda cor: rótulo de projeto e de palestra, quadro "Regra prática", botão "Seguir no LinkedIn". Fundo `warm-tint` com borda `warm-line` e texto em `warm-text`. Nunca coloque um botão `signal` e um botão `warm` lado a lado como se fossem equivalentes: um é o principal da tela.
- `danger` (vermelho) aparece só em diagramas, para o caminho que falha antes da correção. O site não tem estado de erro.
- Anel de foco: 2px sólidos em `signal`, deslocado 2px. É o único traço de 2px.
- Tema: escuro por padrão, para todo mundo. O tema claro existe para documentos, impressão e para quem escolher no botão do rodapé, que grava a escolha em `localStorage`.

## Tipografia

- Duas famílias: Inter (`display` e `sans`) para títulos e texto, JetBrains Mono (`mono`) para metadado, rótulo, código e a assinatura. Licença OFL. No site, os arquivos variáveis WOFF2 ficam em `public/fonts` e são declarados em `tokens.css`; a imagem de compartilhamento usa os WOFF estáticos de `src/assets/fonts`.
- Títulos pesados (800 no h1, 700 no h2) com espaçamento negativo; corpo em 400.
- Hierarquia do artigo: `display-lg` no h1, `display-md` no h2, `display-sm` em cards, `lead` na frase-resumo, `body` no corpo, `meta` em datas e legendas, `code` nos blocos.
- No celular: h1 de 30px a 34px, h2 24px, corpo 18px, código 13px. Nenhum texto abaixo de 11px.
- Código com ligaduras desligadas (`font-variant-ligatures: none`), para quem lê digitar o caractere certo.

## Espaço, bordas e raios

- Escala de 4px: use só os tokens de `space-1` a `space-24`.
- Toda borda tem 1px na cor `hairline`; divisor de lista usa `hairline-soft`.
- `radius-md` (10px) em botão e campo, `radius-lg` (14px) em card e quadro, `radius-xl` (16px) em capa e figura grande, `radius-pill` em chip de filtro.
- Margem lateral `gutter`: 20px no celular e 32px a partir de 640px. A página nunca rola na horizontal; só bloco de código e linha de chips rolam para o lado, com indicação.

## Celular e usabilidade

- Menu sempre visível no topo (Artigos, Projetos, Pesquisa, Sobre), sem menu escondido: com quatro itens, mostrar é mais rápido que procurar.
- Botões principais ocupam a largura toda no celular. Alvo de toque mínimo `touch-target` (44px).
- Artigo no celular: barra de progresso de leitura no topo (só CSS), link "Artigos" para voltar, sumário recolhível acima do texto, código com rolagem lateral, botões "LinkedIn" e "Voltar ao topo" e o card "Próximo na fila" no fim. "Copiar link" e figura ampliada ao toque dependem de JavaScript e ficam para quando a regra de JS do site for revista.
- Lista de artigos: busca no topo, chips de tema que deslizam, contagem "publicados · em preparação" sempre visível.
- Feedback imediato: "Copiar" vira "Copiado" por 2 segundos; o filtro ativo muda de cor na hora.

## Indexação

- Páginas estáticas (Astro), legíveis sem JavaScript; sitemap.xml, robots.txt e RSS gerados no build.
- Cada página com title e description próprios e URL canônica; cada artigo com imagem de compartilhamento 1200×630 e dados estruturados Article e BreadcrumbList; a página Sobre com Person e os perfis Lattes, ORCID, Google Scholar, LinkedIn e GitHub em sameAs.
- Imagem com texto alternativo, largura e altura definidas e formato moderno. Meta de Core Web Vitals verdes no celular.

## Marca

- No cabeçalho do site: `samuelterra.dev` em `wordmark` (mono), com ".dev" em `signal`.
- Em capa, Home, Sobre e documento: "Samuel Terra Vieira" em `display-xl`.
- Em quadrado (avatar, autoria): as iniciais "STV" em mono, `signal` sobre `paper-raised`, círculo com borda `hairline`.
- Os SVG de marca (assinatura, iniciais, favicon "st.") estão em `src/assets/brand`, com o texto já em caminhos.
- Nunca ponha a assinatura ao lado de uma marca da Volpa na mesma peça. Onde as duas precisam aparecer, a Volpa entra em texto corrido.

## Imagens e figuras

- Sem foto de banco e sem ilustração genérica de IA. Figura técnica é diagrama desenhado em SVG ou PNG 2x, no fundo `paper`, com caixas `paper-raised`, texto em Inter e cores `signal`, `warm` e, para o caminho que falha, `danger`.
- Toda figura tem título curto dentro dela, legenda em `meta` fora dela ("Figura 1. ...") e "samuelterra.dev" no canto inferior direito.
- Capa de artigo 1920×1080: rótulo em `label`, título em `display-xl`, uma ilustração técnica à direita (fluxo, código, chat), autoria embaixo.
- A foto de Samuel entra na página Sobre e no currículo, sempre a mesma.

## Iconografia

- Ícones Lucide em SVG inline, traço de 1,5px, 18px a 20px, cor `ink-muted` (ou `ink` quando é ação). Nunca ícone preenchido, nunca emoji no lugar de ícone.
- Ícones com significado sozinho ganham `aria-label`; os decorativos ganham `aria-hidden`.

## Movimento

- Transição de 150ms em cor e borda; nada se move de lugar. Com `prefers-reduced-motion`, nenhuma transição.

## Componentes

- `Level`: as bolinhas com rótulo (●○○ iniciante, ●●○ intermediário, ●●● avançado), preenchidas em `signal`. Nunca sem o rótulo.
- `MetaBar`: data, tempo de leitura e nível em `meta`.
- `ArticleCard`: card com capa 16:9, rótulo do tema, título e data. Na Home em grade de três; na página Artigos o mais recente em destaque e a fila em lista.
- `ForBeginners` e `PlainWords`: caixas para quem está começando, mantidas da versão 2.
- `CodeBlock`: nome do arquivo, botão "Copiar" de 44px e rolagem lateral no celular.
- `Button`: principal (`signal` com `on-signal`), secundário (contorno `hairline`), destaque (`warm`, só para seguir e assinar).
- `PostCover`, `DocumentHeader`, `EmailSignature`: mantidos da versão 2 até serem redesenhados neste padrão.

## Por canal

- Site: Astro com Tailwind v4; os tokens entram em `tokens.css` e no bloco `@theme`. Nada de valor solto em CSS de componente.
- LinkedIn: artigo com as mesmas imagens do site (capa e figuras), post em texto puro sem emoji, 3 a 5 hashtags.
- Instagram (@samuelterrav): capas 4:5 e 9:16 no mesmo fundo escuro, com o título em `display-lg`.
- Documentos e slides: tema claro, mesmas famílias e cores de texto.

## Capas de artigo

- Todo artigo, nota e trilha tem capa 16:9. Duas origens: a capa feita à mão (campo `cover`, arquivo em `src/assets/covers`) para os artigos principais, e a capa automática gerada na build em `/covers/<tipo>/<slug>.png` para o resto.
- A automática segue a linha v3: fundo `paper` com grade fina, brilho `signal` no canto, rótulo do tipo e do tema em mono, título em Inter 800 e, à direita, o desenho de traço do tema (rede para IA, camadas para Laravel, núcleo e bordas para arquitetura, rack para infra, escada para carreira, chip para hardware, gráfico para academia). O desenho é fixo por tema, para o leitor reconhecer o assunto antes de ler.
- A capa aparece no card da Home, no destaque e na miniatura da fila de Artigos. No topo do artigo só entra a capa feita à mão, porque a automática repete o título.
- A capa feita à mão usa as mesmas cores e fontes, sem foto de banco e sem ilustração gerada por IA: código, diagrama ou número reais do artigo.

