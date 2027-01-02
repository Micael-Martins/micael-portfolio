import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chromium } from 'playwright';

test('navigation fades during the iPhone section and returns at Journey', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 393, height: 852 }, reducedMotion: 'no-preference' });
    await page.goto('http://127.0.0.1:3000/#projetos');
    await page.locator('#projetos').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
    await page.waitForFunction(() => document.querySelector('.topbar')?.classList.contains('phone-hidden'));
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.topbar')).opacity === '0');

    await page.locator('#projetos').evaluate(el => el.scrollIntoView({ block: 'end', behavior: 'instant' }));
    await page.getByRole('link', { name: 'Abrir Flipp!', exact: true }).click();
    await page.locator('.phone-dialog[data-phase="opening"]').waitFor();
    assert.equal(await page.locator('.phone-dialog').evaluate(el => getComputedStyle(el).clipPath), 'none');
    await page.locator('.phone-dialog[data-phase="project"]').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.phone-dialog[open]').waitFor({ state: 'hidden' });

    await page.locator('#trajetoria').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
    await page.waitForFunction(() => !document.querySelector('.topbar')?.classList.contains('phone-hidden'));
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.topbar')).opacity === '1');
  } finally {
    await browser.close();
  }
});

test('desktop navigation follows the same section boundary', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' });
    await page.goto('http://127.0.0.1:3000/');
    await page.locator('#projetos').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.topbar')).opacity === '0');
    await page.locator('#trajetoria').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.topbar')).opacity === '1');
  } finally {
    await browser.close();
  }
});
