/* Jenjang SD/SMP dan kode akses bersama: satu kode membuka keduanya di perangkat yang sama. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var KJ = 'tka_jenjang', KA = 'tka_akses';
  function ambil(k) { try { return G.localStorage.getItem(k); } catch (e) { return null; } }
  function taruh(k, v) { try { G.localStorage.setItem(k, v); } catch (e) { /* penyimpanan mati */ } }
  TKA.jenjang = { ambil: function () { return ambil(KJ); }, simpan: function (j) { taruh(KJ, j); } };
  TKA.aksesBersama = {
    ambil: function () { var h = ambil(KA); return h && (TKA.KODE_HASH || []).indexOf(h) >= 0 ? h : null; },
    simpan: function (h) { if (h) taruh(KA, h); }
  };
  TKA.keJenjang = function (j) {
    TKA.jenjang.simpan(j);
    var diSmp = /\/smp\/[^\/]*$/.test(G.location.pathname);
    G.location.href = (j === 'smp' ? (diSmp ? '' : 'smp/') : (diSmp ? '../' : '')) + 'index.html' + (G.location.search || '');
  };
})(typeof window !== 'undefined' ? window : globalThis);
