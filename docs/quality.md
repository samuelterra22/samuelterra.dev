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
- JSON-LD válido, com `BreadcrumbList` em todas e `TechArticle` nos artigos;
- toda imagem com `alt` (vazio só para decorativa) e com `width` e `height`, para a página não pular enquanto carrega;
- nenhum link interno quebrado e nenhum `target="_blank"` sem `rel="noopener"`.

No peso dos arquivos: PNG e JPG até 250 KB, WebP e AVIF até 200 KB, fonte até 120 KB, CSS e JS até 60 KB cada.

No conteúdo publicado (fora de `draft: true`):

- nenhuma marca de texto de máquina: travessão, reticências em um caractere, aspas curvas, espaço invisível, emoji;
- artigo com `**Em uma frase.**`, `<ForBeginners>`, pelo menos um `<PlainWords>`, `## O que eu faria diferente` e `## Para estudar mais`;
- nenhum comentário `{/* confirmar: ... */}` pendente.

Avisos (title acima de 70 caracteres, artigo abaixo de 1.000 palavras, HTML acima de 150 KB) aparecem no log, mas não barram.

## Checklist do que o robô não vê

Fica no modelo de pull request (`.github/pull_request_template.md`) e é marcado por quem sobe:

1. Texto revisado contra `docs/voice.md`: lido em voz alta, número com unidade, nenhuma frase que serviria para qualquer assunto.
2. Título com a palavra que a pessoa digitaria no Google; descrição que convida ao clique.
3. Página conferida no celular (390px) e no desktop, nos dois temas.
4. Artigo com capa, imagens com texto alternativo que descreve o conteúdo e links para as fontes citadas.
5. Depois do merge: pedir indexação da URL no Google Search Console e no Bing Webmaster Tools, e publicar o post no LinkedIn com o link.

## O que o site já faz pela indexação

- HTML estático, sem JavaScript para ler o conteúdo; sitemap em `/sitemap-index.xml`, declarado no `robots.txt`; RSS em `/rss.xml`.
- Dados estruturados: `Person` com formação, áreas e perfis (Lattes, ORCID, Google Scholar, LinkedIn, GitHub), `WebSite`, `TechArticle` com data, idioma e autor, `BreadcrumbList` em tudo.
- Imagem de compartilhamento 1200x630 gerada para cada artigo; capa 16:9 em cada card.
- Páginas de tema e nível só existem quando têm leitura publicada, para não haver página rasa.
- Cache longo para arquivos com hash e fontes (`public/_headers`).

## Links para fora

Link para fonte, documentação ou projeto citado é bem-vindo: ajuda quem lê e mostra de onde vem a informação. Ele não sobe a posição do site sozinho; o que pesa a favor é ser citado por outros sites. Por isso, sempre que um projeto mencionado aqui puder linkar de volta (o rodapé do site de um cliente, o README de um pacote, o perfil no LinkedIn), peça o link para `samuelterra.dev`.
