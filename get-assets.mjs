// Downloads the images from Figma into ./assets  (run once: node get-assets.mjs)
// Needs Node 18+. These Figma links expire about 7 days after 2026-12-23.
import { writeFile, mkdir } from 'node:fs/promises';
const base = 'https://www.figma.com/api/mcp/asset/4b1e52f8-0a25-4653-88f4-4fd5a8382316/';
const files = {
  'logo.png':'e00918d463abf346.png',
  'hero-bg.svg':'5b922249732f3d57.svg','icon-mobile.svg':'ec3e0ddead97b003.svg','icon-web.svg':'b5437ef77285310a.svg',
  'icon-system.svg':'e9e177012fffdcd0.svg','figma.svg':'cbdec6a9de9c423a.svg','xd.svg':'c526c3e9ec8de884.svg',
  'openai.svg':'f17aa572c3676a2c.svg','claude.svg':'94560d110340ccba.svg','framer.svg':'178f6ebd7a9e0b30.svg',
  'behance.svg':'b930dec3b42c7170.svg','whatsapp.svg':'c9ee20c8c8364e38.svg','facebook.svg':'c9af2e182aa28de9.svg',
  'mail.svg':'b5885459f3110533.svg'
};
const dir = new URL('./assets/', import.meta.url);
await mkdir(dir, { recursive: true });
let ok = 0;
for (const [name, id] of Object.entries(files)) {
  try {
    const res = await fetch(base + id);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    await writeFile(new URL(name, dir), Buffer.from(await res.arrayBuffer()));
    ok++; console.log('✓', name);
  } catch (err) { console.log('✗', name, err.message); }
}
console.log(`${ok}/${Object.keys(files).length} files downloaded`);
