// Мінімальний service worker: потрібен Chrome для встановлення PWA.
// Нічого не кешуємо — додаток працює з мережею (Supabase).
self.addEventListener("install", (e) => {
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", (e) => {
  // просто пропускаємо запити в мережу
});
