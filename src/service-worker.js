import { clientsClaim } from 'workbox-core';
import { precacheAndRoute } from 'workbox-precaching';

// Claim any currently available clients once the service worker becomes active
clientsClaim();

// self.__WB_MANIFEST is injected by vite-plugin-pwa's injectManifest strategy.
// It contains the list of all static assets (HTML, CSS, JS, Images) built by Vite.
// precacheAndRoute automatically caches all these static files so the app works offline.
precacheAndRoute(self.__WB_MANIFEST);

// Listen for the 'message' event to allow the app to trigger a skipWaiting
// This helps the service worker to update immediately when a new version is found.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Note: Dynamic caching (like API calls) would go here if needed, 
// but for this Offline Notes App, our data is stored in IndexedDB,
// and the app shell (UI) is cached by the precacheAndRoute above.
