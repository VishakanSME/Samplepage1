const CACHE_NAME = 'learnforge-v2';
const STATIC_ASSETS = [
  './', './index.html', './register.html', './login.html',
  './dashboard.html', './courses.html', './course-detail.html',
  './lesson.html', './quiz.html', './flashcards.html',
  './leaderboard.html', './profile.html', './knowledge-map.html',
  './study-planner.html', './analytics.html', './code-playground.html',
  './battle.html', './admin.html', './settings.html',
  './feedback.html', './mock_test.html', './question-bank.html',
  './styles.css', './manifest.json',
  './js/db.js', './js/auth.js', './js/xp.js', './js/quiz-engine.js',
  './js/srs.js', './js/nav.js', './js/themes.js',
  './js/data/questions.js', './js/data/courses.js', './js/data/achievements.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (!response || response.status !== 200 || response.type === 'opaque') return response;
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('./index.html');
      });
    })
  );
});
