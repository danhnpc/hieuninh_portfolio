import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const evidence = join(root, 'docs/planning/portfolio-v3/evidence');
const executablePath = process.env.PLAYWRIGHT_EXECUTABLE ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = await chromium.launch({ executablePath, args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

if (process.argv.includes('--references')) {
  const references = [
    ['apple', 'https://www.apple.com/apple-vision-pro/', 'Take a closer look.'],
    ['nasa', 'https://eyes.nasa.gov/apps/solar-system/#/home', ''],
    ['cleveland', 'https://www.clevelandart.org/art/1958.470', 'Helmet Head'],
  ];
  for (const [name, url, heading] of references) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 22000 });
      if (heading) await page.getByRole('heading', { name: heading, exact: true }).first().scrollIntoViewIfNeeded({ timeout: 8000 });
      if (name === 'nasa') {
        await page.waitForSelector('canvas', { timeout: 16000 });
        const earth = page.getByText('Earth', { exact: true }).filter({ visible: true }).first();
        if (await earth.count()) await earth.click();
      }
      await page.waitForTimeout(1500);
      await page.screenshot({ path: join(evidence, `reference-${name}.jpg`), quality: 82 });
      console.log(`${name}: ${page.url()} ${await page.title()}`);
    } catch (error) {
      console.log(`${name}: ${String(error)}`);
    }
  }
} else {
  const sources = ['map_effect.mp4', 'cupid.mp4', 'ARK.mp4', 'heoro.mp4'];
  const sourceDir = join(root, 'Editable Portfolio Website_files/Video');
  const server = createServer(async (request, response) => {
    const name = decodeURIComponent(request.url.slice(1));
    if (!sources.includes(name)) {
      response.writeHead(200, { 'Content-Type': 'text/html' });
      response.end('<title>Source media review</title><body style="margin:0;background:#181818"><video muted playsinline style="display:block;width:100vw;height:100vh;object-fit:contain"></video>');
      return;
    }
    const path = resolve(sourceDir, name);
    const { size } = await stat(path);
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? '');
    const start = Number(range?.[1] ?? 0);
    const end = Math.min(Number(range?.[2] || size - 1), size - 1);
    response.writeHead(range ? 206 : 200, {
      'Content-Type': 'video/mp4',
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      ...(range ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
    });
    createReadStream(path, { start, end }).pipe(response);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  try {
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    for (const name of sources) {
      const result = await page.locator('video').evaluate(async (video, name) => {
        if (!(video instanceof HTMLVideoElement)) throw new Error('The media review needs a video element.');
        const frame = new Promise((done, reject) => {
          video.onloadeddata = done;
          video.onerror = reject;
        });
        video.src = `/${name}`;
        await frame;
        await video.play();
        video.pause();
        const seek = new Promise((done) => { video.onseeked = done; });
        video.currentTime = Math.min(video.duration * 0.35, 12);
        await seek;
        return { name, duration: video.duration, width: video.videoWidth, height: video.videoHeight, time: video.currentTime };
      }, name);
      console.log(JSON.stringify(result));
      await page.screenshot({ path: join(evidence, `v1-${name.replace('.mp4', '')}.jpg`), quality: 78 });
    }
  } finally {
    server.close();
  }
}
await browser.close();
