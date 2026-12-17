/**
 * Filters [data-filter-item] elements by tag chip and, where present, a search box.
 * Titles, descriptions and tags are matched in the page. Pagefind adds full-text
 * matches for articles hosted here (its index only exists after a build).
 */
interface Pagefind {
  search(query: string): Promise<{ results: { data(): Promise<{ url: string }> }[] }>;
}

const items = [...document.querySelectorAll<HTMLElement>('[data-filter-item]')];
const chips = [...document.querySelectorAll<HTMLButtonElement>('[data-filter-chips] button')];
const status = document.querySelector<HTMLElement>('[data-filter-status]');
const search = document.querySelector<HTMLInputElement>('[data-filter-search]');

let tag = '';
let fullText = new Set<string>();
let pagefind: Promise<Pagefind | null> | undefined;

function loadPagefind(): Promise<Pagefind | null> {
  const url = '/pagefind/pagefind.js';
  pagefind ??= import(/* @vite-ignore */ url).then((module: Pagefind) => module).catch(() => null);
  return pagefind;
}

function apply() {
  const query = search?.value.trim().toLowerCase() ?? '';
  let shown = 0;
  for (const item of items) {
    const tags = (item.dataset.tags ?? '').split('|');
    const matchesText =
      !query || (item.textContent ?? '').toLowerCase().includes(query) || fullText.has(item.dataset.url ?? '');
    item.hidden = !(matchesText && (!tag || tags.includes(tag)));
    if (!item.hidden) shown++;
  }
  if (status) {
    status.textContent = shown === 0 ? 'Nothing matches. Try another word or tag.' : `Showing ${shown} of ${items.length}`;
  }
}

for (const chip of chips) {
  chip.addEventListener('click', () => {
    tag = chip.dataset.tag ?? '';
    for (const other of chips) other.setAttribute('aria-pressed', String(other === chip));
    apply();
  });
}

search?.addEventListener('input', async () => {
  const query = search.value;
  fullText = new Set();
  apply();
  if (query.trim().length < 3) return;
  const engine = await loadPagefind();
  if (!engine) return;
  const { results } = await engine.search(query);
  const urls = await Promise.all(results.map(async (result) => (await result.data()).url));
  if (search.value !== query) return; // a newer search has started
  fullText = new Set(urls);
  apply();
});

export {};
