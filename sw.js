/* Penyimpan offline: semua file aplikasi disimpan agar bisa dipakai tanpa internet.
   Naikkan nomor VERSI setiap kali mengunggah versi baru. */
var VERSI = 'tkasd-71';
var FILE = ['./', 'index.html', 'css/style.css', 'manifest.webmanifest', 'img/ikon-192.png', 'img/ikon-512.png', 'img/logo.svg', 'img/logo-putih.svg', 'img/ikon-maskable.png', 'img/foto-imam.jpg', 'img/ttd-imam.png', 'font/nunito-latin.woff2', 'font/jakarta-latin.woff2',
  'js/setelan.js', 'js/dasar.js', 'js/materi.js', 'js/gambar.js', 'js/soal-mat.js', 'js/soal-mat2.js', 'js/soal-bi.js', 'js/soal-bi2.js', 'js/pelajaran.js', 'js/sha256.js', 'js/kode.js', 'js/tryout.js', 'js/engine.js', 'js/kilat.js', 'js/app.js', 'cetak.html', 'css/cetak.css', 'js/cetak.js',
  'smp/', 'smp/index.html', 'smp/css/style.css', 'smp/manifest.webmanifest', 'smp/img/ikon-192.png', 'smp/img/ikon-512.png', 'smp/img/logo.svg', 'smp/img/logo-putih.svg', 'smp/img/ikon-maskable.png', 'smp/img/foto-imam.jpg', 'smp/img/ttd-imam.png', 'smp/font/nunito-latin.woff2', 'smp/font/jakarta-latin.woff2', 'smp/js/setelan.js', 'smp/js/dasar.js', 'smp/js/materi.js', 'smp/js/gambar.js', 'smp/js/soal-mat.js', 'smp/js/soal-mat2.js', 'smp/js/soal-bi.js', 'smp/js/soal-bi2.js', 'smp/js/pelajaran.js', 'smp/js/sha256.js', 'smp/js/kode.js', 'smp/js/tryout.js', 'smp/js/engine.js', 'smp/js/kilat.js', 'smp/js/app.js', 'smp/cetak.html', 'smp/css/cetak.css', 'smp/js/cetak.js', 'js/jenjang.js', 'js/hasil.js'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(FILE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  // Halaman, skrip dan gaya: ambil versi terbaru dulu dari internet, baru pakai simpanan kalau offline.
  // Jadi pengunjung lama langsung dapat versi baru tanpa harus muat ulang.
  var u = new URL(e.request.url);
  if (u.origin === location.origin && (e.request.mode === 'navigate' || /\.(js|css|html)$/.test(u.pathname))) {
    e.respondWith(fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(VERSI).then(function (c) { c.put(e.request, copy); }); }
      return res;
    }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); }); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (r) {
    return r || fetch(e.request).then(function (res) {
      if (res.ok && new URL(e.request.url).origin === location.origin) { var copy = res.clone(); caches.open(VERSI).then(function (c) { c.put(e.request, copy); }); }
      return res;
    });
  }).catch(function () { return caches.match('index.html'); }));
});
