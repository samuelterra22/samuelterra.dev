// Gate de qualidade do site, sem dependência: roda sobre dist/ depois do build e sobre o conteúdo publicado.
// Falha (exit 1) em qualquer erro; avisos só aparecem no log.
// Uso: npm run build && node scripts/check-site.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

const DIST = 'dist';
const CONTENT = 'src/content';
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// ---------- 1. Páginas geradas ----------
const pages = walk(DIST).filter((f) => f.endsWith('.html') && !f.includes('pagefind'));
const titles = new Map();
const descriptions = new Map();
const KB = 1024;
const sitemapCandidates = [];
const liveArticleCount = walk(join(DIST, 'articles')).filter((f) => /^dist\/articles\/[^/]+\/index\.html$/.test(f) && !/\/(topic|level|notes|paths|glossary)\//.test(f)).length;

const attr = (tag, name) => tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, 'i'))?.[1];
const meta = (html, key) => {
  const tag = html.match(new RegExp(`<meta[^>]+(?:name|property)=["']${key}["'][^>]*>`, 'i'))?.[0];
  return tag ? attr(tag, 'content') : undefined;
};

const fileForHref = (href) => {
  const path = decodeURI(href.split('#')[0].split('?')[0]);
  if (!path || path === '/') return join(DIST, 'index.html');
  const base = join(DIST, path);
  return [base, `${base}.html`, join(base, 'index.html')].find((p) => existsSync(p) && statSync(p).isFile());
};

for (const file of pages) {
  const where = relative(DIST, file);
  const html = readFileSync(file, 'utf8');
  const is404 = where === '404.html';

  if (!/<html[^>]+lang="pt-BR"/.test(html)) err(where, 'falta lang="pt-BR"');

  const h1 = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1 !== 1) err(where, `${h1} h1 (precisa de exatamente 1)`);

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) err(where, 'sem <title>');
  else if (!is404) {
    if (titles.has(title)) err(where, `title repetido de ${titles.get(title)}`);
    titles.set(title, where);
    if (title.length > 70) warn(where, `title com ${title.length} caracteres (o Google corta perto de 60)`);
  }

  const desc = meta(html, 'description');
  if (!desc) err(where, 'sem meta description');
  else if (!is404) {
    if (descriptions.has(desc)) err(where, `description repetida de ${descriptions.get(desc)}`);
    descriptions.set(desc, where);
    if (desc.length < 50 || desc.length > 160) err(where, `description com ${desc.length} caracteres (50 a 160)`);
  }

  if (!is404) {
    if (!/<link[^>]+rel="canonical"/.test(html)) err(where, 'sem canonical');
    if (!meta(html, 'og:image')) err(where, 'sem og:image');
    if (!meta(html, 'og:title')) err(where, 'sem og:title');

    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    const types = [];
    for (const b of blocks) {
      try {
        const data = JSON.parse(b);
        (Array.isArray(data) ? data : [data]).forEach((d) => {
          types.push(d['@type']);
          if (d['@type'] === 'TechArticle') {
            if (!d.author?.name || !d.author?.url) err(where, 'TechArticle sem author.name e author.url');
            if (!d.image) err(where, 'TechArticle sem image');
            if (!d.datePublished || !d.dateModified) err(where, 'TechArticle sem datePublished e dateModified');
          }
        });
      } catch {
        err(where, 'JSON-LD inválido');
      }
    }
    if (!types.includes('BreadcrumbList')) err(where, 'JSON-LD sem BreadcrumbList');
    if (where === 'index.html' && !types.includes('Person')) err(where, 'home sem JSON-LD Person');
    if (where === 'about/index.html' && !types.includes('ProfilePage')) err(where, '/about sem JSON-LD ProfilePage');
    if (/<meta[^>]+name="robots"[^>]+noindex/.test(html)) err(where, 'página com noindex');
    sitemapCandidates.push(where);
    if (/^articles\/(?!topic|level|paths|glossary|index)[^/]+\/index\.html$/.test(where) && !types.includes('TechArticle'))
      err(where, 'artigo sem JSON-LD TechArticle');
  }

  // Imagens: alt presente (vazio vale para decorativa) e dimensões declaradas, para não mexer o layout.
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\salt(=|\s|>)/.test(img)) err(where, `imagem sem alt: ${attr(img, 'src')}`);
    if (!attr(img, 'width') || !attr(img, 'height')) err(where, `imagem sem width/height: ${attr(img, 'src')}`);
  }

  // Links internos que não levam a lugar nenhum.
  for (const m of html.matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith('//') || href.startsWith('/pagefind')) continue;
    if (!fileForHref(href)) err(where, `link interno quebrado: ${href}`);
  }

  // Links externos abertos em nova aba sem proteção.
  for (const a of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) ?? [])
    if (!/rel="[^"]*noopener/.test(a)) err(where, `target=_blank sem rel=noopener: ${attr(a, 'href')}`);

  // Artigo no ar com pelo menos um link, no corpo, para outro artigo que também está no ar
  // (o "Leia também" e o "Próximo na fila" do rodapé não contam).
  const articleMatch = where.match(/^articles\/([^/]+)\/index\.html$/);
  if (articleMatch && !['topic', 'level', 'notes', 'paths', 'glossary'].includes(articleMatch[1])) {
    const start = html.search(/class="article-body[\s"]/);
    const bodyHtml = start < 0 ? '' : html.slice(start).split('<footer')[0];
    const others = [...bodyHtml.matchAll(/href="\/articles\/([a-z0-9-]+)"/g)].map((m) => m[1]).filter((s) => s !== articleMatch[1]);
    if (liveArticleCount >= 2 && others.length === 0) err(where, 'nenhum link no corpo para outro artigo no ar (docs/quality.md, Links internos)');
  }

  const size = statSync(file).size;
  if (size > 150 * KB) warn(where, `HTML com ${Math.round(size / KB)} KB`);
}

