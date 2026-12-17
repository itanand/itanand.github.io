import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

/** Drafts are visible in the dev server only. */
const isVisible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getWork(): Promise<CollectionEntry<'work'>[]> {
  return (await getCollection('work', isVisible)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getWriting(): Promise<CollectionEntry<'writing'>[]> {
  return (await getCollection('writing', isVisible)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/** Articles that have their own page on this site. */
export async function getLocalWriting(): Promise<CollectionEntry<'writing'>[]> {
  return (await getWriting()).filter((post) => !post.data.externalUrl);
}

export async function getTalks(): Promise<CollectionEntry<'talks'>[]> {
  return (await getCollection('talks')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Current roles first, then most recently finished. */
export async function getExperience(): Promise<CollectionEntry<'experience'>[]> {
  const end = (entry: CollectionEntry<'experience'>) => entry.data.end ?? '9999-12';
  return (await getCollection('experience')).sort(
    (a, b) => end(b).localeCompare(end(a)) || b.data.start.localeCompare(a.data.start),
  );
}

export const writingUrl = (post: CollectionEntry<'writing'>) => post.data.externalUrl ?? `/writing/${post.id}/`;

export const uniqueTags = (entries: { data: { tags: string[] } }[]) =>
  [...new Set(entries.flatMap((entry) => entry.data.tags))].sort((a, b) => a.localeCompare(b));

export const readingTime = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));

export const publicFileExists = (file: string) => existsSync(join(process.cwd(), 'public', file));

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** A talk's date, shown only as precisely as it is known. */
export const formatTalkDate = (date: Date, precision: 'day' | 'month' | 'year') =>
  precision === 'year'
    ? String(date.getUTCFullYear())
    : precision === 'month'
      ? date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
      : formatDate(date);

export const formatMonth = (value: string) =>
  /^\d{4}$/.test(value)
    ? value
    : new Date(`${value}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
