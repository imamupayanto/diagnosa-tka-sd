/* Hasil cek gratis: simpan otomatis tanpa nama anak ke Supabase, dan siapkan pesan WA ke admin.
   Dipakai aplikasi SD dan SMP. Lihat supabase/hasil_tes.sql. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var H = TKA.hasilTes = {};
  var HURUF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  H.kodeBaru = function () {
    var k = 'H', a = new Uint8Array(6);
    try { G.crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 6; i++) a[i] = Math.floor(Math.random() * 256); }
    for (var j = 0; j < 6; j++) k += HURUF[a[j] % HURUF.length];
    return k;
  };
  H.asal = function () { return G.location && /(^|\.)imamupayanto\.web\.id$/.test(G.location.hostname) ? 'live' : 'pratinjau'; };
  H.simpan = function (d) {
    var c = TKA.SUPABASE || {}; if (!c.URL || !c.KUNCI || typeof fetch !== 'function') return Promise.resolve(false);
    var h = { apikey: c.KUNCI, 'Content-Type': 'application/json' };
    if (/^eyJ/.test(c.KUNCI)) h.Authorization = 'Bearer ' + c.KUNCI;
    return fetch(c.URL.replace(/\/+$/, '') + '/rest/v1/rpc/kirim_hasil_tes', { method: 'POST', headers: h, body: JSON.stringify({
      p_kode: d.kode, p_jenjang: d.jenjang, p_nilai_mat: d.nilaiMat, p_nilai_bi: d.nilaiBi, p_benar_mat: d.benarMat, p_soal_mat: d.soalMat,
      p_benar_bi: d.benarBi, p_soal_bi: d.soalBi, p_lemah: d.lemah, p_asal: H.asal() }) })
      .then(function (r) { return r.ok; }).catch(function () { return false; });
  };
})(typeof window !== 'undefined' ? window : globalThis);
