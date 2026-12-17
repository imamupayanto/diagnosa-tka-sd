/* Tryout mingguan: kirim nilai dan ambil papan peringkat dari Supabase.
   Alamat dan kunci publik diisi di setelan.js (TKA.SUPABASE). Tabel tidak bisa dibaca langsung;
   aplikasi hanya memanggil dua fungsi database: kirim_tryout_smp dan papan_tryout_smp (lihat supabase/tryout.sql). */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var T = TKA.tryout = {};
  T.MIN_PESERTA = 10;  // papan peringkat baru tampil setelah sekian peserta
  T.siap = function () { var c = TKA.SUPABASE || {}; return !!(c.URL && c.KUNCI); };
  function rpc(nama, data) {
    var c = TKA.SUPABASE, h = { apikey: c.KUNCI, 'Content-Type': 'application/json' };
    if (/^eyJ/.test(c.KUNCI)) h.Authorization = 'Bearer ' + c.KUNCI;  // kunci anon model lama berbentuk JWT
    return fetch(c.URL.replace(/\/+$/, '') + '/rest/v1/rpc/' + nama, { method: 'POST', headers: h, body: JSON.stringify(data) })
      .then(function (r) {
        return r.json().catch(function () { return null; }).then(function (j) {
          if (!r.ok) throw new Error((j && j.message) || 'Server belum bisa dihubungi.');
          return j;
        });
      });
  }
  T.kirim = function (d) {
    return rpc('kirim_tryout_smp', { p_minggu: d.minggu, p_perangkat: d.perangkat, p_nama: d.nama, p_kota: d.kota, p_mat: d.mat, p_bi: d.bi, p_detik: d.detik });
  };
  T.papan = function (minggu, perangkat) { return rpc('papan_tryout_smp', { p_minggu: minggu, p_perangkat: perangkat || null }); };
  // aturan yang sama dengan pemeriksaan di database
  T.namaSah = function (s) { return /^[A-Za-z0-9 ]{2,15}$/.test(s); };
  T.kotaSah = function (s) { return /^[A-Za-z .-]{3,25}$/.test(s); };
})(typeof window !== 'undefined' ? window : globalThis);
