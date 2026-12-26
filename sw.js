const swUrl = new URL(self.location);
const baseurl = swUrl.searchParams.get('baseurl') || '';
console.info('SW', baseurl);
const STATIC_VERSION_HEADER = 'X-Santa-Version';
const IGNORE_PROD = ['cast', 'error', 'upgrade'];
const PRECACHE = ['/', '/error.html', '/manifest.json', '/loader.js', '/images/favicon-32.png', '/images/icon-192.png', '/images/icon-256.png', '/images/icon-512.png'];
let replacingPreviousServiceWorker = false;
self.addEventListener('install', event => {
  console.info('SW install');
  const call = async () => {
    if (self.registration.active) {
      replacingPreviousServiceWorker = true;
    }
    const prodCache = await caches.open('prod');
    try {
      await Promise.all(PRECACHE.map(url => prodCache.add(url)));
    } catch (e) {
      console.error('failed to fetch', e);
    }
    console.info('precached', PRECACHE.length, 'prod URLs');
    await self.skipWaiting();
  };
  event.waitUntil(call());
});
self.addEventListener('activate', event => {
  console.info('SW activate, replacing:', replacingPreviousServiceWorker);
  const call = async () => {
    await self.clients.claim();
  };
  event.waitUntil(call());
});
function staticRequestPath(url) {
  if (!baseurl) ;else if (baseurl.startsWith('/')) {
    const u = new URL(url);
    if (u.hostname === location.hostname && u.pathname.startsWith(baseurl)) {
      return u.pathname.substr(baseurl.length);
    }
  } else if (url.startsWith(baseurl)) {
    return url.substr(baseurl.length);
  }
}
function splitProdPath(raw) {
  const intlMatch = raw.match(/^(\/intl\/.*?)\//);
  const intlPrefix = intlMatch ? intlMatch[1] : '';
  let pathname = raw.substr(intlPrefix.length);
  const routeMatch = pathname.match(/^\/(?:(\w+)\.html|)(\?|$)/);
  if (routeMatch && !IGNORE_PROD.includes(routeMatch[1])) {
    pathname = '/';
  }
  return {
    intl: intlPrefix,
    pathname
  };
}
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') {
    return;
  }
  const url = new URL(event.request.url);
  const naked = staticRequestPath(event.request.url);
  if (naked) {
    const version = naked.split('/', 1)[0] || '';
    const rest = naked.substr(version.length).split('?')[0];
    if (rest.startsWith('/scenes/')) {
      return;
    }
    const immutableHash = rest.startsWith('/audio/') || rest.startsWith('/fallback-audio/');
    const call = async () => {
      const staticCache = await caches.open('static');
      const response = await staticCache.match(rest);
      if (response) {
        if (immutableHash || response.headers.get(STATIC_VERSION_HEADER) === version) {
          return response;
        }
      }
      return fetch(event.request.url).then(async response => {
        if (response.status === 206) {
          return response;
        }
        const init = {
          status: response.status,
          statusText: response.statusText,
          headers: new Headers(response.headers)
        };
        init.headers.set(STATIC_VERSION_HEADER, version);
        const cloneBuffer = await response.clone().arrayBuffer();
        const cacheResponse = new Response(cloneBuffer, init);
        await staticCache.put(new Request(rest), cacheResponse);
        return response;
      }).catch(err => {
        if (response) {
          return response;
        }
        throw err;
      });
    };
    event.respondWith(call());
    return;
  }
  const isProdRequest = location.hostname === url.hostname;
  if (!isProdRequest) {
    return;
  }
  const {
    intl,
    pathname
  } = splitProdPath(url.pathname);
  if (!PRECACHE.includes(pathname)) {
    return;
  }
  const call = async () => {
    let response;
    try {
      response = await fetch(intl + pathname);
    } catch (e) {
      const prodCache = await caches.open('prod');
      return prodCache.match(pathname);
    }
    const prodCache = await caches.open('prod');
    await prodCache.put(new Request(pathname), response.clone());
    return response;
  };
  event.respondWith(call());
});