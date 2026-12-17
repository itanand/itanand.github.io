import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { pages, site } from '@/data/site';
import { getWriting, writingUrl } from '@/lib/content';

export const GET: APIRoute = async (context) =>
  rss({
    title: `${site.name} (${site.handle})`,
    description: pages.writing.description,
    site: context.site ?? context.url.origin,
    items: (await getWriting()).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: writingUrl(post),
    })),
  });
