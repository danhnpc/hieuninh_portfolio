import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';

const base = new URL(process.env.PORTFOLIO_PREVIEW ?? 'http://127.0.0.1:4321/');
const evidence = fileURLToPath(new URL('../../../docs/planning/portfolio-v3/evidence/', import.meta.url));
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const executablePath = process.env.PLAYWRIGHT_EXECUTABLE ?? (existsSync(edge) ? edge : undefined);
const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };
const homepage = new URL('concept-02/', base).href;
const archive = new URL('work/', homepage).href;
const film = '[data-intro] video';
mkdirSync(evidence, { recursive: true });

async function capture(page, name, fullPage = false) {
  await page.evaluate(async (allImages) => {
    await document.fonts.ready;
    if (!allImages) return;
    await Promise.all(Array.from(document.images, async (image) => {
      image.loading = 'eager';
      await image.decode();
    }));
  }, fullPage);
  await page.screenshot({ path: join(evidence, `typographic-${name}.jpg`), quality: 86, fullPage });
}

async function open(page, address) {
  assert.equal((await page.goto(address, { waitUntil: 'domcontentloaded' })).status(), 200);
}

async function checkAxe(page, name) {
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  assert.deepEqual(result.violations.map((violation) => violation.id), [], name);
}

async function playing(page) {
  await page.waitForFunction((selector) => {
    const video = document.querySelector(selector);
    return video?.videoWidth === 3840 && !video.paused && video.currentTime > 0;
  }, film);
}

async function scroll(page, y) {
  await page.evaluate((position) => scrollTo(0, position), y);
  await page.waitForTimeout(150);
}

