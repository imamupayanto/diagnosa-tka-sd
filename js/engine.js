/* Dokter TKA SD - mesin: penyimpanan, kesehatan materi, perkiraan nilai, jadwal 100 hari, dosis harian */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var U = TKA.util, KUNCI = TKA.KUNCI_SIMPAN || 'tkasd_v1';
  var E = TKA.engine = {};

  // ---------- tanggal (pakai tanggal lokal perangkat) ----------
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  E.hariIni = function () { var d = E._now ? E._now() : new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  E.keTgl = function (s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  E.selisih = function (a, b) { return Math.round((E.keTgl(b) - E.keTgl(a)) / 864e5); };
  E.tambah = function (s, n) { var d = E.keTgl(s); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  E.tglIndo = function (s) { var d = E.keTgl(s); return d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); };

  // ---------- penyimpanan ----------
  function awal() {
    return {
      v: 1, akses: null, profil: null, tkaTgl: '2027-04-05',
      ringan: [
        { dari: '2026-12-20', sampai: '2027-01-04', nama: 'Libur semester' },
        { dari: '2027-02-08', sampai: '2027-03-09', nama: 'Ramadhan' },
        { dari: '2027-03-10', sampai: '2027-03-16', nama: 'Lebaran' }
      ],
      riwayat: [], tes: [], harian: {}, lencana: {}, ulang: [], ortu: null, belajar: {}, berjalan: null, seed: Math.floor(Math.random() * 1e9)
    };
  }
  E.S = null;
  E.muat = function () {
    try { E.S = JSON.parse(localStorage.getItem(KUNCI)) || awal(); } catch (e) { E.S = awal(); }
    var a = awal(); for (var k in a) if (!(k in E.S)) E.S[k] = a[k];
    return E.S;
  };
  E.simpan = function () { try { localStorage.setItem(KUNCI, JSON.stringify(E.S)); } catch (e) { /* penyimpanan penuh */ } };
  E.reset = function () { var lama = E.S; E.S = awal(); ['akses', 'ortu', 'perangkat', 'tryout', 'tryoutProfil'].forEach(function (k) { if (lama[k]) E.S[k] = lama[k]; }); E.simpan(); };

  // Kode simpan progres (untuk pindah perangkat)
  var SUMBER = ['diag', 'kontrol', 'sim', 'latihan', 'tryout'];
  E.ekspor = function () {
    var data = JSON.parse(JSON.stringify(E.S)), M = TKA.URUT_MATERI, X = Object.keys(TKA.PENYAKIT), d0 = data.riwayat.length ? data.riwayat[0].d : E.hariIni();
    data.berjalan = null;
    // riwayat diringkas: [hari ke-, materi, benar, sumber, level, pola salah]
    data.r0 = d0;
    data.riwayat = data.riwayat.map(function (h) { return [E.selisih(d0, h.d), M.indexOf(h.m), h.ok, SUMBER.indexOf(h.s), h.l || 2, h.x ? X.indexOf(h.x) : -1, h.p === 'bi' ? h.g : 0]; });
    return 'TKASD1:' + btoa(unescape(encodeURIComponent(JSON.stringify(data))));
  };
  E.impor = function (teks) {
    teks = String(teks).trim();
    if (teks.indexOf('TKASD1:') !== 0) throw new Error('Kode tidak dikenali.');
    var data = JSON.parse(decodeURIComponent(escape(atob(teks.slice(7)))));
    if (!data || data.v !== 1 || !Array.isArray(data.riwayat)) throw new Error('Isi kode rusak.');
    if (data.r0) {
      var M = TKA.URUT_MATERI, X = Object.keys(TKA.PENYAKIT);
      data.riwayat = data.riwayat.map(function (a) { return { d: E.tambah(data.r0, a[0]), m: M[a[1]], p: TKA.MATERI[M[a[1]]].mapel, ok: a[2], s: SUMBER[a[3]] || 'latihan', l: a[4], x: a[5] >= 0 ? X[a[5]] : null, g: a[6] || null }; });
      delete data.r0;
    }
    E.S = data; var a = awal(); for (var k in a) if (!(k in E.S)) E.S[k] = a[k];
    E.simpan();
  };

  // ---------- catatan jawaban ----------
  // Menilai satu jawaban. jawab: pg = index, pgk = array index, bs = array boolean
  E.nilai = function (it, jawab) {
    if (jawab == null) return false;
    if (it.tipe === 'pg') return !!(it.opsi[jawab] && it.opsi[jawab].ok);
    if (it.tipe === 'pgk') {
      for (var i = 0; i < it.opsi.length; i++) if (it.opsi[i].ok !== (jawab.indexOf(i) >= 0)) return false;
      return true;
    }
    if (it.tipe === 'bs') {
      for (var j = 0; j < it.pernyataan.length; j++) if (jawab[j] !== it.pernyataan[j].ok) return false;
      return true;
    }
    return false;
  };
  // Pola kesalahan yang terlihat dari jawaban salah
  E.polaSalah = function (it, jawab) {
    if (jawab == null) return null;
    if (it.tipe === 'pg') { var o = it.opsi[jawab]; return o && !o.ok ? o.lab || 'salah-hitung' : null; }
    if (it.tipe === 'pgk') {
      var salahPilih = null, kurang = false;
      it.opsi.forEach(function (o, i) { var dipilih = jawab.indexOf(i) >= 0; if (dipilih && !o.ok) salahPilih = o.lab; if (!dipilih && o.ok) kurang = true; });
      return salahPilih || (kurang ? 'kompleks-sebagian' : null);
    }
    if (it.tipe === 'bs') {
      for (var j = 0; j < it.pernyataan.length; j++) if (jawab[j] !== it.pernyataan[j].ok) return it.pernyataan[j].lab || 'kompleks-sebagian';
    }
    return null;
  };
  // bantuan: benar setelah melihat petunjuk dihitung belum mandiri, jadi soalnya diulang lagi nanti
  E.catat = function (it, jawab, sumber, bantuan) {
    var ok = E.nilai(it, jawab), mandiri = ok && !bantuan;
    E.S.riwayat.push({ d: E.hariIni(), m: it.materi, p: it.mapel, ok: mandiri ? 1 : 0, s: sumber, g: it.mapel === 'bi' ? it.id : null, l: it.level, x: ok ? null : E.polaSalah(it, jawab) });
    E.S.jumlah = (E.S.jumlah || 0) + 1;
    E.catatUlang(it, mandiri);
    if (E.S.riwayat.length > 2500) E.S.riwayat = E.S.riwayat.slice(-2500);
    return ok;
  };

  // ---------- soal salah diulang setelah 1, 3 dan 7 hari (latihan berjarak) ----------
  var JEDA = [1, 3, 7];
  function kunciUlang(it) { return it.mapel === 'bi' ? (it.bacaan ? 'b:' + it.id : 'g:' + it.materi) : 'm:' + it.materi + ':' + it.gen; }
  E.catatUlang = function (it, ok) {
    var Q = E.S.ulang = E.S.ulang || [], k = it.ulangKey || kunciUlang(it), d = E.hariIni(), e = null, i;
    for (i = 0; i < Q.length; i++) if (Q[i].k === k) { e = Q[i]; break; }
    if (it.ulangKey) {
      if (!e) return;
      if (!ok) { e.t = 0; e.due = E.tambah(d, JEDA[0]); }
      else if (++e.t >= JEDA.length) Q.splice(i, 1);
      else e.due = E.tambah(d, JEDA[e.t]);
      return;
    }
    if (ok) return;
    if (e) { e.t = 0; e.due = E.tambah(d, JEDA[0]); return; }
    Q.push({ k: k, m: it.materi, l: it.level || 2, t: 0, due: E.tambah(d, JEDA[0]) });
    if (Q.length > 20) Q.splice(0, Q.length - 20);
  };
  E.ulangJatuhTempo = function () {
    var d = E.hariIni();
    return (E.S.ulang || []).filter(function (e) { return e.due <= d; }).sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : 0; });
  };
  function salin(o) { var c = {}; for (var k in o) c[k] = o[k]; return c; }
  function soalUlang(r, e) {
    var it = null, p = e.k.split(':');
    if (p[0] === 'b') { var asli = TKA.semuaSoalBI().filter(function (x) { return x.id === p[1]; })[0]; it = asli ? salin(asli) : null; }
    else if (p[0] === 'g') { var gens = TKA.GEN_BI[e.m]; it = gens ? U.pick(r, gens)(r, 2) : null; }
    else it = TKA.soalMat(r, e.m, e.l, p[2] === 'null' ? null : p[2]);
    if (it) { it.ulangKey = e.k; it.ulang = 1; }
    return it;
  }
  E.soalUlang = soalUlang;

  // ---------- kesehatan materi ----------
  E.kesehatan = function (materi) {
    var hs = E.S.riwayat.filter(function (h) { return h.m === materi; }).slice(-12);
    if (hs.length < 3) return { n: hs.length, p: null, status: 'abu', label: 'Belum diperiksa' };
    var b = hs.reduce(function (a, h) { return a + h.ok; }, 0), p = b / hs.length;
    if (p >= 0.75) return { n: hs.length, p: p, status: 'hijau', label: 'Sehat' };
    if (p >= 0.5) return { n: hs.length, p: p, status: 'kuning', label: 'Perlu perhatian' };
    return { n: hs.length, p: p, status: 'merah', label: 'Perlu dilatih' };
  };
  E.peringkatLemah = function () {
    return TKA.URUT_MATERI.map(function (m) { var k = E.kesehatan(m); return { m: m, p: k.p == null ? 0.55 : k.p, k: k }; })
      .sort(function (a, b) { return a.p - b.p; });
  };
  // Fokus misi dikunci untuk satu hari, supaya tidak berubah setelah latihan bebas
  E.peringkatHariIni = function () {
    var rk = E.peringkatLemah(), f = E.S.fokus, d = E.hariIni();
    if (!f || f.d !== d || !f.urut || f.urut.length !== rk.length) { E.S.fokus = { d: d, urut: rk.map(function (x) { return x.m; }) }; E.simpan(); return rk; }
    var peta = {}; rk.forEach(function (x) { peta[x.m] = x; });
    var hasil = f.urut.map(function (m) { return peta[m]; }).filter(Boolean);
    return hasil.length === rk.length ? hasil : rk;
  };
  E.levelUntuk = function (materi) { var k = E.kesehatan(materi); if (k.p == null) return 2; return k.p < 0.5 ? 1 : k.p < 0.75 ? 2 : 3; };

  // Keluhan utama: pola kesalahan paling sering dalam 21 hari terakhir
  E.keluhan = function (maks, hari) {
    var batas = E.tambah(E.hariIni(), -(hari || 21)), cnt = {};
    E.S.riwayat.forEach(function (h) { if (h.x && h.d >= batas) cnt[h.x] = (cnt[h.x] || 0) + 1; });
    return Object.keys(cnt).filter(function (k) { return TKA.PENYAKIT[k]; }).sort(function (a, b) { return cnt[b] - cnt[a]; })
      .slice(0, maks || 3).map(function (k) { return { lab: k, n: cnt[k], nama: TKA.PENYAKIT[k][0], resep: TKA.PENYAKIT[k][1] }; });
  };

  // ---------- perkiraan nilai TKA ----------
  E.perkiraan = function (mapel) {
    // 3 tes terakhir (yang terbaru paling berat) ditambah 60 latihan terakhir, supaya angkanya tidak loncat-loncat
    var tes = E.S.tes.filter(function (t) { return t.skor[mapel] && t.skor[mapel].n; }).slice(-3), W = [0.5, 0.75, 1].slice(-tes.length);
    var Ba = 0, Na = 0; tes.forEach(function (t, i) { Ba += W[i] * t.skor[mapel].b; Na += W[i] * t.skor[mapel].n; });
    var lat = E.S.riwayat.filter(function (h) { return h.p === mapel && h.s === 'latihan'; }).slice(-60);
    var Bl = lat.reduce(function (a, h) { return a + h.ok; }, 0), Nl = lat.length;
    var n = Na + 0.3 * Nl;
    if (Na === 0) return null;
    var p = (Ba + 0.3 * Bl) / n, nilai = Math.round(p * 100);
    var m = Math.max(3, Math.min(15, Math.round(50 / Math.sqrt(n))));
    return { nilai: nilai, bawah: Math.max(0, nilai - m), atas: Math.min(100, nilai + m) };
  };
  E.RATA_NASIONAL = { mat: 43.41, bi: 60.14, tahun: 2026 };
  // Hijau hanya kalau perkiraan terendahnya pun masih jelas di atas rata-rata
  E.zonaNilai = function (p, rata) { return p.nilai < rata ? 'merah' : (p.nilai < rata + 15 || p.bawah < rata + 5) ? 'kuning' : 'hijau'; };
  // Posisi terhadap rata-rata nasional dan target kontrol berikutnya
  E.statusMapel = function (mapel) {
    var p = E.perkiraan(mapel); if (!p) return null;
    var rata = E.RATA_NASIONAL[mapel], gap = Math.round(rata - p.nilai);
    var zona = E.zonaNilai(p, rata);
    var naik = p.nilai < rata ? Math.max(6, Math.round((rata - p.nilai) / 2)) : 5;
    return { p: p, rata: rata, gap: gap, zona: zona, target: Math.min(100, p.nilai + naik), naik: naik,
      label: zona === 'merah' ? 'Di bawah rata-rata nasional' : zona === 'kuning' ? 'Belum aman' : 'Jauh di atas rata-rata' };
  };

  // ---------- jadwal ----------
  E.sisaHari = function () { return E.selisih(E.hariIni(), E.S.tkaTgl); };
  E.hariRingan = function (tgl) {
    tgl = tgl || E.hariIni();
    for (var i = 0; i < E.S.ringan.length; i++) { var r = E.S.ringan[i]; if (tgl >= r.dari && tgl <= r.sampai) return r; }
    return null;
  };
  E.fase = function () {
    var s = E.sisaHari();
    if (s <= 0) return { id: 'selesai', nama: 'Hari TKA', ket: 'Semangat! Tidur cukup, sarapan, dan baca soal pelan-pelan.' };
    if (s <= 14) return { id: 'akhir', nama: 'Tahap 4: Pemantapan', ket: 'Soal campuran semua materi, seperti ujian sungguhan.' };
    if (s <= 28) return { id: 'simulasi', nama: 'Tahap 3: Simulasi', ket: 'Simulasi TKA penuh sudah terbuka. Latihan tetap fokus pada materi yang lemah.' };
    if (s <= 56) return { id: 'kuat', nama: 'Tahap 2: Penguatan', ket: 'Materi yang sudah membaik dijaga, materi lemah terus dilatih.' };
    return { id: 'terapi', nama: 'Tahap 1: Perbaiki yang lemah', ket: 'Fokus menyembuhkan materi yang paling lemah dulu.' };
  };
  E.diagSelesai = function () { return E.S.tes.some(function (t) { return t.jenis === 'diag'; }); };
  E.kontrolBerikut = function () {
    var t = E.S.tes.filter(function (x) { return x.jenis === 'diag' || x.jenis === 'kontrol'; });
    if (!t.length) return null;
    return E.tambah(t[t.length - 1].tgl, 14);
  };
  E.kontrolJatuhTempo = function () { var k = E.kontrolBerikut(); return k && k <= E.hariIni() && E.sisaHari() > 0; };
  E.simTerbuka = function () { return E.diagSelesai() && E.sisaHari() <= 28; };
  E.simDikerjakan = function () { return E.S.tes.filter(function (t) { return t.jenis === 'sim'; }).length; };

  // ---------- membuat soal ----------
  function seedDari(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  E.seedDari = seedDari;
  var MAT = ['pecahan', 'operasi', 'kpk', 'geometri', 'ukur', 'data'], BI = ['tekstual', 'inferensial', 'evaluasi'];
  function soalBiBank(r, materi, sudah, teksDipakai) {
    var bank = TKA.semuaSoalBI().filter(function (it) { return it.materi === materi && !it.sim && (!teksDipakai || teksDipakai.indexOf(it.bacaan) >= 0); });
    var hitung = {}; E.S.riwayat.forEach(function (h) { if (h.p === 'bi') hitung[h.g] = (hitung[h.g] || 0) + 1; });
    bank = U.shuffle(r, bank).filter(function (it) { return !sudah[it.id]; }).sort(function (a, b) { return (hitung[a.id] || 0) - (hitung[b.id] || 0); });
    // kadang pakai soal buatan (fakta/opini, makna kata) agar tidak berulang
    var gens = TKA.GEN_BI[materi];
    if (gens && (!bank.length || (hitung[bank[0].id] || 0) > 0 && r() < 0.5)) return U.pick(r, gens)(r, 2);
    return bank[0] || (gens ? U.pick(r, gens)(r, 2) : null);
  }
  function soalUntuk(r, materi, level, sudah) {
    if (BI.indexOf(materi) >= 0) { var it = soalBiBank(r, materi, sudah); if (it) sudah[it.id] = 1; return it; }
    return TKA.soalMat(r, materi, level);
  }
  // urutkan soal BI menurut teks bacaan agar satu teks dibaca sekali
  function rapikan(items, mudahDulu) {
    var mat = items.filter(function (i) { return i.mapel === 'mat'; }), bi = items.filter(function (i) { return i.mapel === 'bi'; });
    if (mudahDulu) mat.sort(function (a, b) { return (a.level || 2) - (b.level || 2); });
    bi.sort(function (a, b) { return (a.bacaan || 'zz').localeCompare(b.bacaan || 'zz'); });
    return mat.concat(bi);
  }

  // Tes diagnosa awal: sengaja sedikit lebih sulit dari TKA, dan aplikasi mengatakannya terus terang
  // mode: tanpa argumen = lengkap 30 soal; 'kilat' = 12 soal gratis (±15 menit); 'lanjutan' = 18 soal sisanya setelah membeli
  var KILAT_MAT = [0, 2, 4, 5, 7, 9, 12, 14], KILAT_BI = ['t03-2', 't03-3', 't03-4', 't03-5'];
  E.buatDiag = function (mode) {
    var r = U.rng(20270405), items = [];
    var rencana = [['pecahan', 3, 2], ['pecahan', 2, 1], ['operasi', 3, 1], ['operasi', 2, 1], ['kpk', 3, 1], ['kpk', 2, 1],
      ['geometri', 3, 2], ['geometri', 2, 1], ['ukur', 3, 2], ['ukur', 2, 1], ['data', 3, 1], ['data', 2, 1]];
    rencana.forEach(function (x) { for (var i = 0; i < x[2]; i++) { var it = TKA.soalMat(r, x[0], x[1]); it.kilat = KILAT_MAT.indexOf(items.length) >= 0; items.push(it); } });
    TKA.semuaSoalBI().forEach(function (it) { if (['t01', 't02', 't03'].indexOf(it.bacaan) >= 0) { it = Object.assign({}, it, { kilat: KILAT_BI.indexOf(it.id) >= 0 }); items.push(it); } });
    if (mode === 'kilat') return { jenis: 'diag', kilat: true, nama: 'Cek Kilat', items: rapikan(items.filter(function (i) { return i.kilat; })), waktu: { mat: 9 * 60, bi: 6 * 60 } };
    if (mode === 'lanjutan') return { jenis: 'diag', lanjutan: true, nama: 'Pemeriksaan Lengkap', items: rapikan(items.filter(function (i) { return !i.kilat; })), waktu: { mat: 30 * 60, bi: 35 * 60 } };
    return { jenis: 'diag', nama: 'Tes Diagnosa Awal', items: rapikan(items), waktu: { mat: 45 * 60, bi: 45 * 60 } };
  };
  // sudah cek kilat tetapi pemeriksaan lengkapnya belum
  E.diagKilatSaja = function () { return E.S.tes.some(function (t) { return t.jenis === 'diag' && t.kilat; }); };
  E.buatKontrol = function () {
    var r = U.rng(seedDari('kontrol' + E.hariIni() + E.S.seed)), items = [], sudah = {};
    MAT.forEach(function (m) { items.push(TKA.soalMat(r, m, 2)); items.push(TKA.soalMat(r, m, 2)); });
    BI.forEach(function (m) { for (var i = 0; i < 3; i++) { var it = soalUntuk(r, m, 2, sudah); if (it) items.push(it); } });
    return { jenis: 'kontrol', nama: 'Tes Kemajuan 2 Mingguan', items: rapikan(items), waktu: { mat: 25 * 60, bi: 25 * 60 } };
  };
  // 30 soal Matematika seperti ujian resmi (12 di antaranya PG kompleks), dipakai simulasi dan try out akhir pekan
  function matResmi(r, items) {
    var dist = [['pecahan', 6], ['operasi', 5], ['kpk', 4], ['geometri', 6], ['ukur', 5], ['data', 4]];
    // 12 dari 30 soal berformat PG kompleks, seperti contoh soal resmi (9 benar-salah, 3 pilih-banyak)
    var KOMPLEKS = { pecahan: ['pecBs', 'pecSenilai', 'pecBs'], operasi: ['opBs', 'opBs'], kpk: ['kpkBs', 'primaPgk'], geometri: ['geoSifat', 'geoPgk'], ukur: ['ukBs', 'ukPgk'], data: ['datBs'] };
    dist.forEach(function (x) {
      for (var i = 0; i < x[1]; i++) {
        var g = KOMPLEKS[x[0]][i] || null, it = TKA.soalMat(r, x[0], i % 3 === 2 ? 3 : 2, g);
        for (var c = 0; !g && it.tipe !== 'pg' && c < 20; c++) it = TKA.soalMat(r, x[0], i % 3 === 2 ? 3 : 2);
        items.push(it);
      }
    });
    return items;
  }
  E.buatSimulasi = function (ke) {
    var r = U.rng(seedDari('sim' + ke + E.S.seed)), items = [];
    matResmi(r, items);
    // teks khusus simulasi (tidak pernah muncul di latihan harian), 5 teks per simulasi
    var simT = TKA.BACAAN.filter(function (b) { return b.sim; }).map(function (b) { return b.id; });
    var teks = ke % 2 === 1 ? simT.slice(0, 5) : simT.slice(5, 10);
    TKA.semuaSoalBI().forEach(function (it) { if (teks.indexOf(it.bacaan) >= 0) items.push(it); });
    var mat = items.filter(function (i) { return i.mapel === 'mat'; });
    return { jenis: 'sim', nama: 'Simulasi TKA ' + ke, items: U.shuffle(r, mat).concat(rapikan(items).filter(function (i) { return i.mapel === 'bi'; })), waktu: { mat: 75 * 60, bi: 75 * 60 } };
  };

  // ---------- try out akhir pekan ----------
  // Jadwal dihitung dengan jam WIB, apa pun zona waktu HP-nya. Buka Sabtu 00.00 sampai Minggu 23.59 WIB.
  // Formatnya seperti TKA resmi: Matematika 30 soal 75 menit, Bahasa Indonesia 30 soal 75 menit.
  // Tiap mapel dikerjakan sekali per pekan, boleh di hari yang sama atau berbeda.
  // Mode uji (TANPA_KODE atau TKA.UJI_TRYOUT di pratinjau): pekan 'uji' selalu terbuka dan boleh diulang.
  E.wib = function (t) {
    var d = new Date((t != null ? t : (E._now ? E._now().getTime() : Date.now())) + 7 * 36e5);
    return { tgl: d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()), hari: d.getUTCDay() };
  };
  E.tryoutMinggu = function (t) {
    if (TKA.TANPA_KODE || TKA.UJI_TRYOUT) return { buka: true, kunci: 'uji', tampil: 'uji', uji: true, berikut: null };
    var w = E.wib(t), buka = w.hari === 6 || w.hari === 0;
    var sabtu = w.hari === 6 ? w.tgl : w.hari === 0 ? E.tambah(w.tgl, -1) : E.tambah(w.tgl, 6 - w.hari);
    return buka ? { buka: true, kunci: sabtu, tampil: sabtu, berikut: E.tambah(sabtu, 7) } : { buka: false, kunci: null, tampil: E.tambah(sabtu, -7), berikut: sabtu };
  };
  // Nilai 0-100 satu mapel pada catatan try out. Catatan lama (sebelum format resmi) berisi angka benar dari 20 soal.
  E.nilaiTryout = function (r, m) {
    if (!r || r[m] == null) return null;
    if (typeof r[m] === 'number') return Math.round(100 * r[m] / 20);
    return Math.round(100 * r[m].benar / r[m].soal);
  };
  // Teks bacaan yang sudah pernah dibaca anak ini, beserta tanggal terakhirnya.
  E.teksTerbaca = function () {
    var idk = {}, m = {};
    TKA.semuaSoalBI().forEach(function (it) { if (it.bacaan) idk[it.id] = it.bacaan; });
    E.S.riwayat.forEach(function (h) { if (h.g && idk[h.g]) m[idk[h.g]] = h.d; });
    return m;
  };
  E.buatTryout = function (kunci, mapel) {
    var r = U.rng(seedDari('tryout' + kunci + mapel + E.S.seed)), items = [];
    if (mapel === 'mat') {
      matResmi(r, items);
      return { jenis: 'tryout', mapel: 'mat', kunci: kunci, nama: 'Try Out Matematika', items: U.shuffle(r, items), waktu: { mat: 75 * 60 } };
    }
    // 6 teks x 5 soal. Teks yang belum pernah dibaca didahulukan; kalau semua sudah, yang paling lama tidak dibaca.
    var baca = E.teksTerbaca(), semua = TKA.semuaSoalBI();
    var teks = U.shuffle(r, TKA.BACAAN.filter(function (b) { return !b.sim && b.soal.length >= 5; }).map(function (b) { return b.id; }));
    teks.sort(function (a, b) { var x = baca[a] || '', y = baca[b] || ''; return x < y ? -1 : x > y ? 1 : 0; });
    teks.slice(0, 6).forEach(function (id) { semua.filter(function (it) { return it.bacaan === id; }).slice(0, 5).forEach(function (it) { items.push(it); }); });
    return { jenis: 'tryout', mapel: 'bi', kunci: kunci, nama: 'Try Out Bahasa Indonesia', items: items, waktu: { bi: 75 * 60 } };
  };
  E.perangkat = function () {
    if (!E.S.perangkat) {
      var h = '0123456789abcdef', u = '';
      for (var i = 0; i < 32; i++) { var v = Math.floor(Math.random() * 16); if (i === 12) v = 4; if (i === 16) v = (v & 3) | 8; u += h[v] + (i === 7 || i === 11 || i === 15 || i === 19 ? '-' : ''); }
      E.S.perangkat = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : u; E.simpan();
    }
    return E.S.perangkat;
  };

  // Dosis harian: 10 soal (5 di hari ringan), menyasar materi paling lemah.
  // Slot ulangan diisi dulu dengan soal salah yang sudah waktunya diulang.
  // Mode juara: kedua mapel jauh di atas rata-rata, soal dinaikkan ke tingkat tersulit
  E.modeJuara = function () {
    var a = E.statusMapel('mat'), b = E.statusMapel('bi');
    return !!(a && b && a.zona === 'hijau' && b.zona === 'hijau' && a.p.nilai >= 75 && b.p.nilai >= 75);
  };
  // Baru kembali setelah bolong 2 hari belajar berturut-turut: misi diperkecil supaya mudah memulai lagi
  E.baruKembali = function () {
    if (!E.S.mulai || E.dosisSelesai()) return false;
    var bolong = 0;
    for (var i = 1; i <= 7; i++) {
      var d = E.tambah(E.hariIni(), -i); if (d < E.S.mulai) break;
      var h = E.S.harian[d]; if (h && h.dosis) break;
      if (!E.hariRingan(d)) bolong++;
    }
    return bolong >= 2;
  };
  E.targetHariIni = function () {
    if (E.hariRingan()) return { n: 5, jenis: 'ringan' };
    if (E.baruKembali()) return { n: 5, jenis: 'kembali' };
    return { n: E.jumlahMisi(), jenis: E.modeJuara() ? 'juara' : 'biasa' };
  };
  // Misi diatur supaya selesai sekitar 15 menit: dari waktu 2 misi terakhir, 6 sampai 10 soal
  E.jumlahMisi = function () {
    var men = 0, n = 0, k = 0;
    for (var i = 1; i <= 14 && k < 2; i++) { var h = E.S.harian[E.tambah(E.hariIni(), -i)]; if (h && h.menit && h.nDosis) { men += h.menit; n += h.nDosis; k++; } }
    if (!n) return 10;
    return Math.max(6, Math.min(10, Math.round(16 / (men / n))));
  };
  // Pembagian slot misi: 2 soal pembuka dari materi terkuat, lalu materi terlemah, materi kedua, dan soal yang dulu salah
  E.bagiMisi = function (n, juara) {
    var buka = !juara && n >= 6 ? 2 : 0, m = n - buka, c = m >= 7 ? 2 : m >= 5 ? 1 : 0, b = m >= 6 ? 2 : 1;
    var due = E.ulangJatuhTempo().length, dekat = E.sisaHari() <= 14;
    return { buka: buka, a: m - b - c, b: b, c: c, m: m, nU: Math.min(dekat ? 2 : c, due) };
  };
  function buatDosis(jenis) {
    var susul = jenis === 'susulan', ringan = susul ? null : E.hariRingan(), tg = susul ? { n: E.jumlahMisi(), jenis: 'biasa' } : E.targetHariIni(), n = tg.n, rk = E.peringkatHariIni(), s = E.sisaHari();
    var juara = tg.jenis === 'juara', bg = E.bagiMisi(n, juara);
    var r = U.rng(seedDari(jenis + E.hariIni() + E.S.seed)), plan = [], sudah = {}, due = E.ulangJatuhTempo(), nU = bg.nU;
    n = bg.m;
    if (s <= 14) {
      for (var i = 0; i < n - nU; i++) plan.push(rk[i % rk.length].m);
    } else {
      var a = bg.a, b = bg.b, c = bg.c;
      var m1 = rk[0].m, m2 = rk[1].m;
      for (var x = 0; x < a; x++) plan.push(m1);
      for (var y = 0; y < b; y++) plan.push(m2);
      var salah = E.S.riwayat.filter(function (h) { return !h.ok; }).slice(-20);
      for (var z = 0; z < c - nU; z++) plan.push(salah.length ? U.pick(r, salah).m : U.pick(r, TKA.URUT_MATERI));
    }
    var items = plan.map(function (m) { return soalUntuk(r, m, juara ? 3 : E.levelUntuk(m), sudah); });
    due.slice(0, nU).forEach(function (e) { items.push(soalUlang(r, e)); });
    var kuat = rk.filter(function (x) { return BI.indexOf(x.m) < 0; }), pembuka = [];
    for (var o = 0; o < bg.buka && kuat.length; o++) {
      var mk = kuat[kuat.length - 1 - (o % Math.min(2, kuat.length))].m, sp = TKA.soalMat(r, mk, Math.max(1, E.levelUntuk(mk) - 1));
      if (sp) { sp.buka = 1; pembuka.push(sp); }
    }
    var nama = susul ? 'Misi Susulan' : ringan ? 'Misi Ringan (' + ringan.nama + ')' : tg.jenis === 'kembali' ? 'Misi Kembali' : juara ? 'Misi Juara' : 'Misi Hari Ini';
    return { jenis: jenis, nama: nama, items: pembuka.concat(rapikan(items.filter(Boolean), !juara)), latihan: true };
  }
  E.dosisHariIni = function () { return buatDosis('dosis'); };
  E.dosisSusulan = function () { return buatDosis('susulan'); };
  // Hari belajar (bukan hari ringan) yang terlewat dalam 7 hari terakhir, terbaru dulu
  E.hariTerlewat = function () {
    var L = []; if (!E.S.mulai) return L;
    for (var i = 1; i <= 7; i++) {
      var d = E.tambah(E.hariIni(), -i); if (d < E.S.mulai) break;
      var h = E.S.harian[d]; if (!(h && h.dosis) && !E.hariRingan(d)) L.push(d);
    }
    return L;
  };
  // Dosis susulan: paling banyak 1 kali sehari, setelah dosis hari ini selesai
  E.susulanBoleh = function () {
    var h = E.S.harian[E.hariIni()];
    return E.dosisSelesai() && !(h && h.susulan) && E.hariTerlewat().length > 0;
  };
  E.latihanUlang = function () {
    var r = U.rng(seedDari('ulang' + Date.now())), items = E.ulangJatuhTempo().slice(0, 10).map(function (e) { return soalUlang(r, e); }).filter(Boolean);
    return { jenis: 'ulang', nama: 'Ulangi Soal yang Salah', items: rapikan(items), latihan: true };
  };
  // Tantangan campuran: satu soal dari setiap materi ditambah satu dari materi terlemah, satu tingkat lebih sulit
  E.tantangan = function () {
    var r = U.rng(seedDari('tantang' + Date.now())), sudah = {}, ms = TKA.URUT_MATERI.concat([E.peringkatLemah()[0].m]);
    var items = ms.map(function (m) { return soalUntuk(r, m, Math.min(3, E.levelUntuk(m) + 1), sudah); }).filter(Boolean);
    var mat = U.shuffle(r, items.filter(function (i) { return i.mapel === 'mat'; }));
    return { jenis: 'tantangan', nama: 'Tantangan Campuran', items: mat.concat(rapikan(items).filter(function (i) { return i.mapel === 'bi'; })), latihan: true };
  };

  // ---------- Ruang Belajar ----------
  function materiGen(g) { for (var m in TKA.GEN_MAT) if (TKA.GEN_MAT[m].some(function (x) { return x[0].name === g; })) return m; return null; }
  E.latihanPelajaran = function (id) {
    var P = TKA.pelajaran(id), r = U.rng(seedDari('belajar' + id + Date.now())), items = [], sudah = {};
    for (var i = 0; i < 3; i++) {
      var it = null;
      if (P.gen) { var g = P.gen[i % P.gen.length], m = materiGen(g); it = TKA.soalMat(r, m, Math.min(2, E.levelUntuk(m)), g); }
      else { it = soalUntuk(r, P.m, 1, sudah); }
      if (it) items.push(it);
    }
    return { jenis: 'ekstra', nama: 'Latihan: ' + P.judul, items: rapikan(items), latihan: true };
  };
  E.tandaiBelajar = function (id) { (E.S.belajar = E.S.belajar || {})[id] = E.hariIni(); E.simpan(); };
  E.sudahBelajar = function (id) { return !!(E.S.belajar || {})[id]; };
  // Saran pelajaran sebelum dosis: materi terlemah yang merah, utamakan kebiasaan salah terbanyak, belum dibaca 7 hari terakhir
  E.saranBelajar = function (materi) {
    if (E.kesehatan(materi).status !== 'merah') return null;
    var batas = E.tambah(E.hariIni(), -7), B = E.S.belajar || {};
    var belum = function (p) { return !B[p.id] || B[p.id] < batas; };
    var kl = E.keluhan(5);
    for (var i = 0; i < kl.length; i++) { var p = TKA.pelajaranUntukPola(kl[i].lab); if (p && p.m === materi && belum(p)) return p; }
    return TKA.pelajaranMateri(materi).filter(belum)[0] || null;
  };
  // Soal tambahan setelah dosis selesai, untuk satu materi pilihan
  E.latihanMateri = function (materi, jumlah) {
    var r = U.rng(seedDari('ekstra' + materi + Date.now())), items = [], sudah = {};
    for (var i = 0; i < (jumlah || 5); i++) { var it = soalUntuk(r, materi, E.levelUntuk(materi), sudah); if (it) items.push(it); }
    return { jenis: 'ekstra', nama: 'Latihan ' + TKA.MATERI[materi].nama, items: items, latihan: true };
  };
  // Soal kembaran: pola yang sama dengan angka atau soal berbeda
  E.kembaran = function (it) {
    var r = U.rng(seedDari('kembar' + it.id + Date.now()));
    if (it.mapel === 'mat' && it.gen) return TKA.soalMat(r, it.materi, it.level, it.gen);
    var sudah = {}; sudah[it.id] = 1;
    return soalBiBank(r, it.materi, sudah);
  };

  // ---------- hasil tes ----------
  E.simpanHasilTes = function (tes, jawab) {
    var skor = { mat: { b: 0, n: 0 }, bi: { b: 0, n: 0 } }, perMateri = {};
    tes.items.forEach(function (it, i) {
      var ok = E.catat(it, jawab[i], tes.jenis);
      skor[it.mapel].n++; if (ok) skor[it.mapel].b++;
      var pm = perMateri[it.materi] = perMateri[it.materi] || { b: 0, n: 0 }; pm.n++; if (ok) pm.b++;
    });
    var hasil = { jenis: tes.jenis, nama: tes.nama, tgl: E.hariIni(), skor: skor, perMateri: perMateri };
    if (tes.kilat) hasil.kilat = true;
    var lama = tes.lanjutan && E.S.tes.filter(function (t) { return t.jenis === 'diag' && t.kilat; })[0];
    if (lama) {
      // gabungkan dengan cek kilat menjadi satu pemeriksaan lengkap 30 soal
      ['mat', 'bi'].forEach(function (m) { lama.skor[m].b += skor[m].b; lama.skor[m].n += skor[m].n; });
      Object.keys(perMateri).forEach(function (m) { var a = lama.perMateri[m] = lama.perMateri[m] || { b: 0, n: 0 }; a.b += perMateri[m].b; a.n += perMateri[m].n; });
      delete lama.kilat; lama.nama = 'Tes Diagnosa Awal'; lama.tgl = E.hariIni(); hasil = lama;
    } else E.S.tes.push(hasil);
    if (tes.jenis === 'diag' && !E.S.mulai) E.S.mulai = E.hariIni();
    E.cekLencana();
    E.simpan();
    return hasil;
  };
  E.jam = function () { return Date.now(); };
  E.catatDosis = function (benar, jumlah, jenis, ms) {
    var d = E.hariIni(), h = E.S.harian[d] = E.S.harian[d] || { n: 0, b: 0, dosis: 0 };
    h.n += jumlah; h.b += benar; if (jenis === 'dosis') h.dosis = 1;
    if ((jenis === 'dosis' || jenis === 'susulan') && ms && jumlah) { h.menit = Math.round(ms / 6000) / 10; h.nDosis = jumlah; }
    if (jenis === 'susulan') {
      var t = E.hariTerlewat()[0]; h.susulan = 1;
      if (t) { var ht = E.S.harian[t] = E.S.harian[t] || { n: 0, b: 0, dosis: 0 }; ht.dosis = 2; h.susulKe = t; }
    }
    E.cekLencana(); E.simpan();
  };
  E.dosisSelesai = function () { var h = E.S.harian[E.hariIni()]; return !!(h && h.dosis); };

  // Berapa hari dosis dikerjakan dalam n hari terakhir (hari ini ikut dihitung)
  E.hariAktif = function (n) {
    var a = 0, soal = 0, benar = 0;
    for (var i = 0; i < n; i++) { var h = E.S.harian[E.tambah(E.hariIni(), -i)]; if (h) { if (h.dosis) a++; soal += h.n; benar += h.b; } }
    return { hari: a, soal: soal, benar: benar };
  };

  // Runtutan hari belajar: hari ringan yang terlewat tidak memutus runtutan
  E.runtutan = function () {
    if (!E.S.mulai) return 0;
    var d = E.hariIni(), n = 0;
    if (!E.dosisSelesai()) d = E.tambah(d, -1);
    for (var i = 0; i < 400 && d >= E.S.mulai; i++) {
      var h = E.S.harian[d];
      if (h && h.dosis) n++;
      else if (!E.hariRingan(d)) break;
      d = E.tambah(d, -1);
    }
    return n;
  };

  // ---------- lencana ----------
  E.LENCANA = [
    ['diag', '🩺', 'Pemeriksaan Pertama', 'Menyelesaikan tes diagnosa awal'],
    ['r3', '✨', '3 Hari Beruntun', 'Belajar 3 hari berturut-turut'],
    ['r7', '🔥', 'Seminggu Rajin', 'Runtutan belajar 7 hari'],
    ['r30', '🌟', 'Sebulan Tekun', 'Runtutan belajar 30 hari'],
    ['r60', '🏅', 'Dua Bulan Konsisten', 'Runtutan belajar 60 hari'],
    ['kontrol', '📋', 'Rajin Tes Kemajuan', 'Menyelesaikan tes kemajuan 2 mingguan pertama'],
    ['sim', '🎯', 'Siap Tempur', 'Menyelesaikan simulasi TKA penuh pertama'],
    ['sembuh', '💚', 'Sembuh Pertama', 'Satu materi yang tadinya merah atau kuning menjadi hijau'],
    ['semua', '🏆', 'Sehat Semua', 'Semua 9 materi berstatus hijau'],
    ['soal500', '📚', '500 Soal', 'Mengerjakan 500 soal']
  ];
  E.cekLencana = function () {
    var L = E.S.lencana, d = E.hariIni(), beri = function (k) { if (!L[k]) { L[k] = d; E._baru = (E._baru || []).concat(k); } };
    if (E.diagSelesai()) beri('diag');
    var rt = E.runtutan(); if (rt >= 3) beri('r3'); if (rt >= 7) beri('r7'); if (rt >= 30) beri('r30'); if (rt >= 60) beri('r60');
    if (E.S.tes.some(function (t) { return t.jenis === 'kontrol'; })) beri('kontrol');
    if (E.S.tes.some(function (t) { return t.jenis === 'sim'; })) beri('sim');
    if ((E.S.jumlah || E.S.riwayat.length) >= 500) beri('soal500');
    var semua = true;
    TKA.URUT_MATERI.forEach(function (m) {
      var k = E.kesehatan(m);
      if (k.status !== 'hijau') semua = false;
      else {
        // pernah tidak hijau sebelumnya?
        var hs = E.S.riwayat.filter(function (h) { return h.m === m; });
        if (hs.length >= 12) {
          var awal = hs.slice(0, Math.min(12, hs.length - 12) || 6), p = awal.reduce(function (a, h) { return a + h.ok; }, 0) / awal.length;
          if (p < 0.75) beri('sembuh');
        }
      }
    });
    if (semua) beri('semua');
  };
  E.ambilLencanaBaru = function () { var b = E._baru || []; E._baru = []; return b; };
})(typeof window !== 'undefined' ? window : globalThis);
