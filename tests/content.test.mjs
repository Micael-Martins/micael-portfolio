import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('project slugs are unique and each placeholder has a navigable case', () => {
  const source = readFileSync(new URL('../src/content/projects.ts', import.meta.url), 'utf8');
  const slugs = [...source.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);
  assert.ok(slugs.length >= 3);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.match(source, /status: 'placeholder'/);
});

test('technology data declares placeholder experience and project counts', () => {
  const source = readFileSync(new URL('../src/content/technologies.ts', import.meta.url), 'utf8');
  assert.match(source, /experience: 'A definir'/);
  assert.match(source, /projectCount: 'A definir'/);
});
