// Gera automaticamente claudinho-dois/sw.js com lista atualizada de assets, prefixo exclusivo
// 'claudinho-dois-' (nunca apaga caches do Motora Frota) e políticas estritas de cache seguro.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const __dirname = dirname(fileURLToPath(import.meta.url));
const APP_DIR = join(__dirname, '..');

const EXCLUDE_DIRS = new Set(['tests', 'scripts', 'node_modules', '.git']);
const EXCLUDE_FILES = new Set(['sw.js']);
const ALLOWED_EXT = /\.(html|css|js|json|png|svg|ico|webp)$/i;

function listAssets(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) continue;
      out.push(...listAssets(join(dir, entry.name)));
    } else if (entry.isFile()) {
      if (EXCLUDE_FILES.has(entry.name)) continue;
      if (!ALLOWED_EXT.test(entry.name)) continue;
      const rel = relative(APP_DIR, join(dir, entry.name)).replace(/\\/g, '/');
      out.push('./' + rel);
    }
  }
  return out;
}

const files = listAssets(APP_DIR).sort();
const assets = ['./', ...files];

// Versionamento automatizado baseado no hash real dos assets
const hash = createHash('sha256');
const TEXT_EXT = /\.(html|css|js|json|svg)$/i;
for (const f of files) {
  hash.update(f);
  const buf = readFileSync(join(APP_DIR, f.slice(2)));
  // Quebras de linha normalizadas: o mesmo código dá a mesma versão no Windows (CRLF) e no GitHub (LF).
  hash.update(TEXT_EXT.test(f) ? buf.toString('utf8').replace(/\r\n/g, '\n') : buf);
}
const versionTag = 'v21-' + hash.digest('hex').slice(0, 8);

const swSource = `// Service Worker do Claudinho Dois — gerado automaticamente por scripts/update-sw.mjs
// Prefixo exclusivo para NUNCA interferir nos caches do Motora Frota ou outros apps da mesma origem.

const PREFIX = 'claudinho-dois-';
const CACHE_NAME = PREFIX + '${versionTag}';
const ASSETS = ${JSON.stringify(assets, null, 2)};

function buildAllowedPathnames(scopeUrl) {
  return new Set(
    ASSETS.map((path) => new URL(path, scopeUrl).pathname)
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;
  if (url.pathname.includes('/api/')) return;
  if (req.headers.has('Authorization') || req.headers.has('X-Token')) return;

  const allowed = buildAllowedPathnames(self.registration.scope);
  if (!allowed.has(url.pathname)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(req, { cache: 'no-cache' });
        const cacheControl = response.headers.get('Cache-Control') || '';
        if (
          response.ok &&
          response.type === 'basic' &&
          !response.redirected &&
          !/no-store|private/i.test(cacheControl)
        ) {
          try {
            await cache.put(req, response.clone());
          } catch (_) {}
        }
        return response;
      } catch (_) {
        return (
          (await cache.match(req)) ||
          (await cache.match(req, { ignoreSearch: true })) ||
          new Response('Aplicativo indisponível offline', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          })
        );
      }
    })()
  );
});
`;

writeFileSync(join(APP_DIR, 'sw.js'), swSource, 'utf8');
console.log(`sw.js atualizado: ${CACHE_NAME_LOG(versionTag, assets.length)}`);

function CACHE_NAME_LOG(tag, count) {
  return `claudinho-dois-${tag} (${count} assets)`;
}
