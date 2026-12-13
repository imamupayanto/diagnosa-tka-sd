/* Setelan rilis dan jualan. Ubah di sini saja.
   TANPA_KODE = true  : mode uji, semua fitur terbuka tanpa kode akses.
                        Tambahkan ?pembeli di alamat untuk melihat tampilan calon pembeli.
   Ubah menjadi false sebelum aplikasi dijual, lalu naikkan VERSI di sw.js.
   WA          : nomor WhatsApp penjual, format 62xxxxxxxxxx (tanpa + dan tanpa 0 di depan).
   HARGA_CORET : isi dengan harga yang benar-benar akan berlaku nanti, supaya coretannya jujur. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  TKA.TANPA_KODE = true;
  TKA.JUAL = {
    WA: '6281200000000',          // nomor dummy, ganti sebelum iklan jalan
    HARGA: 97000,
    HARGA_CORET: 197000,
    GARANSI_HARI: 30              // garansi kemajuan: minimal hari misi sebelum boleh klaim
  };
  // Pelacak iklan: jika Meta Pixel dipasang di index.html, kejadian penting ikut terkirim.
  TKA.lacak = function (nama, data) { try { if (typeof G.fbq === 'function') G.fbq('track', nama, data || {}); } catch (e) {} };
})(typeof window !== 'undefined' ? window : globalThis);
