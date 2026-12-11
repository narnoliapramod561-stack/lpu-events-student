import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const swPath = path.resolve(import.meta.dirname, '../public/sw.js');
const swSource = fs.readFileSync(swPath, 'utf8');

function loadSwContext() {
  const listeners = new Map();
  const sandbox = {
    URL,
    Response,
    caches: {
      open: async () => ({
        match: async () => undefined,
        put: async () => undefined,
        addAll: async () => undefined,
      }),
      keys: async () => [],
      delete: async () => true,
    },
    self: {
      addEventListener: (event, fn) => listeners.set(event, fn),
      skipWaiting: async () => undefined,
      clients: { claim: async () => undefined },
    },
    fetch: async () => new Response('{}', { status: 200 }),
    console,
  };
  vm.createContext(sandbox);
  vm.runInContext(swSource, sandbox);
  return sandbox;
}

describe('Service Worker manifest.json caching invariants', () => {
  it('never classifies manifest.json as a static Cache-First asset', () => {
    const ctx = loadSwContext();
    const r2Manifest = new URL('https://images.lpuevents.live/public-content/manifest.json');
    const originManifest = new URL('https://lpuevents.live/public-content/manifest.json');

    assert.equal(ctx.isMutablePointer(r2Manifest), true);
    assert.equal(ctx.isStaticAsset(r2Manifest), false);
    assert.equal(ctx.isMutablePointer(originManifest), true);
    assert.equal(ctx.isStaticAsset(originManifest), false);
  });

  it('keeps immutable revisioned snapshots and images Cache-First', () => {
    const ctx = loadSwContext();
    const revHomepage = new URL('https://images.lpuevents.live/public-content/revisions/rev_20261205/homepage.json');
    const posterImg = new URL('https://images.lpuevents.live/posters/sample.webp');

    assert.equal(ctx.isMutablePointer(revHomepage), false);
    assert.equal(ctx.isStaticAsset(revHomepage), true);
    assert.equal(ctx.isStaticAsset(posterImg), true);
  });

  it('bumps STATIC_CACHE past lpu-static-v2 to purge frozen manifests', () => {
    assert.match(swSource, /const STATIC_CACHE = 'lpu-static-v[3-9]\d*';/);
  });
});
