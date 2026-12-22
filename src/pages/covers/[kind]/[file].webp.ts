import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getReading } from '@lib/content';
import { renderCover, COVER_OUTPUT_WIDTH } from '@lib/cover';
import type { Kind, Topic } from '@lib/labels';

// Versão WebP da capa automática para os cards: /covers/<tipo>/<slug>.webp (960px) e
// /covers/<tipo>/<slug>-480.webp. O PNG continua sendo a imagem de compartilhamento.
// A capa do primeiro card é o maior elemento da tela no celular; em PNG ela passava do limite de LCP.
const SMALL = 480;

export async function getStaticPaths() {
  const reading = await getReading();
  return reading.flatMap((r) =>
    [r.slug, `${r.slug}-${SMALL}`].map((file) => ({
      params: { kind: r.kind, file },
      props: { kind: r.kind, title: r.title, topic: r.topics[0], width: file.endsWith(`-${SMALL}`) ? SMALL : COVER_OUTPUT_WIDTH },
    })),
  );
}

export const GET: APIRoute = async ({ props }) => {
  const { kind, title, topic, width } = props as { kind: Kind; title: string; topic: Topic; width: number };
  const png = await renderCover({ kind, title, topic });
  const webp = await sharp(png).resize({ width }).webp({ quality: 80 }).toBuffer();
  return new Response(new Uint8Array(webp), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
