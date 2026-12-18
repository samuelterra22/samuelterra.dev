import type { APIRoute } from 'astro';
import { getReading } from '@lib/content';
import { renderCover } from '@lib/cover';
import type { Kind, Topic } from '@lib/labels';

// Uma capa automática por leitura (artigo, nota, trilha), no endereço /covers/<tipo>/<slug>.png.
export async function getStaticPaths() {
  const reading = await getReading();
  return reading.map((r) => ({
    params: { kind: r.kind, slug: r.slug },
    props: { kind: r.kind, title: r.title, topic: r.topics[0] },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { kind, title, topic } = props as { kind: Kind; title: string; topic: Topic };
  const png = await renderCover({ kind, title, topic });
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
