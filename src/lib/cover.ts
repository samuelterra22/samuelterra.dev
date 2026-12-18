// Capa automática 1200x675 (16:9) de cada leitura, gerada na build com satori e resvg.
// Vale quando o artigo não tem capa feita à mão (campo `cover`). Linha v3: fundo escuro com
// grade fina, brilho verde-água no canto, rótulo em mono, título em Inter 800 e, à direita,
// um desenho de traço por tema (sempre o mesmo para o mesmo tema, para o leitor reconhecer).
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { kindLabels, topicLabels, type Kind, type Topic } from './labels';

const fontsDir = join(process.cwd(), 'src', 'assets', 'fonts');
const font = (f: string) => readFileSync(join(fontsDir, f));
const inter800 = font('inter-latin-800-normal.woff');
const mono = font('jetbrains-mono-latin-400-normal.woff');

// Tema escuro de tokens.css, fixo: a imagem não segue tema.
const paper = '#0f1316';
const raised = '#172022';
const ink = '#e8eef0';
const inkMuted = '#9aa8ad';
const hairline = '#2c3d3e';
const grid = '#182124';
const signal = '#14b8a6';
const signalText = '#5eead4';
const warm = '#f97316';

export const COVER_WIDTH = 1200;
export const COVER_HEIGHT = 675;
// O PNG sai com 960px de largura: nítido no card de 380px em tela 2x e com cerca de metade do peso.
export const COVER_OUTPUT_WIDTH = 960;

// Desenhos de traço por tema, em SVG de 360x360. Só linhas e formas simples, nada figurativo.
const motifs: Record<Topic, string> = {
  // Rede: três camadas de nós ligadas.
  'applied-ai': (() => {
    const cols = [
      [70, [90, 180, 270]],
      [180, [60, 135, 225, 300]],
      [290, [130, 230]],
    ] as const;
    let lines = '';
    for (let c = 0; c < cols.length - 1; c++)
      for (const y1 of cols[c][1])
        for (const y2 of cols[c + 1][1])
          lines += `<line x1="${cols[c][0]}" y1="${y1}" x2="${cols[c + 1][0]}" y2="${y2}" stroke="${hairline}" stroke-width="2"/>`;
    let nodes = '';
    cols.forEach(([x, ys], c) =>
      ys.forEach((y, i) => {
        const hot = (c === 1 && i === 1) || c === 2;
        nodes += `<circle cx="${x}" cy="${y}" r="${c === 2 ? 16 : 12}" fill="${hot ? signal : raised}" stroke="${hot ? signal : signalText}" stroke-width="2.5"/>`;
      }),
    );
    return lines + nodes;
  })(),
  // Camadas empilhadas, como recursos sobre o framework.
  'laravel-filament': [0, 1, 2]
    .map((i) => {
      const y = 70 + i * 80;
      const x = 40 + i * 30;
      const top = i === 0;
      return `<rect x="${x}" y="${y}" width="240" height="120" rx="14" fill="${top ? '#0f2523' : raised}" stroke="${top ? signal : hairline}" stroke-width="2.5"/>
        <rect x="${x + 24}" y="${y + 28}" width="${top ? 120 : 90}" height="10" rx="5" fill="${top ? signal : hairline}"/>
        <rect x="${x + 24}" y="${y + 52}" width="${top ? 170 : 140}" height="10" rx="5" fill="${hairline}"/>`;
    })
    .reverse()
    .join(''),
  // Núcleo e bordas: um bloco central ligado a quatro satélites.
  architecture: `
    <line x1="180" y1="180" x2="60" y2="60" stroke="${hairline}" stroke-width="2.5"/>
    <line x1="180" y1="180" x2="300" y2="60" stroke="${hairline}" stroke-width="2.5"/>
    <line x1="180" y1="180" x2="60" y2="300" stroke="${hairline}" stroke-width="2.5"/>
    <line x1="180" y1="180" x2="300" y2="300" stroke="${warm}" stroke-width="2.5" stroke-dasharray="8 8"/>
    <rect x="20" y="30" width="80" height="60" rx="10" fill="${raised}" stroke="${hairline}" stroke-width="2.5"/>
    <rect x="260" y="30" width="80" height="60" rx="10" fill="${raised}" stroke="${hairline}" stroke-width="2.5"/>
    <rect x="20" y="270" width="80" height="60" rx="10" fill="${raised}" stroke="${hairline}" stroke-width="2.5"/>
    <rect x="260" y="270" width="80" height="60" rx="10" fill="${raised}" stroke="${warm}" stroke-width="2.5"/>
    <rect x="115" y="130" width="130" height="100" rx="14" fill="#0f2523" stroke="${signal}" stroke-width="3"/>
    <rect x="140" y="165" width="80" height="10" rx="5" fill="${signal}"/>
    <rect x="140" y="188" width="56" height="10" rx="5" fill="${hairline}"/>`,
  // Rack: quatro servidores com luzes de estado.
  infra: [0, 1, 2, 3]
    .map((i) => {
      const y = 40 + i * 74;
      const on = i !== 2;
      return `<rect x="50" y="${y}" width="260" height="56" rx="10" fill="${raised}" stroke="${i === 0 ? signal : hairline}" stroke-width="2.5"/>
        <circle cx="80" cy="${y + 28}" r="7" fill="${on ? signal : warm}"/>
        <rect x="104" y="${y + 23}" width="120" height="10" rx="5" fill="${hairline}"/>
        <rect x="244" y="${y + 18}" width="8" height="20" rx="3" fill="${hairline}"/>
        <rect x="262" y="${y + 18}" width="8" height="20" rx="3" fill="${hairline}"/>
        <rect x="280" y="${y + 18}" width="8" height="20" rx="3" fill="${hairline}"/>`;
    })
    .join(''),
  // Escada de degraus com um marcador no topo.
  'career-method': `
    <polyline points="40,320 40,260 120,260 120,190 200,190 200,120 280,120 280,50" fill="none" stroke="${hairline}" stroke-width="3"/>
    <polyline points="40,320 40,260 120,260 120,190 200,190" fill="none" stroke="${signal}" stroke-width="4"/>
    <circle cx="200" cy="190" r="12" fill="${signal}"/>
    <circle cx="280" cy="50" r="12" fill="${raised}" stroke="${warm}" stroke-width="3"/>
    <line x1="40" y1="320" x2="320" y2="320" stroke="${hairline}" stroke-width="2"/>`,
  // Chip com pinos.
  hardware: (() => {
    let pins = '';
    for (let i = 0; i < 5; i++) {
      const p = 110 + i * 35;
      pins += `<rect x="${p - 5}" y="50" width="10" height="40" rx="3" fill="${hairline}"/>
        <rect x="${p - 5}" y="270" width="10" height="40" rx="3" fill="${hairline}"/>
        <rect x="50" y="${p - 5}" width="40" height="10" rx="3" fill="${hairline}"/>
        <rect x="270" y="${p - 5}" width="40" height="10" rx="3" fill="${hairline}"/>`;
    }
    return `${pins}<rect x="90" y="90" width="180" height="180" rx="16" fill="${raised}" stroke="${signal}" stroke-width="3"/>
      <rect x="135" y="135" width="90" height="90" rx="8" fill="#0f2523" stroke="${signal}" stroke-width="2"/>`;
  })(),
  // Gráfico de pesquisa: eixos, pontos e a curva ajustada.
  academia: `
    <line x1="50" y1="310" x2="320" y2="310" stroke="${hairline}" stroke-width="2.5"/>
    <line x1="50" y1="310" x2="50" y2="40" stroke="${hairline}" stroke-width="2.5"/>
    <path d="M60 290 C 130 270, 170 170, 220 130 S 290 70, 315 60" fill="none" stroke="${signal}" stroke-width="4"/>
    ${[
      [90, 280],
      [130, 250],
      [165, 200],
      [205, 150],
      [245, 115],
      [290, 85],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${raised}" stroke="${signalText}" stroke-width="2.5"/>`)
      .join('')}
    <circle cx="140" cy="140" r="8" fill="${raised}" stroke="${warm}" stroke-width="2.5"/>`,
};

const motifUri = (topic: Topic) =>
  `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360">${motifs[topic]}</svg>`,
  ).toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, props: Record<string, unknown>): Node => ({ type, props });

