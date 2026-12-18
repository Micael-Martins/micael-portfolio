import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium, webkit } from 'playwright';

const engine = process.env.BROWSER === 'webkit' ? webkit : chromium;
const base = new URL('/previa?iphone=1', process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3000');
let browser;

before(async () => {
  browser = await engine.launch();
});
after(async () => {
  await browser?.close();
});

async function visit(t, viewport, options = {}) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce', ...options });
  t.after(() => context.close());
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const requests = [];
  page.on('request', request => requests.push(new URL(request.url()).pathname));
  return { page, requests };
}

const mobile = { width: 393, height: 852 };
const desktop = { width: 1440, height: 900 };
const project = '.phone-dialog[open][data-phase="project"]';
const link = page => page.getByRole('link', { name: 'Abrir Flipp!', exact: true });

async function settleAtHome(page) {
  await page.locator('#projetos.phone-work').evaluate(el => {
    const bottom = el.getBoundingClientRect().bottom + scrollY;
    window.scrollTo({ top: bottom - innerHeight, behavior: 'instant' });
  });
}

test('mobile uses HTML, preserves focus and scroll, and supports history', async t => {
  const { page, requests } = await visit(t, mobile, { hasTouch: true, isMobile: true });
  const scripts = [];
  page.on('response', response => {
    if (response.request().resourceType() === 'script') scripts.push(response.text().catch(() => ''));
  });
  await page.goto(base.href + '#projetos');
  await settleAtHome(page);
  const app = link(page);
  const box = await app.boundingBox();
  assert.ok(box && box.width >= 44 && box.height >= 44);
  await app.focus();
  const initialY = await page.evaluate(() => scrollY);
  await app.press('Enter');
  await page.waitForSelector(project);
  assert.equal(new URL(page.url()).hash, '#app-flipp');
  await page.keyboard.press('Escape');
  await page.waitForSelector('.phone-dialog[open]', { state: 'hidden' });
  assert.equal(await app.evaluate(el => el === document.activeElement), true);
  assert.ok(Math.abs(await page.evaluate(() => scrollY) - initialY) <= 2);
  await page.goForward();
  await page.waitForSelector(project);
  await page.goBack();
  await page.waitForSelector('.phone-dialog[open]', { state: 'hidden' });
  assert.equal(await page.locator('.phone-canvas').count(), 0);
  assert.deepEqual(requests.filter(path => /\.(?:glb|gltf|ktx2)$|phone-scene/i.test(path)), []);
  assert.ok((await Promise.all(scripts)).every(script => !/WebGLRenderer: (?:Error|A WebGL)/.test(script)));
});

test('direct link opens the project and returns to the apps after resizing', async t => {
  const { page } = await visit(t, mobile);
  await page.goto(base.href + '#app-flipp');
  await page.waitForSelector(project);
  await page.setViewportSize({ width: 715, height: 393 });
  await page.locator('.flipp-controls').getByRole('button', { name: 'Projetos', exact: true }).click();
  await page.waitForSelector('.phone-dialog[open]', { state: 'hidden' });
  assert.equal(new URL(page.url()).hash, '#projetos');
  assert.equal(await link(page).evaluate(el => el === document.activeElement), true);
});

test('desktop can still open Flipp! when the model fails', async t => {
  const { page } = await visit(t, desktop);
  let sawFailure;
  const failed = new Promise(resolve => { sawFailure = resolve; });
  await page.route('**/device.glb', route => {
    sawFailure();
    return route.abort('failed');
  });
  await page.goto(base.href + '#projetos');
  await settleAtHome(page);
  const supports3d = await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'));
  if (supports3d) await Promise.race([failed, new Promise((_, reject) => {
    const limit = setTimeout(() => reject(Error('Desktop did not request the model')), 12000);
    limit.unref();
  })]);
  await page.waitForSelector('.phone-fallback:not([hidden])');
  await link(page).click();
  await page.waitForSelector(project);
  await page.locator('.flipp-controls').getByRole('button', { name: 'Projetos', exact: true }).click();
  await page.waitForSelector('.phone-dialog[open]', { state: 'hidden' });
  // A browser without WebGL can take the same fallback before requesting the file.
  t.diagnostic(supports3d ? 'GLB request intercepted' : '2D home active before a GLB request');
});

test('desktop frames the home after the turn and animates back to the icon', async t => {
  const { page } = await visit(t, desktop, { reducedMotion: 'no-preference' });
  await page.goto(base.href + '#projetos');
  if (!(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2')))) {
    t.skip('Renderer unavailable in this browser');
    return;
  }
  await settleAtHome(page);
  await page.waitForSelector('.phone-canvas:visible', { timeout: 25000 });
  const app = link(page);
  await app.click();
  await page.waitForSelector('.phone-dialog[open][data-phase="opening"]');
  await page.waitForSelector(project);
  await page.locator('.flipp-controls').getByRole('button', { name: 'Projetos', exact: true }).click();
  await page.waitForSelector('.phone-dialog[open][data-phase="closing"]');
  await page.waitForSelector('.phone-dialog[open]', { state: 'hidden' });
  assert.equal(await app.evaluate(el => el === document.activeElement), true);
});
