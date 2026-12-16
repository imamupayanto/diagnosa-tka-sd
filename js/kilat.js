/* Dokter TKA SD - Kelas Kilat Berhitung (dasar berhitung sebelum soal TKA) serta bintang dan level */
(function (G) {
  var TKA = G.TKA, E = TKA.engine;
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function acak(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // ---------- bintang dan level ----------
  E.LEVEL = [[0, 'Pemula'], [30, 'Penjelajah'], [80, 'Pemberani'], [150, 'Pejuang'], [250, 'Cerdik'], [380, 'Tangguh'], [550, 'Hebat'], [750, 'Bintang Kelas'], [1000, 'Master'], [1300, 'Juara TKA']];
  E.level = function (b) {
    b = b == null ? (E.S.bintang || 0) : b;
    var i = 0; while (i < E.LEVEL.length - 1 && b >= E.LEVEL[i + 1][0]) i++;
    var dari = E.LEVEL[i][0], ke = i < E.LEVEL.length - 1 ? E.LEVEL[i + 1][0] : null;
    return { no: i + 1, nama: E.LEVEL[i][1], bintang: b, dari: dari, ke: ke, pct: ke ? (b - dari) / (ke - dari) : 1 };
  };
  // 1 bintang tiap jawaban benar, bonus 2 tiap 3 benar berturut-turut. Tidak pernah dikurangi.
  E.tambahBintang = function (ok, beruntun) {
    if (!ok) return 0;
    var n = 1 + (beruntun && beruntun % 3 === 0 ? 2 : 0);
    E.S.bintang = (E.S.bintang || 0) + n;
    return n;
  };
  // Level baru yang belum dirayakan (null kalau tidak ada)
  E.levelBaru = function () {
    var L = E.level(), lama = E.S.levelLihat || 1;
    if (L.no > lama) { E.S.levelLihat = L.no; E.simpan(); return L; }
    if (!E.S.levelLihat) E.S.levelLihat = L.no;
    return null;
  };

  // Latihan Bebas setelah misi selesai ikut menebus satu hari bolong (maksimal 1 kali sehari)
  E.tebusHari = function () {
    var h = E.S.harian[E.hariIni()], t = E.hariTerlewat()[0]; if (!h || !t) return false;
    h.susulan = 1; h.susulKe = t; var ht = E.S.harian[t] = E.S.harian[t] || { n: 0, b: 0, dosis: 0 }; ht.dosis = 2;
    E.cekLencana(); E.simpan(); return true;
  };

  // ---------- Kelas Kilat Berhitung ----------
  E.KK_TAHAP = ['Tambah dan kurang sampai 20', 'Tambah dan kurang sampai 100', 'Perkalian 1 sampai 10', 'Pembagian 1 sampai 10'];
  E.KK_PUTARAN = 3; E.KK_SOAL = 10; E.KK_LULUS = 9;
  E.kkAktif = function () { return !!(E.S.kk && E.S.kk.aktif); };
  E.kkPutaranHariIni = function () { var k = E.S.kk; return (k && k.hari && k.hari[E.hariIni()]) || 0; };
  // Ditentukan sekali, saat program baru dibuka dan belum ada misi: nilai matematika di bawah 30 masuk Kelas Kilat dulu.
  E.kkTentukan = function () {
    if (E.S.kk || !E.diagSelesai()) return;
    var sudahMisi = Object.keys(E.S.harian).some(function (d) { return E.S.harian[d].dosis; });
    var st = E.statusMapel('mat'), nilai = st && st.p ? st.p.nilai : null;
    E.S.kk = (!sudahMisi && nilai != null && nilai < 30) ? { aktif: 1, tahap: 0, lb: 0, hari: {}, mulai: E.hariIni(), sebab: 'awal', nilai: nilai, putaran: 0 } : { aktif: 0 };
    if (E.S.kk.aktif) E.S.berjalan = null; // misi setengah jalan ditutup, supaya tidak tampil bersama Kelas Kilat
    E.simpan();
  };
  E.kkMasuk = function (sebab) {
    var k = E.S.kk || {};
    E.S.kk = { aktif: 1, tahap: 0, lb: 0, hari: k.hari || {}, mulai: E.hariIni(), sebab: sebab || 'tawar', putaran: k.putaran || 0, lulusLama: k.lulus };
    E.S.berjalan = null;
    E.simpan();
  };
  // Catat hasil misi atau latihan bebas: 2 latihan berturut-turut dengan matematika di bawah 40% memunculkan tawaran (tidak memaksa).
  E.kkCatatMisi = function (b, n) {
    if (E.kkAktif()) return false;
    var k = E.S.kk = E.S.kk || { aktif: 0 };
    if (n >= 3) k.susah = b / n < 0.4 ? (k.susah || 0) + 1 : 0;
    E.simpan();
    return (k.susah || 0) >= 2;
  };
  E.kkTolak = function () { if (E.S.kk) { E.S.kk.susah = 0; E.simpan(); } };

  function opsi(c, calon) {
    var o = [c], pool = acak(calon.filter(function (x, i) { return x >= 0 && x !== c && calon.indexOf(x) === i; }));
    while (o.length < 4 && pool.length) o.push(pool.shift());
    for (var d = 3; o.length < 4; d++) if (o.indexOf(c + d) < 0) o.push(c + d);
    return acak(o);
  }
  function satuSoal(t) {
    var a, b, op, c, calon;
    if (t === 0) {
      if (Math.random() < .5) { a = ri(1, 19); b = ri(1, 20 - a); op = '+'; c = a + b; } else { a = ri(2, 20); b = ri(1, a); op = '−'; c = a - b; }
      calon = [c + 1, c - 1, c + 2, c - 2, c + 10, c - 10];
    } else if (t === 1) {
      // sebagian besar dengan menyimpan atau meminjam
      if (Math.random() < .5) { do { a = ri(11, 89); b = ri(5, 100 - a); } while (Math.random() < .7 && (a % 10) + (b % 10) < 10); op = '+'; c = a + b; }
      else { do { a = ri(20, 99); b = ri(5, a - 1); } while (Math.random() < .7 && (a % 10) >= (b % 10)); op = '−'; c = a - b; }
      calon = [c + 10, c - 10, c + 1, c - 1, c + 11, c - 9];
    } else if (t === 2) {
      a = ri(2, 10); b = ri(1, 10); op = '×'; c = a * b;
      calon = [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, c + 1, c - 1, c + 10];
    } else {
      b = ri(2, 10); c = ri(1, 10); a = b * c; op = ':';
      calon = [c + 1, c - 1, c + 2, c - 2, b];
    }
    return { a: a, b: b, op: op, c: c, opsi: opsi(c, calon) };
  }
  E.kkPutaran = function () {
    var t = E.S.kk.tahap, s = [], kunci = {}, coba = 0;
    while (s.length < E.KK_SOAL) { var q = satuSoal(t), k = q.a + q.op + q.b; if (!kunci[k] || ++coba > 200) { kunci[k] = 1; s.push(q); } }
    return { tahap: t, soal: s, i: 0, benar: 0, mulai: Date.now(), beruntun: 0, bintang: 0 };
  };
  // Selesai satu putaran: catat, cek naik tahap. Hasil: {naik, lulus, hari, cukup}
  E.kkSelesai = function (P) {
    var k = E.S.kk, d = E.hariIni(), r = { naik: false, lulus: false };
    k.hari = k.hari || {}; k.hari[d] = (k.hari[d] || 0) + 1; k.putaran = (k.putaran || 0) + 1;
    k.lb = P.benar >= E.KK_LULUS ? (k.lb || 0) + 1 : 0;
    if (k.lb >= 2) {
      k.lb = 0;
      if (k.tahap < E.KK_TAHAP.length - 1) { k.tahap++; r.naik = true; }
      else { k.aktif = 0; k.lulus = d; r.lulus = true; }
    }
    var h = E.S.harian[d] = E.S.harian[d] || { n: 0, b: 0, dosis: 0 };
    h.n += P.soal.length; h.b += P.benar; h.kk = (h.kk || 0) + 1;
    if (k.hari[d] >= E.KK_PUTARAN) h.dosis = 1;
    r.hari = k.hari[d]; r.cukup = k.hari[d] >= E.KK_PUTARAN;
    E.cekLencana(); E.simpan();
    return r;
  };
})(typeof window !== 'undefined' ? window : globalThis);
