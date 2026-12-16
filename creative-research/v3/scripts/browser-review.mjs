import assert from 'node:assert/strict';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';

const base = new URL(process.env.PORTFOLIO_PREVIEW ?? 'http://127.0.0.1:4321/');
const evidence = fileURLToPath(new URL('../../../docs/planning/portfolio-v3/evidence/', import.meta.url));
const desktop = { width: 1440, height: 900 };
const phone = { width: 390, height: 844 };
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const executablePath = process.env.PLAYWRIGHT_EXECUTABLE ?? (existsSync(edge) ? edge : undefined);
const browser = await chromium.launch({ executablePath, args: ['--enable-unsafe-swiftshader'] });
const home = new URL('concept-01/', base).href;
const archive = new URL('work/', home).href;
const projectSlugs = ['cupid', 'neopets-faeries-fragments', 'afk-forever'];
const film = 'video[data-source]';
const title = 'Ninh Phan Quang Hiếu';
const selector = { stage: '[data-identity-stage]', webgl: '[data-sculpture-ready]', fallback: '[data-sculpture-fallback]' };
mkdirSync(evidence, { recursive: true });

async function screenshot(page, name, fullPage = false) {
  await page.evaluate(() => document.fonts.ready);
  if (fullPage) {
    await page.evaluate(async () => {
      scrollTo(0, 0);
      const images = Array.from(document.images);
      for (const image of images) image.loading = 'eager';
      await Promise.all(images.map((image) => image.decode()));
    });
  }
  await page.screenshot({ path: join(evidence, `sculptural-${name}.jpg`), quality: 88, fullPage, animations: 'disabled' });
}

async function noOverflow(page) {
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: innerWidth }));
  assert(dimensions.width <= dimensions.viewport, `Horizontal overflow ${JSON.stringify(dimensions)}`);
}

