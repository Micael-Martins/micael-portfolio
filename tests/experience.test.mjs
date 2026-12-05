import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('home follows the approved visitor journey', () => {
  const home = source('src/app/page.tsx');
  const sections = ['<Intro', 'id="inicio"', '<TechnologyStrip', '<PhoneShowcase', 'id="trajetoria"', 'id="sobre"', 'id="contato"'];
  let previous = -1;
  for (const section of sections) {
    const position = home.indexOf(section);
    assert.ok(position > previous, `${section} must follow the previous section`);
    previous = position;
  }
});

test('project links have generated pages and a way back to the showcase', () => {
  const showcase = source('src/components/phone-showcase.tsx');
  const casePage = source('src/app/projetos/[slug]/page.tsx');
  assert.match(showcase, /href=\{`\/projetos\/\$\{project\.slug\}`\}/);
  assert.match(casePage, /generateStaticParams\(\)/);
  assert.match(casePage, /if \(!project\) notFound\(\)/);
  assert.match(casePage, /href="\/#projetos"/);
});

test('intro plays once per session and respects reduced motion', () => {
  const intro = source('src/components/intro.tsx');
  assert.match(intro, /sessionStorage\.getItem\('mi-intro-seen'\)/);
  assert.match(intro, /sessionStorage\.setItem\('mi-intro-seen'/);
  assert.match(intro, /prefers-reduced-motion: reduce/);
});

test('technology strip pauses and exposes descriptions beyond hover', () => {
  const strip = source('src/components/technology-strip.tsx');
  assert.match(strip, /data-paused=\{Boolean\(active\)\}/);
  assert.match(strip, /onClick=\{\(\) => onFocus\(technology\)\}/);
  assert.match(strip, /onFocus=\{\(\) => onFocus\(technology\)\}/);
  assert.match(strip, /aria-live="polite"/);
});

test('mobile showcase uses the page as the app home while desktop has a device', () => {
  const showcase = source('src/components/phone-showcase.tsx');
  assert.match(showcase, /md:block/);
  assert.match(showcase, /md:hidden/);
  assert.match(showcase, /<AppGrid \/>/);
});

test('visual tokens and typography remain independently editable', () => {
  const styles = source('src/app/globals.css');
  assert.match(styles, /tokens\.css/);
  assert.match(styles, /typography\.css/);
  assert.match(styles, /prefers-reduced-motion: reduce/);
});

test('demonstrative contact details never point to somebody else', () => {
  const home = source('src/app/page.tsx');
  assert.doesNotMatch(home, /mailto:contato@example\.com/);
  assert.doesNotMatch(home, /href="https:\/\/www\.linkedin\.com\/"/);
});
