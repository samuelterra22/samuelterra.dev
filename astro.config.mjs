// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// lastmod do sitemap: data de atualização (ou de publicação) de cada leitura, lida do frontmatter.
// Ajuda o Google a saber o que mudou sem recrawlear o site inteiro.
const lastmodByPath = (() => {
  const map = new Map();
  const dirs = { articles: '/articles/', notes: '/articles/notes/', paths: '/articles/paths/' };
  for (const [dir, prefix] of Object.entries(dirs)) {
    let files = [];
    try {
      files = readdirSync(`./src/content/${dir}`).filter((f) => f.endsWith('.mdx') && !f.startsWith('_'));
    } catch {
      continue;
    }
    for (const f of files) {
      const fm = readFileSync(`./src/content/${dir}/${f}`, 'utf8').split('---')[1] ?? '';
      const date = fm.match(/^updatedDate:\s*(\S+)/m)?.[1] ?? fm.match(/^pubDate:\s*(\S+)/m)?.[1];
      if (date) map.set(prefix + f.replace(/\.mdx$/, ''), new Date(date).toISOString());
    }
  }
  return map;
})();
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';
import tailwindcss from '@tailwindcss/vite';

// Site estático. Nenhum adapter de servidor: tudo vira HTML na build.
export default defineConfig({
  site: 'https://samuelterra.dev',
  output: 'static',
  trailingSlash: 'never',

  // Fontes (Inter e JetBrains Mono, OFL) ficam em public/fonts e são declaradas em tokens.css.

  integrations: [
    // expressive-code precisa vir antes do mdx.
    expressiveCode({
      // O primeiro tema é o padrão (escuro); o claro entra com data-theme="light".
      themes: ['github-dark', 'github-light'],
      styleOverrides: {
        borderRadius: 'var(--radius-lg)',
        borderColor: 'var(--hairline)',
        codeFontFamily: 'var(--font-mono)',
        codeFontSize: '15px',
        codeLineHeight: '1.75',
        uiFontFamily: 'var(--font-mono)',
        frames: {
          editorBackground: 'var(--signal-tint)',
          terminalBackground: 'var(--signal-tint)',
          editorTabBarBackground: 'var(--paper-sunken)',
          editorActiveTabBackground: 'var(--signal-tint)',
          editorActiveTabForeground: 'var(--ink)',
          editorActiveTabIndicatorTopColor: 'var(--signal)',
          editorActiveTabIndicatorBottomColor: 'transparent',
          editorTabBarBorderBottomColor: 'var(--hairline)',
          shadowColor: 'transparent',
        },
        textMarkers: {
          markBackground: 'var(--hairline-soft)',
          markBorderColor: 'var(--hairline-soft)',
        },
      },
      // O botão de copiar fica; as ligaduras são desligadas em tokens.css (.code).
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => `[data-theme="${theme.type}"]`,
    }),
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize: (item) => {
        const path = new URL(item.url).pathname.replace(/\/$/, '');
        const lastmod = lastmodByPath.get(path);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  // Content Security Policy nativa do Astro 6. Ligue depois que o site estiver estável,
  // conferindo o botão de tema, a busca e o botão de copiar código no navegador.
  // security: { csp: true },
});