async function accessible(page, name) {
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const violations = audit.violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`);
  assert.deepEqual(violations, [], name);
  console.log(`axe ${name}: ${audit.passes.length} rules passed`);
}

async function openHome(page) {
  await page.goto(home, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-motion-ready]').waitFor({ state: 'attached' }).catch(() => {});
}

async function assertPlaying(page, expected = film) {
  await page.waitForFunction((name) => {
    const video = document.querySelector(name);
    return video instanceof HTMLVideoElement && !video.paused && video.currentTime > 0 && video.videoWidth > 0;
  }, expected);
}

async function seek(page, time) {
  await page.locator(film).evaluate(async (video, value) => {
    if (!(video instanceof HTMLVideoElement)) throw new Error('Intro video missing.');
    const done = new Promise((resolve) => video.addEventListener('seeked', resolve, { once: true }));
    video.currentTime = value < 0 ? video.duration + value : value;
    await done;
  }, time);
}

async function scroll(page, position) {
  await page.evaluate((next) => scrollTo(0, next), position);
  await page.waitForTimeout(170);
}

async function settleIdentity(page) {
  await page.getByRole('link', { name: 'Skip Intro' }).click();
  await page.waitForFunction(() => scrollY >= innerHeight - 2);
  await page.waitForFunction(() => Math.abs(document.querySelector('[data-identity]').getBoundingClientRect().top) < 3);
  await page.waitForTimeout(300);
  await scroll(page, await page.evaluate(() => innerHeight + Math.max(430, innerHeight * .72) * .79));
  await page.locator(selector.webgl).waitFor();
}

async function verifyHandoff(page) {
  await page.goto(home);
  await assertPlaying(page);
  await seek(page, -3.2);
  await page.waitForFunction(() => scrollY >= innerHeight - 2);
}

async function record(name, run) {
  const context = await browser.newContext({ viewport: desktop, recordVideo: { dir: evidence, size: { width: 1152, height: 720 } } });
  const page = await context.newPage();
  const recording = page.video();
  try {
    await run(page);
  } finally {
    await context.close();
  }
  await recording.saveAs(join(evidence, `sculptural-${name}.webm`));
  await recording.delete();
}

try {
  console.log(`Chromium ${browser.version()} at ${base}`);
  const context = await browser.newContext({ viewport: desktop });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });

  await page.goto(base.href);
  assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), 'Portfolio Studies');
  await screenshot(page, 'concept-index');
  await page.getByRole('link', { name: 'Open Concept' }).click();
  await assertPlaying(page);
  const metadata = await page.locator(film).evaluate((video) => ({
    width: video.videoWidth,
    height: video.videoHeight,
    duration: video.duration,
    muted: video.muted,
  }));
  assert.deepEqual(metadata, { width: 3840, height: 2160, duration: 16.224542, muted: true });
  await page.getByRole('button', { name: 'Unmute', exact: true }).click();
  assert.equal(await page.locator(film).evaluate((video) => video.muted), false);
  await page.getByRole('button', { name: 'Mute', exact: true }).click();
  await page.getByRole('button', { name: 'Pause Film' }).click();
  assert.equal(await page.locator(film).evaluate((video) => video.paused), true);
  await page.getByRole('button', { name: 'Play Film' }).click();
  await assertPlaying(page);
  assert.equal(await page.locator(film).evaluate((video) => video.muted), false);
  await page.getByRole('button', { name: 'Mute', exact: true }).click();
  await seek(page, 5.68);
  await screenshot(page, 'intro');
  await scroll(page, 245);
  const fade = await page.locator(film).evaluate((video) => ({ volume: video.volume, opacity: getComputedStyle(video.parentElement).opacity }));
  assert(fade.volume < .8 && fade.volume > .6);
  assert(Number(fade.opacity) < .8 && Number(fade.opacity) > .6);
  await scroll(page, 0);
  await settleIdentity(page);
  assert.equal(await page.locator(film).evaluate((video) => video.paused), true);
  assert.equal(await page.getByRole('heading', { level: 1 }).innerText(), title.replace(' Quang', '\nQuang'));
  await noOverflow(page);
  await screenshot(page, 'identity');
  await accessible(page, 'identity');

  await scroll(page, 930);
  const reversed = await page.locator(selector.stage).evaluate((stage) => +getComputedStyle(stage).getPropertyValue('--name-opacity'));
  assert(reversed < .2, `Upward scroll reversed the reveal (observed ${reversed})`);
  await scroll(page, 1412);
  assert.equal(await page.locator(selector.stage).evaluate((stage) => +getComputedStyle(stage).getPropertyValue('--name-opacity')), 1);
  const sculptureClip = { x: 640, y: 168, width: 410, height: 560 };
  await page.mouse.move(480, 410);
  await page.waitForTimeout(100);
  const leftFrame = await page.screenshot({ clip: sculptureClip });
  await page.mouse.move(1010, 430);
  await page.waitForTimeout(100);
  const rightFrame = await page.screenshot({ clip: sculptureClip });
  assert(!leftFrame.equals(rightFrame), 'Fine pointer changes the rendered frame');
  const design = page.getByRole('button', { name: 'Design', exact: true });
  await page.getByRole('navigation', { name: 'Portfolio navigation' }).getByRole('link', { name: 'Archive', exact: true }).focus();
  await page.keyboard.press('Tab');
  assert.equal(await design.evaluate((button) => document.activeElement === button), true);
  assert.notEqual(await design.evaluate((button) => getComputedStyle(button).outlineStyle), 'none');
  await page.keyboard.press('Enter');
  assert.equal(await design.getAttribute('aria-expanded'), 'true');
  assert(new URL(page.url()).searchParams.get('point') === 'design');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim().replace(/\s+/g, ' ')), 'AFK FOREVER ↗');
  await screenshot(page, 'callout');
  await accessible(page, 'active callout');
  await page.keyboard.press('Escape');
  assert.equal(await design.getAttribute('aria-expanded'), 'false');
  assert.equal(await design.evaluate((button) => document.activeElement === button), true);
  await page.getByRole('button', { name: 'AI', exact: true }).click();
  await page.getByRole('button', { name: 'Close AI note' }).click();
  assert.equal(await page.getByRole('button', { name: 'AI', exact: true }).getAttribute('aria-expanded'), 'false');

  await page.getByRole('link', { name: 'Selected Work' }).first().click();
  assert.equal(new URL(page.url()).hash, '#selected-work');
  assert.equal(await page.locator('[data-work-card]').count(), 3);
  await page.getByRole('link', { name: 'View Archive' }).click();
  assert.equal(page.url(), archive);
  const linkTargets = await page.locator('[data-work-card] > a').evaluateAll((links) => links.map((link) => link.href));
  assert.deepEqual(linkTargets, projectSlugs.map((slug) => new URL(`${slug}/`, archive).href));
  await screenshot(page, 'archive', true);
  await accessible(page, 'archive');
  for (const [index, slug] of projectSlugs.entries()) {
    assert.equal((await page.goto(linkTargets[index])).status(), 200);
    await noOverflow(page);
    const next = page.getByRole('navigation', { name: 'Next project' }).getByRole('link');
    assert.equal(await next.getAttribute('href'), new URL(`${projectSlugs[(index + 1) % 3]}/`, archive).pathname);
    await page.locator('.detail__artwork').scrollIntoViewIfNeeded();
    const art = page.locator('.detail__artwork img');
    assert.equal(await art.count(), slug === 'neopets-faeries-fragments' ? 2 : 3);
    await page.waitForFunction(() => Array.from(document.querySelectorAll('.detail__artwork img')).every((image) => image.complete && image.naturalWidth));
    const projectFilm = page.locator('.project-film video');
    if (await projectFilm.count()) {
      await projectFilm.evaluate((video) => video.play());
      await assertPlaying(page, '.project-film video');
      await projectFilm.evaluate((video) => {
        if (!(video instanceof HTMLVideoElement)) throw new Error('Project film missing.');
        video.pause();
        video.currentTime = 0;
      });
    }
    await scroll(page, 0);
    await screenshot(page, `detail-${slug}`, true);
    await accessible(page, slug);
  }
  assert.deepEqual(errors, [], 'Clean desktop console and response status');
  await context.close();
  console.log('Desktop: video controls, fade, early skip, reversible scene, keyboard callouts, all project media and routes');

  const mobile = await browser.newContext({ viewport: phone, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const mobilePage = await mobile.newPage();
  await openHome(mobilePage);
  await assertPlaying(mobilePage);
  await mobilePage.getByRole('link', { name: 'Skip Intro' }).tap();
  await mobilePage.locator(selector.webgl).waitFor();
  await mobilePage.waitForFunction(() => scrollY >= innerHeight - 2);
  await mobilePage.waitForTimeout(450);
  await screenshot(mobilePage, 'mobile');
  await mobilePage.getByRole('button', { name: 'Video Editing', exact: true }).tap();
  assert.equal(await mobilePage.getByRole('button', { name: 'Video Editing', exact: true }).getAttribute('aria-expanded'), 'true');
  await scroll(mobilePage, Math.round(phone.height * 1.13));
  await screenshot(mobilePage, 'mobile-callout');
  await noOverflow(mobilePage);
  await accessible(mobilePage, 'mobile');
  await mobilePage.setViewportSize({ width: 320, height: 700 });
  for (const path of [home, archive, ...linkTargets]) {
    await mobilePage.goto(path);
    await noOverflow(mobilePage);
  }
  await mobile.close();
  console.log('Mobile: 390px touch, active disclosure and WebGL, plus 320px routes without horizontal overflow');

  const reduced = await browser.newContext({ viewport: desktop, reducedMotion: 'reduce' });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(home);
  const reducedPlay = reducedPage.getByRole('button', { name: 'Play Film' });
  await reducedPlay.waitFor();
  assert.equal(await reducedPage.locator(film).getAttribute('src'), null);
  assert.equal(await reducedPage.locator('[data-motion-ready]').count(), 0);
  await reducedPage.getByRole('link', { name: 'Skip Intro' }).click();
  await reducedPage.locator(selector.webgl).waitFor();
  await screenshot(reducedPage, 'full-page', true);
  await accessible(reducedPage, 'reduced motion opening and identity');
  await reducedPlay.click();
  await assertPlaying(reducedPage);
  await reduced.close();

  const noWebGL = await browser.newContext({ viewport: desktop });
  await noWebGL.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...settings) {
      return kind === 'webgl2' ? null : getContext.call(this, kind, ...settings);
    };
  });
  const fallbackPage = await noWebGL.newPage();
  await fallbackPage.goto(`${home}?point=ai#identity`);
  await fallbackPage.locator(selector.fallback).waitFor();
  assert.equal(await fallbackPage.locator(film).getAttribute('src'), null);
  assert.equal(await fallbackPage.getByRole('button', { name: 'AI', exact: true }).getAttribute('aria-expanded'), 'true');
  await screenshot(fallbackPage, 'webgl-fallback');
  await noWebGL.close();

  const contextLoss = await browser.newContext({ viewport: desktop });
  const lossPage = await contextLoss.newPage();
  await lossPage.goto(`${home}#identity`);
  await lossPage.locator(selector.webgl).waitFor();
  await lossPage.locator('[data-sculpture-canvas] canvas').evaluate((canvas) => canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await lossPage.locator(selector.fallback).waitFor();
  assert.equal(await lossPage.locator('[data-sculpture-canvas] canvas').count(), 0);
  await contextLoss.close();
  console.log('Fallbacks: reduced-motion manual play, direct link with unavailable WebGL, WebGL context loss');

  const blocked = await browser.newContext({ viewport: desktop });
  await blocked.addInitScript(() => {
    const play = HTMLMediaElement.prototype.play;
    let denied = false;
    HTMLMediaElement.prototype.play = function () {
      if (this.hasAttribute('data-source') && !denied) {
        denied = true;
        return Promise.reject(new DOMException('Simulated autoplay policy', 'NotAllowedError'));
      }
      return play.call(this);
    };
  });
  const blockedPage = await blocked.newPage();
  await blockedPage.goto(home);
  await blockedPage.getByText('Press Play Film to start the opening.').waitFor();
  await blockedPage.getByRole('button', { name: 'Play Film' }).click();
  await assertPlaying(blockedPage);
  await blocked.close();

  const failed = await browser.newContext({ viewport: desktop });
  await failed.route('**/map_effect.mp4', (route) => route.fulfill({ status: 404, body: 'Unavailable for test' }));
  const failurePage = await failed.newPage();
  await failurePage.goto(home);
  await failurePage.getByText('The opening film is unavailable. Skip to the portfolio.').waitFor();
  await failurePage.getByRole('link', { name: 'Skip Intro' }).click();
  await failurePage.waitForFunction(() => scrollY >= innerHeight - 2);
  await failed.close();

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: desktop });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(home);
  await noJsPage.getByRole('link', { name: 'Skip Intro' }).click();
  assert.equal(new URL(noJsPage.url()).hash, '#identity');
  await noJsPage.getByText('Character studies and illustrated layouts', { exact: false }).waitFor();
  await noJsPage.getByRole('link', { name: 'View Archive' }).click();
  assert.equal(noJsPage.url(), archive);
  await noJs.close();
  console.log('Opening fallbacks: blocked autoplay retry, missing media Skip Intro, and no-JavaScript navigation');

  const interrupted = await browser.newPage({ viewport: desktop });
  await interrupted.goto(home);
  await assertPlaying(interrupted);
  await seek(interrupted, -.6);
  await interrupted.keyboard.press('ArrowLeft');
  await interrupted.waitForFunction(() => document.querySelector('video').ended);
  assert.equal(await interrupted.evaluate(() => scrollY), 0);
  await interrupted.close();

  if (!process.argv.includes('--no-recordings')) {
    await record('intro-to-identity', async (videoPage) => {
      await verifyHandoff(videoPage);
      await videoPage.waitForTimeout(400);
      await videoPage.mouse.wheel(0, 500);
      await videoPage.locator(selector.webgl).waitFor();
      await videoPage.waitForTimeout(850);
    });
    await record('scroll-interaction', async (videoPage) => {
      await videoPage.goto(home);
      await videoPage.getByRole('link', { name: 'Skip Intro' }).click();
      await videoPage.waitForFunction(() => scrollY >= innerHeight - 2);
      for (const movement of [125, 140, 180, 120, -190, 220]) {
        await videoPage.mouse.wheel(0, movement);
        await videoPage.waitForTimeout(340);
      }
      await videoPage.getByRole('button', { name: 'Design', exact: true }).click();
      await videoPage.mouse.move(1040, 410, { steps: 12 });
      await videoPage.waitForTimeout(650);
      await videoPage.mouse.wheel(0, 640);
      await videoPage.waitForTimeout(800);
    });
  } else {
    const endPage = await browser.newPage({ viewport: desktop });
    await verifyHandoff(endPage);
    await endPage.close();
  }
  console.log('Interaction guard and idle first-playthrough end handoff passed.');
} finally {
  await browser.close();
}
