// Geração da imagem de compartilhamento 1200x630 na build, com satori e resvg.
// Linha v3 (escura): rótulo em mono signal, título em Inter 800, frase-resumo em ink-muted,
// linha hairline, assinatura samuelterra.dev à esquerda e o nível à direita.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { levelDots, levelLabels, kindLabels, site, type Level, type Kind } from './labels';

// Fontes estáticas em WOFF (o satori não lê WOFF2); ficam fora de public, não vão para o site.
const fontsDir = join(process.cwd(), 'src', 'assets', 'fonts');
const font = (f: string) => readFileSync(join(fontsDir, f));
const inter400 = font('inter-latin-400-normal.woff');
const inter600 = font('inter-latin-600-normal.woff');
const inter800 = font('inter-latin-800-normal.woff');
const mono = font('jetbrains-mono-latin-400-normal.woff');

// Cores do tema escuro (tokens.css), fixas: a imagem não segue tema.
const paper = '#0f1316';
const ink = '#e8eef0';
const inkMuted = '#9aa8ad';
const hairline = '#2c3d3e';
const signal = '#14b8a6';

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, props: Record<string, unknown>): Node => ({ type, props });

const dot = (filled: boolean) =>
  el('div', {
    style: {
      width: 18,
      height: 18,
      borderRadius: 9,
      ...(filled
        ? { backgroundColor: signal }
        : { border: `1.5px solid ${inkMuted}` }),
    },
  });

interface OgInput {
  kind?: Kind;
  title: string;
  description: string;
  level?: Level;
}

const template = ({ kind, title, description, level }: OgInput): Node =>
  el('div', {
    style: {
      // satori usa content-box: o padding fica nos filhos, nao na raiz, senao o conteudo
      // passa de 630 e o rodape sai do quadro. O spacer empurra o rodape para baixo.
      width: 1200,
      height: 630,
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: paper,
      fontFamily: 'Inter',
    },
    children: [
      // Bloco de topo: rotulo, titulo, frase-resumo.
      el('div', {
        style: { display: 'flex', flexDirection: 'column', padding: '80px 80px 0' },
        children: [
          el('div', {
            style: {
              fontFamily: 'JetBrains Mono',
              fontSize: 24,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: signal,
            },
            children: kind ? kindLabels[kind] : site.domain,
          }),
          el('div', {
            style: {
              fontFamily: 'Inter',
              fontWeight: 800,
              fontSize: 54,
              lineHeight: 1.08,
              letterSpacing: -1.2,
              color: ink,
              marginTop: 28,
              maxWidth: 1040,
            },
            children: title,
          }),
          el('div', {
            style: {
              fontSize: 30,
              lineHeight: 1.4,
              color: inkMuted,
              marginTop: 28,
              maxWidth: 1040,
            },
            children: description,
          }),
        ],
      }),
      // Spacer: come o espaco livre e empurra o rodape para a base do quadro.
      el('div', { style: { display: 'flex', flexGrow: 1 } }),
      // Bloco de baixo: linha hairline, nivel a esquerda, nome a direita.
      el('div', {
        style: { display: 'flex', flexDirection: 'column', padding: '0 80px 80px' },
        children: [
          el('div', { style: { height: 1, backgroundColor: hairline, marginBottom: 28 } }),
          el('div', {
            style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
            children: [
              level
                ? el('div', {
                    style: { display: 'flex', alignItems: 'center', gap: 10 },
                    children: [
                      el('div', {
                        style: { display: 'flex', gap: 6 },
                        children: [1, 2, 3].map((i) => dot(i <= levelDots[level])),
                      }),
                      el('div', {
                        style: { fontFamily: 'JetBrains Mono', fontSize: 24, color: inkMuted },
                        children: levelLabels[level],
                      }),
                    ],
                  })
                : el('div', {
                    style: { fontFamily: 'JetBrains Mono', fontSize: 24, color: inkMuted },
                    children: site.tagline,
                  }),
              el('div', {
                style: { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 30, color: ink },
                children: [
                  el('span', { children: 'samuelterra' }),
                  el('span', { style: { color: signal }, children: '.dev' }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });

export async function renderOg(input: OgInput): Promise<Buffer> {
  const svg = await satori(template(input) as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Inter', data: inter400, weight: 400, style: 'normal' },
      { name: 'Inter', data: inter600, weight: 600, style: 'normal' },
      { name: 'Inter', data: inter800, weight: 800, style: 'normal' },
      { name: 'JetBrains Mono', data: mono, weight: 400, style: 'normal' },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return Buffer.from(png);
}
