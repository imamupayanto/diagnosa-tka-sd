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
    WA: '6285925777271',          // nomor CS utama
    HARGA_NORMAL: 197000,
    PROMO: { HARGA: 49000, KUOTA: 100, TERJUAL: 57, SAMPAI: '2026-12-31T23:59:59+07:00', LABEL: 'Kamis, 31 Desember 2026 pukul 23.59 WIB' }, // cadangan; aplikasi SMP memakai promo dari admin landing bila tersambung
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
  // Pelacak iklan. Meta Pixel sama dengan Dokter TKA SD (milik Bibit Sehat).
  // TKA.lacak hanya mengirim jika pixel sudah ada (landing page orang tua).
  // TKA.lacakOrtu memasang pixel bila perlu, dan HANYA boleh dipanggil dari layar orang tua
  // (halaman harga, tombol WhatsApp beli, memasukkan kode akses). Layar anak tidak boleh memanggilnya,
  // karena aturan Meta melarang data dari anak di bawah 13 tahun.
  // Pixel dipasang tanpa PageView, tanpa kejadian otomatis, dan tanpa melacak perpindahan layar.
  TKA.PIXEL = (G.location && /(^|\.)imamupayanto\.web\.id$/.test(G.location.hostname)) ? '1517149710293025' : ''; // pratinjau di alamat lain tanpa pixel
  TKA.lacak = function (nama, data) { try { if (typeof G.fbq === 'function') G.fbq('track', nama, data || {}); } catch (e) {} };
  // Tombol WhatsApp: di HP (terutama browser di dalam Facebook/Instagram) WhatsApp langsung
  // terbuka dan halaman berhenti sebelum tanda ke Meta terkirim. Jadi tanda dikirim dulu,
  // lalu WhatsApp dibuka sebentar kemudian di tab yang sama. Di komputer dan di aplikasi
  // yang sudah dipasang, tautan tetap berjalan seperti biasa (halaman tidak berhenti).
  TKA.bukaWA = function (e, a, kirim) {
    try { if (kirim) kirim(); } catch (x) {}
    try {
      var ua = (G.navigator && G.navigator.userAgent) || '';
      var hp = /Android|iPhone|iPad|iPod|FBAN|FBAV|FB_IAB|Instagram/i.test(ua);
      var terpasang = G.matchMedia && G.matchMedia('(display-mode: standalone)').matches;
      if (!hp || terpasang || !e || !a || !a.href || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var url = a.href, pergi = false;
      var siap = typeof G.fbq === 'function' && G.fbq.callMethod;
      G.setTimeout(function () { if (pergi) return; pergi = true; G.location.href = url; }, siap ? 500 : 1200);
    } catch (x) {}
  };
  TKA.lacakOrtu = function (nama, data, idKejadian) {
    try {
      if (typeof G.fbq !== 'function') {
        if (!G.document || !TKA.PIXEL) return;
        var n = G.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
        if (!G._fbq) G._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
        n.disablePushState = true; n.allowDuplicatePageViews = true;
        var t = G.document.createElement('script'); t.async = true; t.src = 'https://connect.facebook.net/en_US/fbevents.js';
        G.document.head.appendChild(t);
        G.fbq('set', 'autoConfig', false, TKA.PIXEL);
        G.fbq('init', TKA.PIXEL);
      }
      if (idKejadian) G.fbq('track', nama, data || {}, { eventID: idKejadian }); else G.fbq('track', nama, data || {});
    } catch (e) {}
  };
})(typeof window !== 'undefined' ? window : globalThis);
