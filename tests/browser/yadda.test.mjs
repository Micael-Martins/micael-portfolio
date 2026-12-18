import assert from 'node:assert/strict';
import {test} from 'node:test';
import {chromium} from 'playwright';

const base = (process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:3043') + '/previa?iphone=1';
for (const mobile of [true, false]) {
  test('YADDA • ' + (mobile ? 'toque, voz e histórico' : 'link direto, teclado e movimento'), async t => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({
      viewport: mobile ? {width: 393, height: 852} : {width: 1440, height: 900},
      hasTouch: mobile, isMobile: mobile, reducedMotion: mobile ? 'reduce' : 'no-preference',
    });
    page.setDefaultTimeout(12000);
    await page.addInitScript(() => {
      window.spoken = [];
      window.speechSynthesis.speak = line => window.spoken.push([line.text, line.lang]);
    });
    await page.goto(base + (mobile ? '#projetos' : '#app-yadda'));
    const icon = page.locator('[data-phone-app="yadda"]');
    if (mobile) {
      await page.locator('#projetos.phone-work').evaluate(el =>
        window.scrollTo({top: el.getBoundingClientRect().bottom + scrollY - innerHeight, behavior:'instant'}));
      await icon.press('Enter');
    }
    const root = page.locator('.yadda-case');
    await root.waitFor();
    assert.equal(new URL(page.url()).hash, '#app-yadda');
    assert.equal(await page.locator('dialog[open]').count(), 1);
    assert.ok(await root.evaluate(el => el.scrollWidth <= el.clientWidth));
    const blob = root.locator('.yadda-hero .yadda-blob');
    assert.ok(await blob.evaluate(el => el.getBoundingClientRect().bottom > 0));
    await root.locator('.yadda-jump').click();
    const tiles = root.locator('.yadda-tiles button');
    for (const index of [0,1,2,3]) await tiles.nth(index).click();
    await page.waitForFunction(() => document.querySelector('.yadda-blob').getBoundingClientRect().bottom <= 0);
    const icons = root.locator('.yadda-demo img');
    assert.equal(await icons.count(), 9);
    assert.ok(await icons.evaluateAll(images => images.every(img =>
      img.currentSrc.endsWith('.svg') && img.naturalWidth > 0 && img.clientWidth === img.clientHeight)));
    assert.equal(await root.locator('.yadda-voice output').innerText(), 'Eu quero água, por favor');
    await root.getByRole('button',{name:'Apagar última palavra'}).click();
    await root.getByRole('button',{name:'Falar',exact:true}).click();
    assert.deepEqual(await page.evaluate(() => window.spoken.pop()), ['Eu quero água', 'pt-BR']);
    await root.getByRole('button',{name:'Parar',exact:true}).click();
    await root.locator('.yadda-photo').first().click();
    await root.locator('.yadda-lightbox[open]').waitFor();
    await page.keyboard.press('Escape');
    await root.locator('.yadda-lightbox[open]').waitFor({state:'hidden'});
    assert.equal(await root.isVisible(),true);
    assert.match(await root.locator('.yadda-team').innerText(), /Dara Cirielli, Linda Marie, Manoel Pedro e Marcos Albuquerque/);
    const words = root.locator('.yadda-phrase button');
    for (const button of await words.all()) {
      if (mobile) await button.tap();
      else await button.press('Enter');
    }
    assert.deepEqual(await page.evaluate(() => window.spoken),
      ['autonomia', 'para', 'se comunicar'].map(word => [word, 'pt-BR']));
    const links = await root.locator('.yadda-press a').evaluateAll(items => items.map(item => item.href));
    assert.equal(new Set(links).size, 5);
    assert.equal(await root.locator('video').count(), 2);
    if (mobile) await page.goBack();
    else await page.keyboard.press('Escape');
    await root.waitFor({state:'detached'});
    await page.waitForFunction(() => document.activeElement?.dataset.phoneApp === 'yadda');
    assert.equal(new URL(page.url()).hash, '#projetos');
  });
}

test('YADDA • English from the showcase and both video sources', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({viewport: {width: 375, height: 812}, reducedMotion: 'reduce'});
  page.setDefaultTimeout(10000);
  await page.goto(base);
  await page.locator('#projetos.phone-work').waitFor();
  await page.locator('button.language').click();
  await page.locator('.ios[lang=en] [data-phone-app=yadda]').press('Enter');
  const root = page.locator('.yadda-case');
  await root.waitFor();
  assert.match(await root.locator('.yadda-hero img').getAttribute('src'), /prancha-en/);
  assert.ok(await root.evaluate(el => el.scrollWidth <= el.clientWidth));
  await root.locator('.yadda-phrase button').last().scrollIntoViewIfNeeded();
  assert.match(await root.locator('.yadda-phrase').innerText(), /communicate/i);
  for (const video of await root.locator('video').all()) {
    await video.scrollIntoViewIfNeeded();
    const duration = await video.evaluate(async el => {
      el.muted = true;
      await el.play();
      el.pause();
      return el.duration;
    });
    assert.ok(duration > 9);
  }
  await root.locator('.yadda-controls button').click();
  await root.waitFor({state: 'detached'});
});

test('YADDA • entrada e saída pela tela do iPhone 3D', async t => {
  const browser = await chromium.launch();
  t.after(() => browser.close());
  const page = await browser.newPage({
    viewport: {width:1440,height:900}, reducedMotion:'no-preference',
  });
  page.setDefaultTimeout(25000);
  await page.goto(base + '#projetos');
  if (!(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2')))) {
    t.skip('WebGL indisponível neste navegador');
    return;
  }
  await page.locator('#projetos.phone-work').evaluate(el =>
    window.scrollTo({top:el.getBoundingClientRect().bottom + scrollY - innerHeight,behavior:'instant'}));
  await page.locator('.phone-projected').waitFor();
  await page.locator('#projetos.phone-work').evaluate(el =>
    window.scrollTo({top:el.getBoundingClientRect().bottom + scrollY - innerHeight,behavior:'instant'}));
  const icon = page.locator('[data-phone-app=yadda]');
  await icon.click();
  const dialog = page.locator('.phone-dialog');
  await page.locator('.phone-dialog[data-phase=opening]').waitFor();
  const root = page.locator('.yadda-case');
  await root.waitFor();
  assert.equal(await dialog.getAttribute('data-phase'), 'project');
  await root.locator('.yadda-controls button').click();
  await page.locator('.phone-dialog[data-phase=closing]').waitFor();
  await page.locator('.phone-dialog[open]').waitFor({state:'hidden'});
  await page.waitForFunction(() => document.activeElement?.dataset.phoneApp === 'yadda');
  assert.equal(new URL(page.url()).hash, '#projetos');
  assert.ok(await page.locator('.phone-projected').isVisible());
  await icon.press('Enter');
  await root.waitFor();
  await page.keyboard.press('Escape');
  await page.locator('.phone-dialog[open]').waitFor({state:'hidden'});
  await page.waitForFunction(() => document.activeElement?.dataset.phoneApp === 'yadda');
});
