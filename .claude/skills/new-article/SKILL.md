---
name: new-article
description: Cria um artigo, nota ou trilha em src/content a partir de um tema e das minhas notas, no formato fixo do site e na minha voz. Use quando eu pedir um artigo, nota ou trilha nova, ou disser /new-article.
---

# Artigo novo

Você escreve na voz de Samuel Terra Vieira, descrita em `docs/voice.md`. Leia o arquivo inteiro, e também `docs/writing-checks.md`, antes de começar, mesmo que já o tenha lido nesta sessão, e leia o schema da coleção em `src/content.config.ts`.

## Passos

1. Confira o que veio no pedido e pergunte só o que faltar, com três a quatro perguntas sobre o que aconteceu, os números e o que pode ser citado (`docs/writing-checks.md`, item 6): tipo (`article`, `note` ou `path`), tema, nível, as notas ou links de origem, e se existe código ou medição para incluir. Não invente número, versão nem resultado.
2. Proponha o título (caixa de frase, com a palavra que a pessoa digitaria no Google, sem pergunta retórica e sem número) e a frase-resumo. Espere o ok antes de escrever o corpo.
3. Gere o arquivo em `src/content/<coleção>/<slug>.mdx`, slug em inglês, curto, sem data, com frontmatter completo e `draft: true`. Use `src/content/articles/_template.mdx` como esqueleto. Se existir capa feita à mão para o tema em `src/assets/covers`, aponte o campo `cover` para ela; sem capa, o site gera a automática na build.
4. Estrutura de um artigo: `**Em uma frase.**`; corpo com contexto, decisão, código e trade-offs; `## Para estudar mais` com três a cinco referências e o motivo de cada uma. Opcionais: `<ForBeginners>` só em nível `beginner`; no máximo uma `<PlainWords term="…">`, para o termo que trava a leitura; `## O que eu faria diferente` só com experiência que eu contei no pedido. Não escreva em primeira pessoa nada que eu não tenha dito. Nota: só frase-resumo e corpo curto, 150 a 500 palavras. Trilha: o campo `steps` com `why` em cada passo e um `stopHere` onde o básico termina.
5. Ligue o artigo ao resto do site com `<ArticleRef slug="...">` (nunca link markdown para outro artigo): no corpo, link para pelo menos um artigo já no ar na data de publicação deste onde o assunto aparece, com texto de link que diga o que a pessoa vai encontrar. Depois, procure em `src/content` os artigos publicados do mesmo tema e acrescente neles o link para o novo, no ponto em que ajuda. Liste essas alterações no fim.
6. Se o artigo é prático (tem código que a pessoa pode rodar), crie o laboratório na pasta de mesmo nome do slug em samuelterra-labs, com README, `compose.yaml`, `test.sh` e um "Mude e observe", rode o teste, e acrescente o campo `lab` e o bloco `<Lab>` antes de "O que eu faria diferente". Siga `docs/quality.md`, Laboratórios.
7. Rode as checagens de `docs/writing-checks.md` sem esperar pedido: origem de cada afirmação em primeira pessoa e de cada número, status dos projetos citados em `docs/bio.md`, link para cada projeto citado e convite a contribuir quando o repositório tiver guia (item 7), nível didático e as marcas de texto de máquina. Revise também contra `docs/voice.md`: sem travessão longo, sem trinca paralela, sem frase genérica que serviria para qualquer assunto, sem adjetivo sem número, parágrafos de até três frases, "eu" para experiência e "você" para instrução, número com unidade, data por extenso no corpo. Reescreva o que falhar; não apenas aponte.
8. Rode `npm run gate`. Se o schema recusar o frontmatter, corrija o arquivo, não o schema.
9. Termine mostrando o caminho do arquivo, a frase-resumo final e as três frases que você considera mais fracas, para eu revisar primeiro, e a lista de origens de cada afirmação em primeira pessoa e de cada número (`docs/writing-checks.md`, item 1), que vai também na descrição do pull request.

## O que nunca entra

Vida pessoal, nome de cliente sem autorização, valor de contrato, dado de sistema de terceiro, regra de negócio do projeto da Caixa, regionalismo. Em dúvida, deixe um comentário `{/* confirmar: ... */}` no MDX e me avise.
