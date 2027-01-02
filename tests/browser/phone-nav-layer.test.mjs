import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';

test('app launch stays below the navigation, then the case fills the screen', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 393, height: 852 }, reducedMotion: 'no-preference' });
    await page.goto('http://127.0.0.1:3000/#projetos');
    await page.getByRole('link', { name: 'Abrir Flipp!', exact: true }).click();
    await page.locator('.phone-dialog[data-phase="opening"]').waitFor();
    const duringLaunch = await page.evaluate(() => {
      const nav = document.querySelector('.menu-shell');
      const box = nav.getBoundingClientRect();
      const clip = getComputedStyle(document.querySelector('.phone-dialog')).clipPath;
      return { navBottom: box.bottom, clipTop: Number(clip.match(/inset\(([-\d.]+)px/)?.[1]), clip };
    });
    assert.ok(duringLaunch.navBottom <= duringLaunch.clipTop, JSON.stringify(duringLaunch));
    assert.match(duringLaunch.clip, /inset\(/);
    await page.locator('.phone-dialog[data-phase="project"]').waitFor();
    assert.equal(await page.locator('.phone-dialog').evaluate(el => getComputedStyle(el).clipPath), 'none');
  } finally {
    await browser.close();
  }
});
