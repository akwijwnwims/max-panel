/* MAX PANEL — service worker.
   Guarda a interface no aparelho para abrir sem internet.
   Ao publicar mudanças nos arquivos, troque o número de CACHE_VERSION. */

const CACHE_VERSION = 'v1';
const CORE_CACHE = `max-panel-core-${CACHE_VERSION}`;
const FONT_CACHE = 'max-panel-fonts';

// Caminhos relativos ao local deste arquivo: funcionam em qualquer
// repositório do GitHub Pages (usuario.github.io/repositorio/).
const CORE_FILES = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then((cache) => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith('max-panel-core-') && k !== CORE_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Responde com o que está guardado e atualiza o cache em segundo plano.
async function staleWhileRevalidate(request, cacheName, matchOptions) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request, matchOptions);
  const network = fetch(request)
    .then((response) => {
      if (response && (response.ok || response.type === 'opaque')) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);
  return cached || (await network) || Response.error();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Fontes do Google: guarda para uso offline.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(request, FONT_CACHE));
    return;
  }

  // Só trata arquivos deste mesmo site.
  if (url.origin !== self.location.origin) return;

  // Abrir o app: tenta a rede e, sem internet, usa a página guardada.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CORE_CACHE).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(CORE_CACHE);
          return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
        })
    );
    return;
  }

  // Demais arquivos (CSS, JS, ícones, manifest).
  event.respondWith(staleWhileRevalidate(request, CORE_CACHE, { ignoreSearch: true }));
});
