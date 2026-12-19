# Gate de qualidade

Nada entra no ar sem o check `quality` verde. Vale para artigo, nota, trilha, ajuste de layout ou dependência nova. O objetivo é um site rápido, agradável de ler e bem indexado por Google, Bing e qualquer outro buscador, para que quem procura pelo assunto chegue aos artigos e volte a eles como referência.

## Como funciona

Todo pull request e todo push na `master` rodam `.github/workflows/quality.yml`. São quatro etapas, e qualquer falha deixa o check vermelho:

| Etapa | Comando | O que barra |
| --- | --- | --- |
| Tipos e schema | `npx astro check` | Erro de TypeScript, frontmatter fora do schema (título de 10 a 90 caracteres, descrição de 40 a 155, nível e tema obrigatórios) |
| Build | `npm run build` | Qualquer página, capa, imagem de compartilhamento ou índice de busca que não gere |
| Site gerado | `node scripts/check-site.mjs` | Ver a lista abaixo |
| Lighthouse | `npx @lhci/cli autorun` (`lighthouserc.json`) | Nota abaixo de 95 em desempenho, acessibilidade ou boas práticas, SEO abaixo de 100, LCP acima de 2,5 s, CLS acima de 0,1 ou TBT acima de 200 ms, no celular |

Para rodar tudo na máquina antes de abrir o pull request: `npm run gate`. O Lighthouse roda só na esteira.

## O que o `check-site.mjs` confere

Em cada página gerada:

- `lang="pt-BR"` e exatamente um `h1`;
- `title` e `description` presentes e únicos no site, com a descrição entre 50 e 160 caracteres;
- canonical, `og:title` e `og:image`;
- JSON-LD válido, com `BreadcrumbList` em todas, `Person` na home, `ProfilePage` em `/about` e `TechArticle` nos artigos, este com `author.name`, `author.url`, `image`, `datePublished` e `dateModified`;
- nenhuma página com `noindex`, toda página indexável no sitemap e o `robots.txt` apontando para ele sem bloquear o site;
- toda imagem com `alt` (vazio só para decorativa) e com `width` e `height`, para a página não pular enquanto carrega;
- nenhum link interno quebrado e nenhum `target="_blank"` sem `rel="noopener"`.

No peso dos arquivos: PNG e JPG até 250 KB, WebP e AVIF até 200 KB, fonte até 120 KB, CSS e JS até 60 KB cada.

Antes do gate, o texto passa pelas checagens de `docs/writing-checks.md` (nada inventado, projeto no estado de hoje, didático na medida, voz de Samuel, commits no nome dele). O agente faz isso sozinho, sem pedido.

No conteúdo publicado (fora de `draft: true`):

- nenhuma marca de texto de máquina: travessão, reticências em um caractere, aspas curvas, espaço invisível, emoji;
- artigo com `**Em uma frase.**` e `## Para estudar mais`;
- nenhum comentário `{/* confirmar: ... */}` pendente;
- com dois ou mais artigos no ar, todo artigo tem no corpo pelo menos um link para outro artigo do site.

Avisos (title acima de 70 caracteres, artigo abaixo de 600 palavras, mais de uma caixa `PlainWords`, HTML acima de 150 KB) aparecem no log, mas não barram.

## Checklist do que o robô não vê

Fica no modelo de pull request (`.github/pull_request_template.md`) e é marcado por quem sobe:

1. Texto revisado contra `docs/voice.md`: lido em voz alta, número com unidade, nenhuma frase que serviria para qualquer assunto.
2. Título com a palavra que a pessoa digitaria no Google; descrição que convida ao clique.
3. Página conferida no celular (390px) e no desktop, nos dois temas.
4. Artigo com capa, imagens com texto alternativo que descreve o conteúdo, links para as fontes citadas e links para outros artigos do site; artigos antigos do mesmo tema revisados para apontar para o novo.
5. Depois do merge: pedir indexação da URL no Google Search Console e no Bing Webmaster Tools, e publicar o post no LinkedIn com o link.

## O que o site já faz pela indexação

- HTML estático, sem JavaScript para ler o conteúdo; sitemap em `/sitemap-index.xml`, declarado no `robots.txt`; RSS em `/rss.xml`.
- Dados estruturados: `Person` com formação, áreas e perfis (Lattes, ORCID, Google Scholar, LinkedIn, GitHub), `WebSite`, `TechArticle` com data, idioma e autor, `BreadcrumbList` em tudo.
- Imagem de compartilhamento 1200x630 gerada para cada artigo; capa 16:9 em cada card.
- Páginas de tema e nível só existem quando têm leitura publicada, para não haver página rasa.
- Cache longo para arquivos com hash e fontes (`vercel.json`).
- Autoria visível: linha "Por Samuel Terra Vieira" com foto no topo de cada artigo e quadro do autor no fim, os dois com link para `/about` (`rel="author"`). No JSON-LD, o autor vai completo em cada artigo (nome, `/about` e perfis externos), como o Google recomenda.
- `lastmod` no sitemap a partir de `updatedDate` ou `pubDate`; para atualizar um artigo, mude o texto e preencha `updatedDate`.
- Título de aba: o do artigo sozinho quando passa de 45 caracteres, para o Google não cortar.
- Robôs de busca e de IA (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot) liberados pelo `User-agent: *`. Bloquear algum é decisão de negócio, não técnica: quem bloqueia some das respostas daquela IA.

