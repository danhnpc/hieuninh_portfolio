// Builds small WebP derivatives of the heavy originals (read-only on the media folder).
// Output stays inside this project: src/assets/thumbs/*.webp
// Run: npm run thumbs   (already run once; outputs are checked in to the folder)
import sharp from 'sharp';
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const MEDIA = path.resolve(here, '../../../../Editable Portfolio Website_files');
const OUT = path.resolve(here, '../src/assets/thumbs');
await mkdir(OUT, { recursive: true });

const jobs = [];
const pad = (n) => String(n).padStart(2, '0');
const add = (src, out, width, q = 78) => jobs.push({ src, out, width, q });

// Archive/card thumbnails (all 14 catalogue entries) and hero tier for the 3 built projects
const THUMBS = {
  'afk-forever': 'Themenail/afk_forever.png',
  'cupid': 'Themenail/Cupid.jpg',
  'tu-tu-final-animation': 'Themenail/tutu.png',
  'heoro': 'Heoro/1.jpg',
  'ai-generated-art-1': 'Themenail/ai-project-1.png',
  'neopets-faeries-fragments': 'Themenail/neopets.jpg',
  'call-of-duty': 'Themenail/cod.jpg',
  'horse-racing-solitaire': 'Themenail/horse.jpg',
  'pmsg': 'Themenail/pmsg.png',
  'wedding-days': 'Wedding/1.jpg',
  'bay-preschool': 'Themenail/baypreschool.jpg',
  'shegan': 'Themenail/shegan.png',
  'photo-project-1': 'Themenail/photo-1.jpg',
  'kien-tre': 'Themenail/KienTre.JPG',
};
for (const [slug, src] of Object.entries(THUMBS)) add(src, `card-${slug}`, 800, 76);
for (const slug of ['afk-forever', 'heoro', 'ai-generated-art-1']) add(THUMBS[slug], `hero-${slug}`, 1600, 80);

for (let i = 1; i <= 49; i++) { add(`AFK/${i}.png`, `afk-t-${pad(i)}`, 360, 72); add(`AFK/${i}.png`, `afk-v-${pad(i)}`, 1600, 78); }
for (let i = 1; i <= 15; i++) add(`Heoro/${i}.jpg`, `heoro-t-${pad(i)}`, 480, 74);
for (let i = 1; i <= 11; i++) { add(`AI/1/${i}.png`, `ai-t-${pad(i)}`, 360, 72); add(`AI/1/${i}.png`, `ai-v-${pad(i)}`, 1200, 80); }
// Avatar tiers for the reveal plate
add('icon/avatar.jpg', 'avatar-960', 960, 82);

let bytes = 0;
for (const j of jobs) {
  const file = path.join(OUT, `${j.out}.webp`);
  const info = await sharp(path.join(MEDIA, j.src), { limitInputPixels: false }).rotate().resize({ width: j.width, withoutEnlargement: true }).webp({ quality: j.q }).toFile(file);
  bytes += info.size;
}
console.log(`${jobs.length} files, ${(bytes / 1e6).toFixed(1)} MB total in ${OUT}`);
