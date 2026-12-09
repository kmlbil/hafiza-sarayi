// Çevrimdışı önbellek — oyun_hazirla.py üretir, elle düzenleme
// Yeni sürüm kurulurken yalnız özeti (hash) değişen dosyalar indirilir; gerisi eski önbellekten kopyalanır.
const SURUM = "hs-1d18a6a435";
const OZ = {"./": "158ff0ce8e", "index.html": "158ff0ce8e", "veri.json": "cc6bf67a3a", "manifest.webmanifest": "2aa01c1943", "ikon-192.png": "5d53f754cb", "ikon-512.png": "ffba6083f9", "img/0.jpg": "2193b4c8cc", "img/1.jpg": "d4ea63ece8", "img/2.jpg": "66a1bd34dc", "img/3.jpg": "17e095d033", "img/4.jpg": "a812dc6019", "img/5.jpg": "bf950fa084", "img/6.jpg": "901ddc43ae", "img/7.jpg": "ebd5d94679", "img/8.jpg": "d7c0aee0fd", "img/9.jpg": "d078a357e6", "img/00.jpg": "df3e9af695", "img/01.jpg": "5c3a089fea", "img/02.jpg": "37ac71189e", "img/03.jpg": "819dce0cb7", "img/04.jpg": "5c1518a6be", "img/05.jpg": "81cc7823d6", "img/06.jpg": "337b4f1205", "img/07.jpg": "e6988cf24c", "img/08.jpg": "b6f3b93325", "img/09.jpg": "9313f56d5f", "img/10.jpg": "6f1e9561fc", "img/11.jpg": "2a69a727b9", "img/12.jpg": "73cced2355", "img/13.jpg": "85bcb6ae05", "img/14.jpg": "a3c0177e4d", "img/15.jpg": "66cc4966d3", "img/16.jpg": "06f987fbf0", "img/17.jpg": "bf1d91fc97", "img/18.jpg": "bdb0f39e65", "img/19.jpg": "cab7fa9ecd", "img/20.jpg": "9205c22923", "img/21.jpg": "ff493a881c", "img/22.jpg": "516a4efcac", "img/23.jpg": "f5a7e038d1", "img/24.jpg": "d9bb2c10f9", "img/25.jpg": "c5469e40e4", "img/26.jpg": "da53c18b4d", "img/27.jpg": "6d2e4b13f5", "img/28.jpg": "77b6515c6c", "img/29.jpg": "8c7c902bd2", "img/30.jpg": "ee677ea88a", "img/31.jpg": "b620a09696", "img/32.jpg": "dc1a858d1d", "img/33.jpg": "98c1f43509", "img/34.jpg": "b6f73ac8d1", "img/35.jpg": "760acaac13", "img/36.jpg": "d029b72dc6", "img/37.jpg": "84386723ec", "img/38.jpg": "5a1b816208", "img/39.jpg": "252821bd6c", "img/40.jpg": "da288657c1", "img/41.jpg": "9d1335950d", "img/42.jpg": "a269a2ef44", "img/43.jpg": "8e8f8f5845", "img/44.jpg": "dcf2139fd5", "img/45.jpg": "7869bda937", "img/46.jpg": "333b25ec57", "img/47.jpg": "4e13ae61c5", "img/48.jpg": "7f2407734d", "img/49.jpg": "3cc95d6a46", "img/50.jpg": "ff9b13bbdd", "img/51.jpg": "f5ad53f352", "img/52.jpg": "4ca8d87bb0", "img/53.jpg": "ccba0bfd45", "img/54.jpg": "050772d3c5", "img/55.jpg": "c63c7418fa", "img/56.jpg": "c1d68bd5dc", "img/57.jpg": "6760ef9f91", "img/58.jpg": "64ea84859e", "img/59.jpg": "e00ce7c73a", "img/60.jpg": "1fa2581106", "img/61.jpg": "3f01298b12", "img/62.jpg": "8e2086b7cb", "img/63.jpg": "7a2cf5397e", "img/64.jpg": "08aec001a6", "img/65.jpg": "922b4e60f8", "img/66.jpg": "26466ac097", "img/67.jpg": "832eda23ce", "img/68.jpg": "c75f7d4893", "img/69.jpg": "96f3760f7a", "img/70.jpg": "7f88516ce7", "img/71.jpg": "e455076436", "img/72.jpg": "9563534d75", "img/73.jpg": "89c8fab8e3", "img/74.jpg": "e6ed14fc86", "img/75.jpg": "4edb431a3a", "img/76.jpg": "0e357b832a", "img/77.jpg": "f4d78ec92c", "img/78.jpg": "96b4cb8ae6", "img/79.jpg": "c928f538c1", "img/80.jpg": "72ae9f59f8", "img/81.jpg": "70c5055cf3", "img/82.jpg": "4a579bb6b6", "img/83.jpg": "646fcc238e", "img/84.jpg": "178c83bced", "img/85.jpg": "0760334051", "img/86.jpg": "ffb2d70a3d", "img/87.jpg": "fee8e989b3", "img/88.jpg": "9cdeddea08", "img/89.jpg": "23c52761a1", "img/90.jpg": "5932906f28", "img/91.jpg": "ea4c27e30b", "img/92.jpg": "ee2443a11b", "img/93.jpg": "22cb4b68f8", "img/94.jpg": "eb025896f3", "img/95.jpg": "277fb9752f", "img/96.jpg": "35f87a8a0c", "img/97.jpg": "c4456d6811", "img/98.jpg": "73ad176a78", "img/99.jpg": "2a5f56f735", "img/100.jpg": "ed9863df68", "saray/d0.jpg": "6715ad1313", "saray/d1.jpg": "f0d1741c89", "saray/d2.jpg": "fbdda6f2bb", "saray/d3.jpg": "04bd187d08", "saray/d4.jpg": "bef9e117ba", "saray/d5.jpg": "bb002a5932", "saray/d6.jpg": "a91f0c3357", "saray/d7.jpg": "7c34d10186", "saray/d8.jpg": "cf0b7a12f8", "saray/d9.jpg": "df18192b44"};
self.addEventListener("install", e => e.waitUntil((async () => {
  const yeni = await caches.open(SURUM), eski = {};
  for (const k of (await caches.keys()).filter(k => k !== SURUM && k.startsWith("hs-"))) {
    const r = await (await caches.open(k)).match("__oz");
    if (r) { const m = await r.json(); for (const u in m) if (!eski[u]) eski[u] = {k, h: m[u]}; }
  }
  await Promise.all(Object.keys(OZ).map(async u => {
    const o = eski[u];
    if (o && o.h === OZ[u]) { const r = await (await caches.open(o.k)).match(u); if (r) return yeni.put(u, r); }
    const r = await fetch(new Request(u, {cache: "reload"}));
    if (!r.ok) throw new Error(u + " " + r.status);
    return yeni.put(u, r);
  }));
  await yeni.put("__oz", new Response(JSON.stringify(OZ)));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SURUM).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
