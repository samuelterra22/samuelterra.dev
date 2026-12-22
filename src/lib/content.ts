// Consultas de conteudo com a trava de rascunho e de agendamento em um lugar so.
// Rascunho (draft: true) nunca aparece, nem em dev, a menos que SHOW_DRAFTS=true.
// Agendamento: leitura com pubDate no futuro so entra na build do dia dela. A esteira
// .github/workflows/scheduled-publish.yml reconstroi o site todo dia de manha.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { readingMinutes, type Kind } from './labels';

const showDrafts = process.env.SHOW_DRAFTS === 'true';
// PUBLISH_DATE=2027-01-07 simula a build de outro dia (usado para conferir o agendamento).
const now = process.env.PUBLISH_DATE ? new Date(`${process.env.PUBLISH_DATE}T23:59:59Z`) : new Date();
const isPublished = (e: { data: { draft?: boolean; pubDate?: Date } }) =>
  showDrafts || (!e.data.draft && (!e.data.pubDate || e.data.pubDate.getTime() <= now.getTime()));

const byNewest = (
  a: { data: { pubDate: Date } },
  b: { data: { pubDate: Date } },
) => b.data.pubDate.getTime() - a.data.pubDate.getTime();

export const articleHref = (slug: string) => `/articles/${slug}`;
export const noteHref = (slug: string) => `/articles/notes/${slug}`;
export const pathHref = (slug: string) => `/articles/paths/${slug}`;
export const coverHref = (kind: Kind, slug: string) => `/covers/${kind}/${slug}.png`;
export const projectHref = (slug: string) => `/projects/${slug}`;

export const getArticles = async () =>
  (await getCollection('articles')).filter(isPublished).sort(byNewest);

export const getNotes = async () =>
  (await getCollection('notes')).filter(isPublished).sort(byNewest);

export const getPaths = async () =>
  (await getCollection('paths')).filter(isPublished).sort(byNewest);

export const getProjects = async () =>
  (await getCollection('projects'))
    .filter(isPublished)
    .sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.year - a.data.year);

// Publicacoes nao tem rascunho; ordena da mais recente para a mais antiga.
export const getPublications = async () =>
  (await getCollection('publications')).sort((a, b) => b.data.year - a.data.year);

// Forma unificada para as listas (Home, Artigos, temas, niveis).
export interface ReadingItem {
  kind: Kind;
  slug: string;
  /** Capa automática gerada na build (src/pages/covers); vale quando `cover` não existe. */
  coverSrc: string;
  href: string;
  title: string;
  description: string;
  level: CollectionEntry<'articles'>['data']['level'];
  topics: CollectionEntry<'articles'>['data']['topic'];
  minutes: number;
  date: Date;
  series?: string;
  cover?: ImageMetadata;
}

const toItem = (kind: Kind, href: (s: string) => string) => (
  e: CollectionEntry<'articles' | 'notes' | 'paths'>,
): ReadingItem => ({
  kind,
  slug: e.id,
  coverSrc: coverHref(kind, e.id),
  href: href(e.id),
  title: e.data.title,
  description: e.data.description,
  level: e.data.level,
  topics: e.data.topic,
  minutes: readingMinutes(e.body ?? ''),
  date: e.data.pubDate,
  series: 'series' in e.data ? e.data.series : undefined,
  cover: 'cover' in e.data ? e.data.cover : undefined,
});

// Todo o conteudo de leitura (artigos, notas, trilhas) num array so, do mais novo ao mais antigo.
export const getReading = async (): Promise<ReadingItem[]> => {
  const [articles, notes, paths] = await Promise.all([getArticles(), getNotes(), getPaths()]);
  return [
    ...articles.map(toItem('article', articleHref)),
    ...notes.map(toItem('note', noteHref)),
    ...paths.map(toItem('path', pathHref)),
  ].sort((a, b) => b.date.getTime() - a.date.getTime());
};
