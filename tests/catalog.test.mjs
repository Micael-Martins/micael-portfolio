import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { events, featuredProjects, heroProjects, projects } from '../src/app/previa/catalog.ts';

test('catalog has stable unique links, bilingual copy and available media', () => {
  const ids = new Set();
  for (const p of projects) {
    assert.match(p.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(!ids.has(p.id), p.id);
    ids.add(p.id);
    assert.ok(p.groups.length);
    if (p.url) assert.equal(new URL(p.url).protocol, 'https:');
    for (const pair of [p.summary,p.contribution]) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every(text => text.trim()));
    }
    if (p.screens) assert.ok(p.screens.length, p.id);
    for (const file of [p.icon, ...(p.screens ?? [])].filter(Boolean)) {
      assert.match(file, /^(?:[\w-]+\/)*[\w.-]+\.(png|webp|jpe?g|avif)$/i);
      assert.ok(existsSync('public/previa/' + file), file);
    }
  }
  for (const event of events) for (const id of event.projectIds) assert.ok(ids.has(id), id);
});

test('curated selections fit the hero and gallery', () => {
  assert.equal(heroProjects.length, 3);
  for (const list of [heroProjects, featuredProjects]) {
    assert.equal(new Set(list.map(p => p.id)).size, list.length);
    assert.ok(list.every(p => p.icon));
  }
  for (const p of featuredProjects) assert.ok(p.screens?.length >= 3, p.id);
});
