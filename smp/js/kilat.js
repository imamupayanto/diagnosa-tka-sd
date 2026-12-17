/* Dokter TKA SMP - Kelas Kilat Berhitung (dasar hitung SMP: kali bagi dan operasi campuran, bilangan bulat, pecahan dan persen, persamaan sederhana) serta bintang dan level */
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
  E.KK_TAHAP = ['Kali, bagi, dan operasi campuran', 'Tambah dan kurang bilangan negatif', 'Kali dan bagi bilangan negatif', 'Pecahan dan persen dari bilangan', 'Persamaan satu langkah'];
  E.KK_PUTARAN = 3; E.KK_SOAL = 10; E.KK_LULUS = 9;
  E.KK_X = 4; // tahap persamaan (jawabannya x)
  // Tahap awal: nilai matematika di bawah 20 mulai dari tahap dasar (kali, bagi, operasi campuran), selain itu dari bilangan negatif.
  E.KK_DASAR = 20;
  function tahapAwal(nilai) { return nilai != null && nilai < E.KK_DASAR ? 0 : 1; }
  function nilaiMat() { var st = E.statusMapel('mat'); return st && st.p ? st.p.nilai : null; }
  // Data lama (sebelum ada tahap dasar) digeser satu tahap
  function kkV2() { var k = E.S.kk; if (k && k.aktif && !k.v) { k.tahap = (k.tahap || 0) + 1; k.v = 2; E.simpan(); } }
  E.kkAktif = function () { kkV2(); return !!(E.S.kk && E.S.kk.aktif); };
  E.kkPutaranHariIni = function () { var k = E.S.kk; return (k && k.hari && k.hari[E.hariIni()]) || 0; };
  // Ditentukan sekali, saat program baru dibuka dan belum ada misi: nilai matematika di bawah 30 masuk Kelas Kilat dulu.
  E.kkTentukan = function () {
    if (E.S.kk || !E.diagSelesai()) return;
    var sudahMisi = Object.keys(E.S.harian).some(function (d) { return E.S.harian[d].dosis; });
    var st = E.statusMapel('mat'), nilai = st && st.p ? st.p.nilai : null;
    E.S.kk = (!sudahMisi && nilai != null && nilai < 30) ? { aktif: 1, v: 2, tahap: tahapAwal(nilai), lb: 0, hari: {}, mulai: E.hariIni(), sebab: 'awal', nilai: nilai, putaran: 0 } : { aktif: 0 };
    if (E.S.kk.aktif) E.S.berjalan = null; // misi setengah jalan ditutup, supaya tidak tampil bersama Kelas Kilat
    E.simpan();
  };
  E.kkMasuk = function (sebab) {
    var k = E.S.kk || {};
    E.S.kk = { aktif: 1, v: 2, tahap: tahapAwal(nilaiMat()), lb: 0, hari: k.hari || {}, mulai: E.hariIni(), sebab: sebab || 'tawar', putaran: k.putaran || 0, lulusLama: k.lulus };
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
    var o = [c], pool = acak(calon.filter(function (x, i) { return x !== c && calon.indexOf(x) === i; }));
    while (o.length < 4 && pool.length) o.push(pool.shift());
    for (var d = 3; o.length < 4; d++) if (o.indexOf(c + d) < 0) o.push(c + d);
    return acak(o);
  }
  function bk(n) { return n < 0 ? '(−' + (-n) + ')' : '' + n; } // bilangan di tengah soal
  function nz(a, b) { var n; do { n = ri(a, b); } while (n === 0); return n; }
  function satuSoal(t) {
    var a, b, op, c, calon, teks;
    if (t === 0) {
      var jenis = ri(0, 2);
      if (jenis === 0) { // perkalian
        if (Math.random() < .6) { a = ri(6, 9); b = ri(6, 9); } else { a = ri(12, 25); b = ri(3, 9); }
        op = '×'; c = a * b; teks = a + ' × ' + b;
        calon = [c + a, c - a, c + b, c - b, c + 10, c - 10];
      } else if (jenis === 1) { // pembagian
        b = ri(3, 9); c = ri(4, 15); a = b * c; op = ':'; teks = a + ' : ' + b;
        calon = [c + 1, c - 1, c + 2, c - 2, a - b, c * 2];
      } else { // operasi campuran: kali dan bagi dikerjakan lebih dulu
        var u = ri(0, 3), x1 = ri(2, 9), y1 = ri(2, 9), z1 = ri(2, 20);
        if (u === 0) { teks = z1 + ' + ' + x1 + ' × ' + y1; c = z1 + x1 * y1; calon = [(z1 + x1) * y1, c + 1, c - 1, z1 + x1 + y1]; }
        else if (u === 1) { var bes = x1 * y1 + ri(5, 30); teks = bes + ' − ' + x1 + ' × ' + y1; c = bes - x1 * y1; calon = [(bes - x1) * y1, c + 2, c - 2, bes - x1 - y1]; }
        else if (u === 2) { var bag = x1 * y1; teks = z1 + ' + ' + bag + ' : ' + y1; c = z1 + x1; calon = [(z1 + bag) / y1, c + 1, c - 1, z1 + bag - y1]; }
        else { teks = '(' + z1 + ' + ' + x1 + ') × ' + y1; c = (z1 + x1) * y1; calon = [z1 + x1 * y1, c + y1, c - y1, z1 + x1 + y1]; }
        op = 'campur';
      }
    } else if (t === 1) {
      a = nz(-10, 10); b = nz(-10, 10);
      if (Math.random() < .5) { op = '+'; c = a + b; } else { op = '−'; c = a - b; }
      if (a > 0 && b > 0 && Math.random() < .7) a = -a, c = op === '+' ? a + b : a - b;
      teks = (a < 0 ? '−' + (-a) : a) + ' ' + op + ' ' + bk(b);
      calon = [-c, c + 2, c - 2, op === '+' ? a - b : a + b, -(op === '+' ? a - b : a + b), c + 1, c - 1];
    } else if (t === 2) {
      a = nz(-10, 10); b = nz(-10, 10); if (a > 0 && b > 0) b = -b;
      if (Math.random() < .5) { op = '×'; c = a * b; calon = [-c, a + b, -(a + b), c + a, c - b]; }
      else { op = ':'; c = a; a = c * b; calon = [-c, c + 1, c - 1, -c + 1, b]; }
      teks = (a < 0 ? '−' + (-a) : a) + ' ' + op + ' ' + bk(b);
    } else if (t === 3) {
      if (Math.random() < .5) {
        var p = [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [2, 5], [3, 5]][ri(0, 7)], k = ri(2, 12);
        b = p[1] * k; c = p[0] * k; teks = p[0] + '/' + p[1] + ' dari ' + b;
        calon = [k, b - c, c + k, c - k, p[0] * b, c + p[1]];
      } else {
        var pr = [10, 20, 25, 50, 75, 5, 40][ri(0, 6)], dasar = pr === 75 || pr === 25 ? 4 * ri(2, 25) : pr === 40 || pr === 20 ? 5 * ri(2, 20) : 10 * ri(2, 20);
        if (pr === 5) dasar = 20 * ri(1, 10);
        c = pr * dasar / 100; teks = pr + '% dari ' + dasar;
        calon = [dasar - c, c * 2, c + 5, c - 5, Math.round(c / 2), c + 10];
      }
    } else {
      var x = nz(-9, 12), m = ri(2, 9), j = ri(0, 2);
      if (j === 0) { b = nz(-10, 15); teks = 'x + ' + bk(b) + ' = ' + (x + b); calon = [x + 2 * b, -x, x + 1, x - 1, x + b]; }
      else if (j === 1) { b = ri(2, 15); teks = 'x − ' + b + ' = ' + (x - b); calon = [x - 2 * b, -x, x + 1, x - 1, x - b]; }
      else { teks = m + 'x = ' + (m * x); calon = [m * x - m, -x, x + 1, x - 1, m * m * x]; }
      teks = teks.replace(/= -/, '= −'); c = x;
    }
    return { teks: teks, c: c, a: a, b: b, op: op, opsi: opsi(c, calon.filter(function (v) { return v === Math.round(v); })) };
  }
  E.kkPutaran = function () {
    var t = E.S.kk.tahap, s = [], kunci = {}, coba = 0;
    while (s.length < E.KK_SOAL) { var q = satuSoal(t), k = q.teks; if (!kunci[k] || ++coba > 200) { kunci[k] = 1; s.push(q); } }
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
