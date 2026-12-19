// Código em inglês, tela em português: este arquivo é a única ponte entre os dois.
import type { levels, topics } from '../content.config';

export type Level = (typeof levels)[number];
export type Topic = (typeof topics)[number];
export type Kind = 'article' | 'note' | 'path' | 'project';

export const levelLabels: Record<Level, string> = {
  beginner: 'iniciante',
  intermediate: 'intermediário',
  advanced: 'avançado',
};

// Quantas bolinhas preenchidas, de três.
export const levelDots: Record<Level, 1 | 2 | 3> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

export const topicLabels: Record<Topic, string> = {
  'applied-ai': 'IA aplicada',
  'laravel-filament': 'Laravel e Filament',
  architecture: 'Arquitetura',
  infra: 'Infra',
  'career-method': 'Carreira e método',
  hardware: 'Hardware',
  academia: 'Academia',
};

export const kindLabels: Record<Kind, string> = {
  article: 'Artigo',
  note: 'Nota',
  path: 'Trilha',
  project: 'Projeto',
};

export type PublicationType = 'journal' | 'conference' | 'bachelor-thesis' | 'master-thesis' | 'other';

export const publicationTypeLabels: Record<PublicationType, string> = {
  journal: 'Periódico',
  conference: 'Conferência',
  'bachelor-thesis': 'Monografia',
  'master-thesis': 'Dissertação',
  other: 'Outro',
};

// Menu principal: quatro itens, sempre visíveis, inclusive no celular. Contato fica no rodapé.
export const projectStatusLabels = {
  active: 'em andamento',
  done: 'concluído',
  paused: 'pausado',
} as const;

export const navLabels = {
  '/articles': 'Artigos',
  '/projects': 'Projetos',
  '/research': 'Pesquisa',
  '/about': 'Sobre',
} as const;

// Textos de interface usados pelos layouts e componentes.
export const ui = {
  skipToContent: 'Pular para o conteúdo',
  mainNav: 'Principal',
  toggleTheme: 'Alternar tema claro e escuro',
  contact: 'Contato',
  rss: 'RSS',
  footerCredit: 'mestre em Ciência da Computação (UFLA)',
  homeKicker: 'Agentes de IA em produção',
  homeIntro:
    'Engenheiro de software e mestre em Ciência da Computação. Escrevo sobre arquitetura, Laravel e o que acontece quando um agente de IA sai do piloto e vai atender gente de verdade.',
  readArticles: 'Ler os artigos',
  aboutMe: 'Sobre mim',
  seeAll: 'Ver todos',
  allArticles: 'Todos os artigos',
  allProjects: 'Todos os projetos',
  recentArticles: 'Artigos',
  projects: 'Projetos',
  openSource: 'Código aberto',
  backToArticles: 'Artigos',
  toc: 'Neste artigo',
  readingProgress: 'Progresso de leitura',
  copyLink: 'Copiar link',
  copied: 'Copiado',
  shareLinkedin: 'LinkedIn',
  backToTop: 'Voltar ao topo',
  nextInQueue: 'Próximo na fila',
  linkedinDiscussion: 'Discussão no LinkedIn',
  published: 'publicado',
  updated: 'atualizado',
  readingTime: 'min de leitura',
  minutes: 'min',
  filters: 'Filtros',
  by: 'Por',
  labTitle: 'Teste você mesmo',
  labNeeds: 'Precisa de',
  labTime: 'Tempo',
  labOpen: 'Abrir o laboratório no GitHub',
  labVary: 'Mude e observe',
  related: 'Leia também',
  cite: 'Como citar este artigo',
  citeAbnt: 'ABNT',
  citeApa: 'APA',
  accessedOn: 'Acesso em',
  availableAt: 'Disponível em',
  accessPlaceholder: '[data do seu acesso]',
  authorBio:
    'Engenheiro de software desde 2017 e mestre em Ciência da Computação pela UFLA. Escreve sobre arquitetura, Laravel e agentes de IA em produção.',
  aboutAuthor: 'Mais sobre o autor',
  searchPlaceholder: 'Buscar nos artigos',
  searchClear: 'Limpar',
  searchEmpty: 'Nada encontrado para [SEARCH]',
  topic: 'Tema',
  level: 'Nível',
  type: 'Tipo',
  published_count: 'publicados',
  nothingYet: 'Ainda não há nada publicado aqui.',
} as const;

export const site = {
  name: 'Samuel Terra Vieira',
  domain: 'samuelterra.dev',
  url: 'https://samuelterra.dev',
  tagline: 'Artigos sobre engenharia de software e IA.',
  // Frase da Home; confira contra docs/bio.md antes de mudar.
  intro: 'Engenheiro de software e mestre em Ciência da Computação.',
  linkedin: 'https://www.linkedin.com/in/samuelterra22',
  github: 'https://github.com/samuelterra22',
  labs: 'https://github.com/samuelterra22/samuelterra-labs',
  instagram: 'https://www.instagram.com/samuelterrav/',
  lattes: 'http://lattes.cnpq.br/3974566012526176',
  orcid: 'https://orcid.org/0000-0002-8734-6578',
  scholar: 'https://scholar.google.com/citations?user=qW3B2gsAAAAJ&hl=pt-BR',
  packagist: 'https://packagist.org/packages/samuelterra22/',
} as const;

// Datas em metadados sempre no formato AAAA-MM-DD; por extenso só no corpo.
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export const readingMinutes = (text: string) => Math.max(1, Math.round(text.trim().split(/\s+/).length / 200));
