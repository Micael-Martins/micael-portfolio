import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium, webkit } from 'playwright';

const engine = process.env.BROWSER === 'webkit' ? webkit : chromium;
const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3005';
let browser;
before(async () => { browser = await engine.launch(); });
after(async () => { await browser?.close(); });

async function visit(t, { path = '/previa', hash = '#projetos', ...options } = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, ...options });
  t.after(() => page.close());
  page.setDefaultTimeout(15000);
  await page.addInitScript(() => sessionStorage.setItem('previa-orbe-v1', 'true'));
  await page.goto(`${origin}${path}?iphone=1${hash}`);
  await page.locator('.phone-work').waitFor();
  return page;
}

async function home(page) {
  await page.locator('.phone-work').evaluate(el => window.scrollTo({
    top: el.getBoundingClientRect().bottom + scrollY - innerHeight, behavior: 'instant',
  }));
  await page.waitForFunction(() => !document.querySelector('.phone-projected') ||
    getComputedStyle(document.querySelector('.phone-projected')).visibility === 'visible');
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

async function recordReturn(page, id) {
  await page.evaluate(id => {
    window.returnFrames = [];
    const dialog = document.querySelector('.phone-dialog');
    function capture() {
      const rect = el => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; };
      window.returnFrames.push({ phase: dialog.dataset.phase, open: dialog.open, y: scrollY,
        panel: rect(document.querySelector('.launch-surface')),
        icon: rect(document.querySelector(`[data-phone-app="${id}"] .app-face`)) });
      if (dialog.open) requestAnimationFrame(capture);
    }
    requestAnimationFrame(capture);
  }, id);
}

async function returned(page, id, animated = true) {
  await page.locator('.phone-dialog[open]').waitFor({ state: 'hidden' });
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const icon = page.locator(`[data-phone-app="${id}"]`);
  assert.equal(await icon.evaluate(el => el === document.activeElement), true);
  const box = await icon.boundingBox();
  assert.ok(box && box.y > 72 && box.y + box.height < await page.evaluate(() => innerHeight), 'returned app must be on the visible phone');
  assert.equal(await page.locator('dialog[open]').count(), 0, 'no second case dialog may remain open');
  assert.equal(await page.evaluate(() => history.scrollRestoration), 'auto');
  if (animated) {
    const frames = await page.evaluate(() => window.returnFrames.filter(f => f.open && f.phase === 'closing'));
    assert.ok(frames.length > 3, 'return should animate');
    const last = frames.at(-1);
    assert.ok(Math.max(...last.panel.map((value, i) => Math.abs(value - last.icon[i]))) < 3,
      `closing must land on its app, got ${JSON.stringify(last)}`);
    const width = await page.evaluate(() => innerWidth);
    // Initial preparation frames still cover the viewport. The phone must
    // remain still once the shrinking panel actually exposes the background.
    const visible = frames.filter(f => f.panel[2] < width - 5);
    assert.ok(Math.max(...visible.map(f => f.y)) - Math.min(...visible.map(f => f.y)) <= 2,
      `background scroll must remain stable while visible: ${JSON.stringify(visible.map(f => f.y))}`);
  }
}

for (const [id, name] of [['flipp', 'Flipp!'], ['moody', 'Moody'], ['orbeat', 'Orbeat']]) {
  test(`${id} returns to its phone icon after scrolling the case and browser back`, async t => {
    const page = await visit(t);
    await home(page);
    const initialY = await page.evaluate(() => scrollY);
    await page.getByRole('link', { name: `Abrir ${name}`, exact: true }).click();
    await page.locator('.phone-dialog[data-phase="project"]').waitFor();
    assert.equal(await page.locator('dialog[open]').count(), 1);
    await page.locator(`.${id}-case`).evaluate(el => el.scrollTo(0, el.scrollHeight));
    await recordReturn(page, id);
    await page.goBack();
    await returned(page, id);
    assert.ok(Math.abs(await page.evaluate(() => scrollY) - initialY) <= 2, 'return must preserve the phone position');
    await page.goForward();
    await page.locator('.phone-dialog[data-phase="project"]').waitFor();
    await recordReturn(page, id);
    await page.keyboard.press('Escape');
    await returned(page, id);
  });
}

test('a project opened from the hero returns to the phone, not the hero', async t => {
  const page = await visit(t, { path: '/', hash: '#inicio' });
  // The hero icon floats continuously, so it never satisfies Playwright's
  // stability heuristic. Dispatch the actual pointer click at its current box.
  await page.getByRole('link', { name: 'Conhecer Flipp!', exact: true }).click({ force: true });
  await page.locator('.phone-dialog[data-phase="project"]').waitFor();
  await recordReturn(page, 'flipp');
  await page.getByRole('button', { name: 'Projetos', exact: true }).click();
  await returned(page, 'flipp');
});

test('a direct project link returns to the phone after resizing from mobile to desktop', async t => {
  const page = await visit(t, { hash: '#app-moody', viewport: { width: 393, height: 852 } });
  await page.locator('.phone-dialog[data-phase="project"]').waitFor();
  await page.setViewportSize({ width: 1440, height: 900 });
  await recordReturn(page, 'moody');
  await page.getByRole('button', { name: 'Projetos', exact: true }).click();
  await returned(page, 'moody');
});

test('reduced motion on mobile returns to the apps after scrolling the case', async t => {
  const page = await visit(t, { reducedMotion: 'reduce', viewport: { width: 393, height: 852 } });
  await home(page);
  await page.getByRole('link', { name: 'Abrir Flipp!', exact: true }).click();
  await page.locator('.phone-dialog[data-phase="project"]').waitFor();
  await page.locator('.flipp-case').evaluate(el => el.scrollTo(0, el.scrollHeight));
  await page.keyboard.press('Escape');
  await returned(page, 'flipp', false);
});

test('an app opened while the phone is tilted returns to the same projected icon', async t => {
  const page = await visit(t);
  if (!await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))) {
    t.skip('WebGL unavailable');
    return;
  }
  await home(page);
  await page.locator('.phone-canvas:visible').waitFor();
  await page.locator('.phone-work').evaluate(el => scrollTo({
    top: el.getBoundingClientRect().top + scrollY + innerHeight * .574, behavior: 'instant',
  }));
  await page.waitForFunction(() => {
    const turn = Number(document.querySelector('.phone-light').style.getPropertyValue('--turn'));
    return turn > .90 && turn < .94;
  });
  const initialY = await page.evaluate(() => scrollY);
  await page.getByRole('link', { name: 'Abrir Moody', exact: true }).click();
  await page.locator('.phone-dialog[data-phase="project"]').waitFor();
  await recordReturn(page, 'moody');
  await page.getByRole('button', { name: 'Projetos', exact: true }).click();
  await returned(page, 'moody');
  assert.ok(Math.abs(await page.evaluate(() => scrollY) - initialY) <= 2);
});
