const CACHE = 'vocab-app-v169';
const BASE  = '/5000word-list';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll([BASE + '/', BASE + '/index.html', BASE + '/vocabulary-data.js', BASE + '/phrases-data.js', BASE + '/translation-data.js', BASE + '/essay-samples-data.js', BASE + '/magazine-sept-data.js', BASE + '/magazine-studioclassroom-sept-data.js', BASE + '/magazine-4u-sept-data.js', BASE + '/magazine-all-sept-data.js', BASE + '/magazine-live-oct-data.js', BASE + '/magazine-all-oct-data.js', BASE + '/magazine-studioclassroom-oct-data.js', BASE + '/magazine-4u-oct-data.js', BASE + '/magazine-digest-oct-data.js', BASE + '/magazine-4u-nov-data.js', BASE + '/magazine-studioclassroom-nov-data.js', BASE + '/magazine-all-nov-data.js', BASE + '/magazine-digest-nov-data.js', BASE + '/magazine-live-nov-data.js', BASE + '/magazine-ivy-oct-data.js', BASE + '/magazine-all-dec-data.js', BASE + '/magazine-studioclassroom-dec-data.js', BASE + '/magazine-live-dec-data.js', BASE + '/magazine-4u-dec-data.js', BASE + '/magazine-digest-dec-data.js', BASE + '/magazine-ivy-dec-data.js', BASE + '/magazine-ivya-dec-data.js']))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = e.request.url;
  // 不快取 Firebase API 呼叫
  // 不快取 Firebase API 呼叫；Fluent 的影片清單每天更新，也不能被快取住（App 自己會在 localStorage 留離線副本）
  if (url.includes('cloudfunctions.net') || url.includes('.run.app') || url.includes('googleapis.com/v1beta') || url.includes('fluentstudio.app')) return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(resp => {
        if (resp.ok && e.request.method === 'GET') {
          caches.open(CACHE).then(c => c.put(e.request, resp.clone()));
        }
        return resp;
      });
    })
  );
});
