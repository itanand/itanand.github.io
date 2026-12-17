import type { APIRoute, InferGetStaticPropsType } from 'astro';
import { pages, site } from '@/data/site';
import { getLocalWriting, getWork } from '@/lib/content';
import { renderOgImage } from '@/lib/og';

export async function getStaticPaths() {
  const fixed = Object.entries(pages).map(([slug, { title }]) => ({
    slug,
    title: slug === 'home' ? site.taglines[1] : title,
  }));
  const work = (await getWork()).map(({ id, data }) => ({ slug: `work/${id}`, title: data.title }));
  const writing = (await getLocalWriting()).map(({ id, data }) => ({ slug: `writing/${id}`, title: data.title }));
  return [...fixed, ...work, ...writing].map(({ slug, title }) => ({ params: { slug }, props: { title } }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(await renderOgImage(props.title), { headers: { 'Content-Type': 'image/png' } });
