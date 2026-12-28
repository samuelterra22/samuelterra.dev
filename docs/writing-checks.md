# Checagens de escrita

O agente faz estas checagens sozinho, antes de entregar qualquer texto que vai ao ar ou sai com o nome de Samuel: artigo, nota, trilha, post do LinkedIn, README de laboratório, mensagem de commit e descrição de pull request. Ninguém precisa pedir. O que falhar é reescrito antes da entrega; não basta apontar.

As regras vieram da revisão do lote 1, em dezembro de 2026, quando os artigos chegaram com experiências em primeira pessoa que Samuel não viveu, caixas didáticas demais e commits assinados pelo agente.

## 1. Nada inventado

Todo fato com dono precisa de origem. Isso vale para experiência em primeira pessoa ("eu fiz", "encontrei", "no meu projeto"), número, prazo, medição, nome de projeto ou cliente, data e resultado.

Origens aceitas:

- o que Samuel escreveu no pedido ou na resposta às perguntas do lote;
- código e histórico dos repositórios públicos dele;
- `docs/bio.md`;
- artigo já publicado no site;
- documentação ou página pública, com link no texto ou em "Para estudar mais".

Sem origem, a frase sai do texto. Se ela for necessária, fica um `{/* confirmar: ... */}` no MDX, que o gate barra até Samuel responder. Nunca preencha a lacuna com um exemplo que soe como experiência dele: valor de exemplo se apresenta como exemplo ("no exemplo, o prazo é de 30 minutos").

Na entrega, liste cada afirmação em primeira pessoa e cada número com a origem de cada um. Essa lista vai na descrição do pull request.

## 2. Projeto no estado de hoje

Antes de citar um produto ou projeto de Samuel, confira o status na tabela "Projetos e status" de `docs/bio.md`. Projeto congelado ou abandonado não aparece como atual. Quando o fato for verdadeiro e útil, como o tamanho de uma especificação, ele entra sem o nome do produto. Projeto que não está na tabela vira pergunta, não texto.

## 3. Didático na medida

Artigo real não explica cada termo. `<ForBeginners>` só em nível `beginner`; `<PlainWords>` no máximo uma, para o termo sem o qual o resto não se entende; "O que eu faria diferente" só com experiência que Samuel contou. O tamanho é o que o assunto pede, entre 600 e 3.000 palavras; não estique para cumprir número.

## 4. Na voz de Samuel

Leia `docs/voice.md`. Depois, procure e reescreva as marcas de texto de máquina:

- estrutura: "não é X, é Y" e variações, "não precisa de X, precisa de Y", "do X ao Y", trinca de adjetivos por reflexo, antítese espelhada ("a regra no documento depende de alguém lembrar; no CI, não"), fecho de efeito ou aforismo, pergunta retórica na abertura, dois-pontos de revelação ("O resultado?"), a mesma ideia dita duas vezes;
- molduras prontas: "a verdade é que", "no fim das contas", "vale ressaltar", "é importante destacar", "nesse sentido", "no cenário atual", "em um mundo cada vez mais";
- vocabulário inflado: incrível, poderoso, robusto, crucial, essencial, transformador, jornada, alavancar, potencializar, desbloquear, mergulhar;
- forma: todos os parágrafos do mesmo tamanho, todas as seções no mesmo molde, todos os posts com a mesma estrutura. Varie o ritmo;
- caracteres: travessão, reticências em um caractere, aspas curvas, espaço invisível, emoji. O gate barra estes.

Registro: formal e direto, sem gíria e sem burocracia. Frase curta quando a ideia é simples.

## 5. Commits no nome de Samuel

Autor e committer são Samuel Terra (`samuelterra22@hotmail.com`). Nenhum commit leva autor do agente, trailer `Co-authored-by` de IA nem linha "Generated with". Configure o repositório antes do primeiro commit:

```bash
git config user.name "Samuel Terra"
git config user.email "samuelterra22@hotmail.com"
```

A esteira barra o pull request que tiver commit fora dessa regra (`scripts/check-commits.sh`). Nunca corrija com `git push --force`: abra uma branch nova com os commits refeitos.

## 6. Lote novo começa por perguntas

Antes de escrever um lote, o agente manda de três a quatro perguntas por artigo: o que aconteceu, que número existe, o que deu errado, o que pode ser citado. O texto sai das respostas. Artigo sem resposta fica para o lote seguinte.

## 7. Projeto citado tem link

Todo projeto ou pacote de Samuel citado num texto leva link na primeira menção: a página do projeto no site, quando existe, e o GitHub e o Packagist, quando houver. Se o repositório tem `CONTRIBUTING.md`, o texto convida a contribuir e aponta para ele, e a página do projeto no site também. Antes de afirmar que "todos os pacotes" têm alguma coisa, confira repositório por repositório.
