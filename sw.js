const RELEASE_VERSION = '2.4.9';
const CACHE_NAME = 'mon-carnet-cuisine-v2-4-9';
const LEGACY_SOURCE_CACHE = 'mon-carnet-source-v2-4-8';
const APP_CACHE_PREFIX = 'mon-carnet-cuisine-v2-';

const ROOT_URL = new URL('./', self.registration.scope).href;
const INDEX_URL = new URL('./index.html', self.registration.scope).href;
const ICON_URL = new URL('./mon-carnet-v17.png', self.registration.scope).href;
const SEARCH_URL = new URL('./search-enhancement.js?v=2.4.9', self.registration.scope).href;
const APP_SHELL = [ROOT_URL, INDEX_URL, ICON_URL, SEARCH_URL];

function versionAtLeast(version, minimum) {
  const current = String(version || '').split('.').map(part => Number(part) || 0);
  const required = String(minimum || '').split('.').map(part => Number(part) || 0);
  const length = Math.max(current.length, required.length);

  for (let index = 0; index < length; index += 1) {
    const left = current[index] || 0;
    const right = required[index] || 0;
    if (left !== right) return left > right;
  }

  return true;
}

async function responseAppVersion(response) {
  if (!response?.ok) return '';
  const html = await response.clone().text();
  const tag = html.match(/<meta\b[^>]*\bname=["']mon-carnet-version["'][^>]*>/i)?.[0] || '';
  return tag.match(/\bcontent=["']([^"']+)["']/i)?.[1] || '';
}

async function isCompatibleAppResponse(response) {
  return versionAtLeast(await responseAppVersion(response), RELEASE_VERSION);
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const requests = APP_SHELL.map(url => new Request(url, { cache: 'reload' }));

    // L'installation échoue entièrement si un seul actif est indisponible.
    await cache.addAll(requests);

    const cachedIndex = await cache.match(INDEX_URL);
    if (!cachedIndex || await responseAppVersion(cachedIndex) !== RELEASE_VERSION) {
      throw new Error(`Index Mon Carnet V${RELEASE_VERSION} invalide`);
    }

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    const obsolete = names.filter(name => (
      (name.startsWith(APP_CACHE_PREFIX) && name !== CACHE_NAME)
      || name === LEGACY_SOURCE_CACHE
    ));

    await Promise.all(obsolete.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

function isAppEntry(url) {
  const root = new URL(ROOT_URL);
  const index = new URL(INDEX_URL);
  return url.origin === root.origin
    && (url.pathname === root.pathname || url.pathname === index.pathname);
}

async function cachedAppEntry(cache) {
  return (await cache.match(INDEX_URL)) || (await cache.match(ROOT_URL));
}

async function handleAppNavigation(request) {
  const cache = await caches.open(CACHE_NAME);
  let fresh = null;

  try {
    fresh = await fetch(new Request(request, { cache: 'no-store' }));
    if (fresh.ok && await isCompatibleAppResponse(fresh)) {
      await Promise.all([
        cache.put(ROOT_URL, fresh.clone()),
        cache.put(INDEX_URL, fresh.clone())
      ]);
      return fresh;
    }
  } catch (_) {}

  return (await cachedAppEntry(cache)) || fresh || Response.error();
}

async function handleVersionedAsset(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;

  try {
    const fresh = await fetch(request);
    if (fresh.ok) await cache.put(request, fresh.clone());
    return fresh;
  } catch (_) {
    return Response.error();
  }
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if ((request.mode === 'navigate' || url.pathname.endsWith('/index.html')) && isAppEntry(url)) {
    event.respondWith(handleAppNavigation(request));
    return;
  }

  const iconPath = new URL(ICON_URL).pathname;
  const searchPath = new URL(SEARCH_URL).pathname;
  if (url.pathname === iconPath || url.pathname === searchPath) {
    event.respondWith(handleVersionedAsset(request));
  }
});