// Sitemap e robots: toda página indexável precisa estar no sitemap, e o robots precisa apontar para ele.
const sitemap = walk(DIST)
  .filter((f) => /sitemap-\d+\.xml$/.test(f))
  .map((f) => readFileSync(f, 'utf8'))
  .join('');
for (const where of sitemapCandidates) {
  const path = '/' + where.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');
  const url = `https://samuelterra.dev${path === '/' ? '/' : path}`;
  if (!sitemap.includes(`<loc>${url}</loc>`) && !sitemap.includes(`<loc>${url}/</loc>`)) err(where, 'página fora do sitemap');
}
const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
if (!/Sitemap:\s*https:\/\/samuelterra\.dev\/sitemap-index\.xml/.test(robots)) err('robots.txt', 'não aponta para o sitemap');
if (/Disallow:\s*\/\s*$/m.test(robots)) err('robots.txt', 'bloqueia o site inteiro para algum robô');

// ---------- 2. Peso dos arquivos estáticos ----------
const budgets = { '.png': 250, '.jpg': 250, '.webp': 200, '.avif': 200, '.woff2': 120, '.css': 60, '.js': 60 };
for (const f of walk(DIST)) {
  if (f.includes('pagefind')) continue;
  const limit = budgets[extname(f)];
  const kb = statSync(f).size / KB;
  if (limit && kb > limit) err(relative(DIST, f), `${Math.round(kb)} KB (limite ${limit} KB para ${extname(f)})`);
}

