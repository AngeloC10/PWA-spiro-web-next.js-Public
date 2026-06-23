const STATIC_CACHE = 'spiro-static-v2';
const DATA_CACHE = 'spiro-data-v2';
const KNOWN_CACHES = [STATIC_CACHE, DATA_CACHE];

const PRECACHE_URLS = [
  '/',
  '/manifest.json',
  '/offline',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !KNOWN_CACHES.includes(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Returns true for URLs that must always go straight to the network. */
function shouldBypass(url) {
  const { pathname, hostname } = url;

  // 1. Any local /auth/* route (e.g. /auth/callback) → bypass
  if (hostname === self.location.hostname && pathname.startsWith('/auth')) {
    return true;
  }

  // 2. Supabase GoTrue auth endpoints live at /auth/v1/*  → bypass.
  //    Supabase REST/Storage live at /rest/v1/* and /storage/v1/* → NOT bypassed.
  if (hostname.includes('supabase.co') && pathname.startsWith('/auth')) {
    return true;
  }

  // 3. Stripe webhooks and stripe.com API calls → bypass
  if (pathname.startsWith('/api/webhooks/stripe') || hostname.includes('stripe')) {
    return true;
  }

  return false;
}

/** Returns true for Supabase data API requests (non-auth). */
function isSupabaseData(url) {
  return url.hostname.includes('supabase.co') && !shouldBypass(url);
}

// ---------------------------------------------------------------------------
// Fetch handler
// ---------------------------------------------------------------------------

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only intercept GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // 1. Bypass: auth and Stripe – hand off to the network unchanged
  if (shouldBypass(url)) return;

  // 2. Network-First: Supabase data (tasks, pets, store_items, etc.)
  if (isSupabaseData(url)) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse.ok) {
            const clone = networkResponse.clone();
            caches.open(DATA_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 3. Cache-First: static shell, JS/CSS bundles, manifest, icons, pages
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request)
        .then((networkResponse) => {
          // Cache successful same-origin responses for future use
          if (networkResponse.ok && url.origin === self.location.origin) {
            const clone = networkResponse.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match('/offline'));
    })
  );
});