const browser = await chromium.launch({ executablePath, args: ['--enable-unsafe-swiftshader'] });
try {
  const context = await browser.newContext({ viewport: desktop });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', (response) => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await open(page, base.href);
  assert.equal(await page.locator('main a[href$="/concept-01/"]').count(), 1);
  assert.equal(await page.locator('main a[href$="/concept-02/"]').count(), 1);
  await open(page, homepage);
  await playing(page);
  assert.equal(await page.locator(film).evaluate((element) => element.muted), true);
  await page.locator(film).evaluate((element) => { element.currentTime = Math.min(5, element.duration / 2); });
  await page.waitForTimeout(300);
  await capture(page, 'intro');
  await checkAxe(page, 'Intro');

  await page.getByRole('link', { name: 'Skip Intro' }).click();
  await page.locator('[data-type-rendered]').waitFor();
  const identity = await page.locator('#identity').evaluate((node) => node.offsetTop);
  await scroll(page, identity + 435);
  const before = await page.locator('[data-type-canvas] canvas').screenshot();
  const title = page.locator('#tg-name span').last();
  assert.ok(Number(await title.evaluate((element) => getComputedStyle(element).opacity)) > .8);
  await capture(page, 'identity');
  await scroll(page, identity + 25);
  assert.ok(Number(await title.evaluate((element) => getComputedStyle(element).opacity)) < .2);
  assert.notDeepEqual(await page.locator('[data-type-canvas] canvas').screenshot(), before);
  await scroll(page, identity + 475);
  const design = page.locator('[data-type-marker="design"]');
  await design.locator('summary').focus();
  await page.keyboard.press('Enter');
  assert.ok(await design.evaluate((note) => note.open));
  await capture(page, 'callout');
  await checkAxe(page, 'Identity with callout');
  await design.locator('summary').focus();
  await page.keyboard.press('Escape');
  assert.equal(await design.evaluate((note) => note.open), false);

  await open(page, archive);
  await capture(page, 'archive', true);
  await checkAxe(page, 'Archive');
  for (const slug of ['cupid', 'neopets-faeries-fragments', 'afk-forever']) {
    await open(page, new URL(slug + '/', archive).href);
    await capture(page, `detail-${slug}`, true);
    await checkAxe(page, slug);
    const project = page.locator('.project-film video');
    if (await project.count()) {
      await project.evaluate(async (video) => { video.muted = true; await video.play(); });
      assert.ok(await project.evaluate((video) => video.videoWidth > 0));
    }
  }
  assert.deepEqual(errors, []);
  await context.close();

  const phone = await browser.newContext({ viewport: mobile, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const touch = await phone.newPage();
  await open(touch, homepage + '#identity');
  await touch.locator('[data-type-rendered]').waitFor();
  await capture(touch, 'mobile');
  const ai = touch.locator('[data-type-marker="ai"]');
  await ai.locator('summary').tap();
  assert.ok(await ai.evaluate((note) => note.open));
  await capture(touch, 'mobile-callout');
  await checkAxe(touch, 'Mobile callout');
  await phone.close();

  const still = await browser.newContext({ viewport: desktop, reducedMotion: 'reduce' });
  const reduced = await still.newPage();
  await open(reduced, homepage);
  await reduced.getByRole('button', { name: 'Play Film' }).waitFor();
  assert.equal(await reduced.locator(film).getAttribute('src'), null);
  await reduced.getByRole('link', { name: 'Skip Intro' }).click();
  assert.equal(await reduced.locator('canvas').count(), 0);
  await capture(reduced, 'full-page', true);
  await still.close();

  const fallback = await browser.newContext({ viewport: { width: 320, height: 800 } });
  await fallback.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (id, ...options) {
      if (id.startsWith('webgl')) return null;
      return original.call(this, id, ...options);
    };
  });
  const noGl = await fallback.newPage();
  await open(noGl, homepage + '?field=design#identity');
  await noGl.locator('[data-type-fallback]').waitFor();
  assert.ok(await noGl.getByText('H', { exact: true }).filter({ visible: true }).count());
  assert.ok(await noGl.locator('[data-type-marker="design"]').evaluate((note) => note.open));
  assert.ok(await noGl.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await capture(noGl, 'fallback');
  await fallback.close();

  const blocked = await browser.newContext({ viewport: desktop });
  await blocked.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    let denied = false;
    HTMLMediaElement.prototype.play = function () {
      if (!denied && this.closest('[data-intro]')) {
        denied = true;
        return Promise.reject(new DOMException('Autoplay blocked', 'NotAllowedError'));
      }
      return play.call(this);
    };
  });
  const retry = await blocked.newPage();
  await open(retry, homepage);
  await retry.getByText('Press Play Film to start the opening.').waitFor();
  await retry.getByRole('button', { name: 'Play Film' }).click();
  await playing(retry);
  await blocked.close();

  const missing = await browser.newPage({ viewport: mobile });
  await missing.route('**/map_effect.mp4', (route) => route.fulfill({ status: 404 }));
  await open(missing, homepage);
  await missing.getByText('The opening film is unavailable. Skip to the portfolio.').waitFor();
  await missing.getByRole('link', { name: 'Skip Intro' }).click();
  assert.equal(new URL(missing.url()).hash, '#identity');
  await missing.close();

  const htmlOnly = await browser.newPage({ javaScriptEnabled: false });
  await open(htmlOnly, homepage);
  await htmlOnly.getByRole('link', { name: 'Skip Intro' }).click();
  await htmlOnly.locator('[data-type-marker="design"] summary').click();
  assert.equal((await htmlOnly.locator('[data-type-marker="design"]').getAttribute('open')), '');
  await htmlOnly.locator('[data-type-marker="design"] a').click();
  assert.ok(htmlOnly.url().endsWith('/work/afk-forever/'));
  await htmlOnly.close();

  if (process.argv.includes('--record')) {
    const record = async (name, action) => {
      const recording = await browser.newContext({ viewport: desktop, recordVideo: { dir: evidence, size: { width: 1152, height: 720 } } });
      const shot = await recording.newPage();
      const video = shot.video();
      try { await action(shot); }
      finally { await recording.close(); }
      await video.saveAs(join(evidence, `typographic-${name}.webm`));
      await video.delete();
    };
    await record('intro-to-identity', async (shot) => {
      await open(shot, homepage);
      await playing(shot);
      await shot.locator(film).evaluate((element) => { element.currentTime = element.duration - 2.7; });
      await shot.waitForFunction(() => scrollY >= innerHeight * .7);
      const top = await shot.locator('#identity').evaluate((node) => node.offsetTop);
      await scroll(shot, top + 470);
      await shot.waitForTimeout(900);
    });
    await record('scroll-interaction', async (shot) => {
      await open(shot, homepage);
      const top = await shot.locator('#identity').evaluate((node) => node.offsetTop);
      await scroll(shot, top + 22);
      await shot.locator('[data-type-rendered]').waitFor();
      for (const step of [90, 185, 295, 420, 495, 320, 145, 450]) {
        await shot.evaluate((position) => scrollTo({ top: position, behavior: 'smooth' }), top + step);
        await shot.waitForTimeout(320);
      }
      await shot.locator('[data-type-marker="design"] summary').click();
      await shot.waitForTimeout(800);
    });
  }
  console.log('Typographic Gravity desktop/mobile, seven axe states, intro and failure paths, reverse scroll, project media, no-JS and WebGL fallback passed.');
} finally {
  await browser.close();
}