// ---------- 3. Conteúdo publicado ----------
// Publicado = sem draft e com pubDate até hoje (os agendados entram na build do dia deles).
const isLive = (text) => {
  if (/^draft:\s*true/m.test(text)) return false;
  const date = text.match(/^pubDate:\s*(\S+)/m)?.[1];
  const today = process.env.PUBLISH_DATE ? new Date(`${process.env.PUBLISH_DATE}T23:59:59Z`).getTime() : Date.now();
  return !date || new Date(date).getTime() <= today;
};
const published = walk(join(CONTENT, 'articles')).filter(
  (f) => f.endsWith('.mdx') && !f.split('/').pop().startsWith('_') && isLive(readFileSync(f, 'utf8')),
);
const marks = [
  [/[—–]/, 'travessão'],
  [/…/, 'reticências em um caractere'],
  [/[‘’“”]/, 'aspas curvas'],
  [/[\u00a0\u200b]/, 'espaço invisível'],
  [/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, 'emoji'],
  // Molduras e vocabulário de texto de máquina (docs/writing-checks.md, item 4).
  [/\b(a verdade é que|no fim das contas|vale ressaltar|é importante destacar|nesse sentido|no cenário atual|em um mundo cada vez mais|você já parou para pensar)\b/i, 'moldura pronta'],
  [/\b(incrível|poderos[oa]s?|revolucionári[oa]s?|transformador[ae]?s?|alavanc\w+|potencializ\w+|desbloque\w+|virada de chave)\b/i, 'vocabulário inflado'],
];
// Estruturas que quase sempre denunciam máquina, mas têm usos legítimos: avisam, não barram.
const tells = [
  [/\bnão é [^.;:!?\n]{1,60}, é /i, '"não é X, é Y"'],
  [/\bnão é [^.;:!?\n]{1,60},? e sim /i, '"não é X, e sim Y"'],
  [/\bnão vem d[eoa]s? [^.\n]{1,50}\. Vem d/i, '"não vem de X. Vem de Y"'],
  [/\bnão precisa de [^.\n]{1,40}\. Precisa de/i, '"não precisa de X. Precisa de Y"'],
  [/\b(O resultado|O segredo|O problema)\?/, 'dois-pontos ou pergunta de revelação'],
];
for (const file of walk(CONTENT).filter((f) => f.endsWith('.mdx') && !f.split('/').pop().startsWith('_'))) {
  const where = relative('.', file);
  const text = readFileSync(file, 'utf8');
  if (/^draft:\s*true/m.test(text)) continue;
  const body = text.replace(/^---[\s\S]*?---/, '').replace(/```[\s\S]*?```/g, '');

  for (const [re, name] of marks) if (re.test(body)) err(where, `marca de texto de máquina: ${name}`);
  for (const [re, name] of tells) if (re.test(body)) warn(where, `possível marca de texto de máquina: ${name} (ver docs/writing-checks.md)`);

  if (file.includes('/articles/')) {
    for (const piece of ['**Em uma frase.**', '## Para estudar mais'])
      if (!text.includes(piece)) err(where, `falta ${piece}`);
    const plain = (text.match(/<PlainWords\s/g) ?? []).length;
    if (plain > 1) warn(where, `${plain} caixas PlainWords (o formato pede no máximo uma)`);
    if (/\{\/\*\s*confirmar:/.test(text)) err(where, 'ainda tem comentário "confirmar:" pendente');
    // Laboratório: quem declara `lab` no frontmatter precisa mostrar o bloco <Lab> da mesma pasta.
    const lab = text.match(/^lab:\s*(\S+)/m)?.[1];
    if (lab && !text.includes(`<Lab path="${lab}"`)) err(where, `declara lab: ${lab} mas não tem <Lab path="${lab}">`);
    if (!lab && /<Lab\s/.test(text)) err(where, 'tem <Lab> mas não declara lab no frontmatter');
    // Link interno no corpo: com dois ou mais artigos no ar, todo artigo aponta para pelo menos um outro.
    if (published.length >= 2 && !/\]\(\/articles\/[^)]+\)|<ArticleRef\s/.test(body))
      err(where, 'nenhum link para outro artigo do site no corpo (ver docs/quality.md, Links internos)');
    const words = body.split(/\s+/).filter(Boolean).length;
    if (words < 600) warn(where, `${words} palavras (o formato pede 600 a 3.000)`);
  }
}

// ---------- Resultado ----------
for (const w of warnings) console.log(`aviso  ${w}`);
for (const e of errors) console.log(`ERRO   ${e}`);
console.log(`\n${pages.length} páginas, ${errors.length} erros, ${warnings.length} avisos.`);
process.exit(errors.length ? 1 : 0);