## Fora do código (feito uma vez, no painel de cada serviço)

| Onde | O que fazer | Para quê |
| --- | --- | --- |
| GitHub, Settings, Rules | Regra na `master` exigindo o check `gate` e bloqueando push direto e force push | O check verde vira obrigatório, não só recomendado |
| Google Search Console | Propriedade de domínio `samuelterra.dev` (verificação por registro DNS); enviar `sitemap-index.xml` | Indexação, erros de rastreio e Core Web Vitals reais |
| Bing Webmaster Tools | Importar o site do Search Console e enviar o sitemap | Bing, DuckDuckGo, Yahoo e o ChatGPT search, que usa o índice do Bing |
| Bing Webmaster Tools, IndexNow | Depois de publicar, enviar a URL nova pela ferramenta de envio de URL | O site está na Vercel, que não tem o aviso automático do IndexNow; o envio manual cobre Bing, DuckDuckGo e Yandex |
| LinkedIn, GitHub, Lattes, ORCID, Scholar | Pôr `samuelterra.dev` no campo de site de cada perfil | Liga os perfis ao site; o Google usa isso para reconhecer o autor |

## Publicação agendada

- Um artigo com `pubDate` no futuro entra no repositório já pronto, passa pelo gate e só aparece no site na build do dia dele. A esteira `.github/workflows/scheduled-publish.yml` reconstrói o site na Vercel todo dia às 07:00 (horário de Brasília), pelo deploy hook guardado no segredo `VERCEL_DEPLOY_HOOK`.
- Ritmo combinado: no site, um artigo a cada dois dias, fins de semana incluídos, pulando feriados; no LinkedIn, cerca de três posts por semana, cada um no dia do artigo ou depois.
- Para conferir como o site fica num dia futuro: `PUBLISH_DATE=2027-01-07 npm run build && PUBLISH_DATE=2027-01-07 node scripts/check-site.mjs`. Antes de abrir o pull request de um lote, rode isso para cada data do lote.

## Laboratórios

- Artigo prático tem laboratório: o código para a pessoa rodar na própria máquina, mudar e ver o efeito, numa pasta do repositório público [samuelterra-labs](https://github.com/samuelterra22/samuelterra-labs), com o mesmo nome do slug do artigo.
- Cada pasta tem `README.md` (o que precisa, tempo, comando, resultado esperado e "Mude e observe"), `compose.yaml` com um serviço `lab` e um `test.sh`. A esteira do repositório sobe e testa todos em cada mudança e toda segunda-feira.
- No artigo, o campo `lab` do frontmatter e o bloco `<Lab path="..." needs="..." time="...">`, logo antes de "Para estudar mais", com o comando, o que a pessoa deve ver e pelo menos uma sugestão do que mudar. O gate barra quem declara um sem o outro.
- O laboratório entra no repositório antes de o artigo ir ao ar, e com a esteira verde.

## Links internos

Cada artigo é uma porta para os outros. Quem chega pelo Google lendo um texto deve ter motivo para ler o próximo, e o Google entende melhor o assunto de um site cujas páginas se apontam entre si.

- Link interno no corpo usa o componente `<ArticleRef slug="...">texto</ArticleRef>`: enquanto o destino não está no ar, o texto aparece sem link; no dia em que ele sai, a reconstrução diária completa o link. Assim um artigo pode citar outro que ainda está agendado.
- No corpo, todo artigo aponta para pelo menos um outro artigo do site já no ar na data dele, no ponto em que o assunto aparece, com o texto do link dizendo o que a pessoa vai encontrar ("como tratar idempotência no webhook"), nunca "clique aqui". O gate barra artigo sem nenhum link interno quando há dois ou mais no ar.
- Ao publicar um artigo novo, revise os artigos antigos do mesmo tema e acrescente o link para o novo onde ele ajuda. Isso vale tanto quanto escrever o artigo novo, e entra no mesmo pull request.
- O fim de cada artigo já mostra "Leia também" (até três leituras do mesmo tema) e "Próximo na fila" sozinho; eles não substituem o link no corpo.
- Cada artigo traz "Como citar este artigo", com a referência pronta em ABNT e APA, para quem quiser usar o texto num trabalho acadêmico ou documentação de projeto.

## Autoridade

O que mais pesa é fora do site: ser citado. Rotina para cada artigo publicado:

1. Post no LinkedIn com o link (skill `linkedin-post`) e a URL do post no campo `linkedin` do frontmatter.
2. Link no README dos pacotes open source relacionados e no rodapé dos sites de clientes que autorizarem.
3. Responder perguntas no assunto (GitHub Discussions, Laracasts, Stack Overflow em português) com o link quando o artigo responde de fato.
4. Atualizar artigos que envelhecem, com `updatedDate`, em vez de publicar um novo parecido.

## Links para fora

Link para fonte, documentação ou projeto citado é bem-vindo: ajuda quem lê e mostra de onde vem a informação. Ele não sobe a posição do site sozinho; o que pesa a favor é ser citado por outros sites. Por isso, sempre que um projeto mencionado aqui puder linkar de volta (o rodapé do site de um cliente, o README de um pacote, o perfil no LinkedIn), peça o link para `samuelterra.dev`.
