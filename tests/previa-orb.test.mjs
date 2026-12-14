import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('orb waits for readiness, finishes once, and cancels all scheduled work', async () => {
  const source = readFileSync(new URL('../src/app/previa/orb-animation.js', import.meta.url), 'utf8');
  const { startOrbIntro } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  const keys = ['document', 'innerWidth', 'innerHeight', 'devicePixelRatio', 'getComputedStyle',
    'Path2D', 'requestAnimationFrame', 'cancelAnimationFrame', 'addEventListener', 'removeEventListener'];
  const original = new Map(keys.map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  let queued, time = 0, ready = false, completed = 0, failures = 0, travel = 0;
  const cues = [];
  const listeners = new Map();
  const noop = () => {};
  class Path {
    moveTo() {} lineTo() {} closePath() {} rect() {}
  }
  const context = () => ({
    setTransform: noop, resetTransform: noop, scale: noop, translate: noop,
    clearRect: noop, save: noop, restore: noop, beginPath: noop, arc: noop, rect: noop,
    clip: noop, fillRect: noop, setLineDash: noop, stroke: noop, drawImage: noop,
    fill: noop, fillText: noop,
    measureText: () => ({ width: 150, actualBoundingBoxLeft: 0, actualBoundingBoxRight: 140,
      actualBoundingBoxAscent: 145, actualBoundingBoxDescent: 0 }),
    getImageData: (_x, _y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
  });
  const canvas = () => ({ width: 2280, height: 1590, getContext: () => context() });
  Object.assign(globalThis, {
    document: { createElement: canvas, createElementNS: () => ({
      setAttribute: noop, getTotalLength: () => 100, getPointAtLength: n => ({ x: n, y: n }),
    }) },
    innerWidth: 390, innerHeight: 844, devicePixelRatio: 2,
    getComputedStyle: () => ({ color: 'rgb(161, 38, 48)' }), Path2D: Path,
    requestAnimationFrame: fn => { queued = fn; return 1; },
    cancelAnimationFrame: () => { queued = undefined; },
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: (name, fn) => { if (listeners.get(name) === fn) listeners.delete(name); },
  });
  const options = {
    canvas: canvas(), isReady: () => ready,
    getDestination: () => ({ getBoundingClientRect: () => ({ left: 16, top: 14, width: 44, height: 44 }) }),
    onCue: cue => cues.push(cue),
    onTravel: value => { travel = value; },
    onComplete: () => { completed++; },
    onError: () => { failures++; },
  };
  const advance = count => {
    for (let i = 0; i < count; i++) {
      assert.equal(typeof queued, 'function');
      const fn = queued; queued = undefined; time += 50; fn(time);
    }
  };
  try {
    const stop = startOrbIntro(options);
    advance(170);
    assert.equal(completed, 0);
    assert.equal(travel, 0);
    assert.equal(failures, 0);
    assert.deepEqual(cues, ['dots'], 'the loading label should remain while the hero is pending');
    ready = true;
    advance(1);
    assert.deepEqual(cues, ['dots', 'melt']);
    while (queued) advance(1);
    assert.deepEqual(cues, ['dots', 'melt', 'orb', 'mark', 'rise', 'land']);
    assert.equal(completed, 1);
    assert.equal(travel, 1);
    assert.equal(failures, 0);
    stop();
    assert.equal(listeners.size, 0);

    const cancel = startOrbIntro(options);
    assert.equal(typeof queued, 'function');
    cancel();
    assert.equal(queued, undefined);
    assert.equal(listeners.size, 0);

    const fail = startOrbIntro({
      ...options, getDestination: () => { throw new Error('destination unavailable'); },
    });
    while (queued && !failures) advance(1);
    assert.equal(failures, 1);
    assert.equal(queued, undefined);
    fail();
    assert.equal(listeners.size, 0);
  } finally {
    for (const [key, descriptor] of original) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});
