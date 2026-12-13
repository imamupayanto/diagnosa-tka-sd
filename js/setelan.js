/* Setelan rilis.
   TANPA_KODE = true  : mode uji, aplikasi bisa dibuka tanpa kode akses.
   Ubah menjadi false sebelum aplikasi dijual, lalu naikkan VERSI di sw.js. */
(function (G) { var TKA = G.TKA = G.TKA || {}; TKA.TANPA_KODE = true; })(typeof window !== 'undefined' ? window : globalThis);
