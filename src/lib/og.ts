import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '@/data/site';

const fonts = ([400, 600] as const).map((weight) => ({
  name: 'Poppins',
  data: readFileSync(join(process.cwd(), `node_modules/@fontsource/poppins/files/poppins-latin-${weight}-normal.woff`)),
  weight,
  style: 'normal' as const,
}));

const box = (style: Record<string, string | number>, children?: unknown) => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

/** Renders a 1200x630 social preview image. */
export async function renderOgImage(title: string): Promise<Uint8Array<ArrayBuffer>> {
  const tree = box(
    { width: '100%', height: '100%', boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0d1117', color: '#e6edf3' },
    [
      box({ fontSize: 34, color: '#dd85ea' }, `~/${site.handle}`),
      box({ fontSize: title.length > 60 ? 54 : 70, fontWeight: 600, lineHeight: 1.2 }, title),
      box({ flexDirection: 'column' }, [
        box({ width: 120, height: 8, borderRadius: 4, marginBottom: 28, backgroundImage: 'linear-gradient(90deg, #f74c4c, #bb2acf)' }),
        box({ fontSize: 30, color: '#9da7b3' }, `${site.name}, ${site.title}`),
      ]),
    ],
  );
  // Satori accepts plain element objects, but its types ask for React nodes.
  const svg = await satori(tree as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts });
  return new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer());
}
