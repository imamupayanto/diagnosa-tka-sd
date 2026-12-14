/* Setelan rilis dan jualan. Ubah di sini saja.
   TANPA_KODE = true  : mode uji, semua fitur terbuka tanpa kode akses.
                        Tambahkan ?pembeli di alamat untuk melihat tampilan calon pembeli.
   Ubah menjadi false sebelum aplikasi dijual, lalu naikkan VERSI di sw.js.
   WA          : nomor WhatsApp penjual, format 62xxxxxxxxxx (tanpa + dan tanpa 0 di depan).
   HARGA_NORMAL: harga setelah promo selesai. Ini juga harga coret selama promo.
   PROMO       : kuota diskon sebelum libur sekolah.
     TERJUAL   : JUMLAH PEMBELI HARGA PROMO SEJAUH INI. Naikkan angka ini setiap ada pembeli baru
                 (di HP: buka file ini di GitHub, ketuk ikon pensil, ganti angkanya, Commit changes).
     SAMPAI    : batas waktu promo (WIB). Setelah lewat, atau kuota habis, harga otomatis kembali normal. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  TKA.TANPA_KODE = false;
  TKA.JUAL = {
    WA: '6281386633919',          // nomor CS utama
    HARGA_NORMAL: 197000,
    PROMO: { HARGA: 97000, KUOTA: 100, TERJUAL: 57, SAMPAI: '2026-12-19T23:59:59+07:00', LABEL: 'Sabtu, 19 Desember 2026 pukul 23.59 WIB' },
    GARANSI_HARI: 30              // garansi kemajuan: minimal hari misi sebelum boleh klaim
  };
  // Harga yang berlaku sekarang, dihitung dari kuota dan tanggal promo.
  TKA.promo = function (kini) {
    var J = TKA.JUAL, P = J.PROMO, t = kini || Date.now(), batas = Date.parse(P.SAMPAI);
    var sisa = Math.max(0, P.KUOTA - P.TERJUAL), aktif = sisa > 0 && t <= batas;
    return { aktif: aktif, sisa: sisa, kuota: P.KUOTA, batas: batas, label: P.LABEL, harga: aktif ? P.HARGA : J.HARGA_NORMAL, normal: J.HARGA_NORMAL };
  };
  (function () { var p = TKA.promo(); TKA.JUAL.HARGA = p.harga; TKA.JUAL.HARGA_CORET = p.aktif ? p.normal : 0; })();
  // Tryout mingguan (papan peringkat online). URL proyek dan kunci publik (anon/publishable) dari Supabase.
  // Kunci ini memang boleh terlihat di aplikasi. JANGAN pernah memasang kunci service_role di sini.
  // Jika dikosongkan, kartu tryout mingguan tidak tampil.
  TKA.SUPABASE = { URL: 'https://kucsnpxaihwpgntnkset.supabase.co', KUNCI: 'sb_publishable_N-jGocwTwTS-Eo0L6YtefA_KJJnMxRL' };
  // Pelacak iklan: jika Meta Pixel dipasang di index.html, kejadian penting ikut terkirim.
  TKA.lacak = function (nama, data) { try { if (typeof G.fbq === 'function') G.fbq('track', nama, data || {}); } catch (e) {} };
})(typeof window !== 'undefined' ? window : globalThis);