export interface CoverInput {
  kind: Kind;
  title: string;
  topic: Topic;
}

const template = ({ kind, title, topic }: CoverInput): Node => {
  // Título longo desce de tamanho para caber em até quatro linhas na coluna da esquerda.
  const size = title.length > 70 ? 50 : title.length > 45 ? 58 : 66;
  return el('div', {
    style: {
      width: COVER_WIDTH,
      height: COVER_HEIGHT,
      display: 'flex',
      backgroundColor: paper,
      backgroundImage: `radial-gradient(circle at 82% 18%, rgba(20,184,166,0.20), rgba(20,184,166,0) 45%), linear-gradient(${grid} 1px, transparent 1px), linear-gradient(90deg, ${grid} 1px, transparent 1px)`,
      backgroundSize: `${COVER_WIDTH}px ${COVER_HEIGHT}px, 48px 48px, 48px 48px`,
    },
    children: [
      el('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 700,
          padding: '64px 0 56px 72px',
        },
        children: [
          el('div', {
            style: {
              fontFamily: 'JetBrains Mono',
              fontSize: 22,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: signalText,
            },
            children: `${kindLabels[kind]} · ${topicLabels[topic]}`,
          }),
          el('div', {
            style: {
              fontFamily: 'Inter',
              fontWeight: 800,
              fontSize: size,
              lineHeight: 1.06,
              letterSpacing: -1.4,
              color: ink,
            },
            children: title,
          }),
          el('div', {
            style: { display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 22, color: inkMuted },
            children: [
              el('span', { children: 'samuelterra' }),
              el('span', { style: { color: signal }, children: '.dev' }),
            ],
          }),
        ],
      }),
      el('div', {
        style: { display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, paddingRight: 40 },
        children: [el('img', { src: motifUri(topic), width: 360, height: 360 })],
      }),
    ],
  });
};

export async function renderCover(input: CoverInput): Promise<Buffer> {
  const svg = await satori(template(input) as never, {
    width: COVER_WIDTH,
    height: COVER_HEIGHT,
    fonts: [
      { name: 'Inter', data: inter800, weight: 800, style: 'normal' },
      { name: 'JetBrains Mono', data: mono, weight: 400, style: 'normal' },
    ],
  });
  return Buffer.from(new Resvg(svg, { fitTo: { mode: 'width', value: COVER_OUTPUT_WIDTH } }).render().asPng());
}
