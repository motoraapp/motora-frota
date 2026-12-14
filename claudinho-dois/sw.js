// Service Worker do Claudinho Dois — gerado automaticamente por scripts/update-sw.mjs
// Prefixo exclusivo para NUNCA interferir nos caches do Motora Frota ou outros apps da mesma origem.

const PREFIX = 'claudinho-dois-';
const CACHE_NAME = PREFIX + 'v22-tablet-02';
const ASSETS = [
  "./",
  "./app.js",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon.svg",
  "./index.html",
  "./manifest.json",
  "./src/ai/conversation.js",
  "./src/ai/memory.js",
  "./src/ai/providers.js",
  "./src/audio/barge-in.js",
  "./src/audio/microphone.js",
  "./src/audio/output-analyser.js",
  "./src/audio/playback.js",
  "./src/audio/transcription.js",
  "./src/audio/tts.js",
  "./src/audio/vad-worklet.js",
  "./src/audio/vad.js",
  "./src/core/config.js",
  "./src/core/network.js",
  "./src/core/state.js",
  "./src/integrations/antigravity.js",
  "./src/integrations/kaggle.js",
  "./src/integrations/pc-tasks.js",
  "./src/integrations/supabase.js",
  "./src/main.js",
  "./src/security/authorization.js",
  "./src/security/commands.js",
  "./src/ui/diagnostics.js",
  "./src/ui/eyes.js",
  "./src/ui/settings.js",
  "./src/ui/tablet.js",
  "./src/ui/visual-settings.js",
  "./src/visual/animation-clock.js",
  "./src/visual/audio-envelope.js",
  "./src/visual/blink.js",
  "./src/visual/canvas.js",
  "./src/visual/expressions.js",
  "./src/visual/performance.js",
  "./src/visual/pixel-shift.js",
  "./src/visual/sleep-animation.js",
  "./src/visual/state-resolver.js",
  "./src/visual/transitions.js",
  "./style.css"
];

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
