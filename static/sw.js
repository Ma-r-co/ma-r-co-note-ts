// 以前のサイト(Gatsby)が登録したService Workerを片付けるためのファイル。
// 古い画面が端末に残り続けないよう、キャッシュを消して登録を解除する。
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
    })(),
  );
});
