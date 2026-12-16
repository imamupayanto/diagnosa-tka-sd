/* Dokter TKA SD - pembuat soal Matematika.
   Setiap fungsi membuat soal baru dengan angka acak. Pengecoh dirancang mewakili pola kesalahan. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var U = TKA.util, ri = U.ri, pick = U.pick, shuffle = U.shuffle, gcd = U.gcd, lcm = U.lcm,
    fmt = U.fmt, fr = U.fr, frac = U.frac, mk = U.mk, mkPgk = U.mkPgk, mkBs = U.mkBs;
  var M = 'mat';
  function near(r, v, step) { var d = ri(r, 1, 3) * (step || 1) * (r() < 0.5 ? -1 : 1); return v + d > 0 ? v + d : v + Math.abs(d) + (step || 1); }
  function fill(v, step, satuan) { return function (r) { return [fmt(near(r, v, step)) + (satuan || ''), 'salah-hitung']; }; }
  var NAMA = ['Dina', 'Raka', 'Sari', 'Bima', 'Ayu', 'Fajar', 'Nisa', 'Tono', 'Lala', 'Rudi', 'Mira', 'Andi'];
  var NAMA_LK = ['Raka', 'Bima', 'Fajar', 'Tono', 'Rudi', 'Andi'], NAMA_PR = ['Dina', 'Sari', 'Ayu', 'Nisa', 'Lala', 'Mira'];
  function duaNama(r) { var g = pick(r, [NAMA_LK, NAMA_PR]), a = pick(r, g), b; do { b = pick(r, g); } while (b === a); return [a, b]; }

  // ---------- PECAHAN ----------
  function pecJumlah(r, lv) {
    var dens = [2, 3, 4, 5, 6, 8, 10, 12], b, d;
    do { b = pick(r, dens); d = pick(r, dens); } while (b === d || lcm(b, d) > 24);
    var a = ri(r, 1, b - 1), c = ri(r, 1, d - 1);
    var kurang = lv === 2;
    if (kurang && a / b <= c / d) { var t = a; a = c; c = t; t = b; b = d; d = t; }
    var L = lcm(b, d), x = a * L / b, y = c * L / d, hn = kurang ? x - y : x + y;
    var op = kurang ? '−' : '+';
    var teks;
    if (lv === 3) {
      var nm = pick(r, NAMA);
      teks = nm + ' membeli ' + fr(a, b) + ' kg gula pasir dan ' + fr(c, d) + ' kg gula merah. Berapa kg berat gula yang dibeli ' + nm + ' seluruhnya?';
    } else teks = 'Hasil dari ' + fr(a, b) + ' ' + op + ' ' + fr(c, d) + ' adalah ...';
    var salahN = kurang ? Math.abs(a - c) : a + c, salahD = kurang ? Math.abs(b - d) : b + d;
    return mk(r, {
      mapel: M, materi: 'pecahan', level: lv, gen: 'pecJumlah', teks: teks,
      benar: frac(hn, L),
      salah: [
        salahD ? [frac(salahN || 1, salahD), 'jumlah-penyebut'] : null,
        [frac(kurang ? Math.abs(a - c) || 1 : a + c, b * d), 'jumlah-penyebut'],
        [frac(a * c, b * d), 'salah-kali-pecahan'],
        [frac(hn + 1, L), 'salah-hitung']
      ],
      isi: function (r2) { return [frac(hn + ri(r2, 2, 4), L), 'salah-hitung']; },
      bahas: 'Samakan penyebut dengan KPK dari ' + b + ' dan ' + d + ', yaitu ' + L + '. ' + fr(a, b) + ' = ' + fr(x, L) + ' dan ' + fr(c, d) + ' = ' + fr(y, L) + '. Jadi ' + fr(x, L) + ' ' + op + ' ' + fr(y, L) + ' = ' + fr(hn, L) + (frac(hn, L) !== fr(hn, L) ? ' = ' + frac(hn, L) : '') + '.'
    });
  }

  var PERSEN_SET = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [7, 20], [1, 25], [3, 25], [6, 25], [9, 50], [13, 50], [17, 20], [11, 20]];
  function pecPersen(r, lv) {
    var p = pick(r, PERSEN_SET), n = p[0], d = p[1], v = n / d * 100;
    if (lv === 1) {
      return mk(r, {
        mapel: M, materi: 'pecahan', level: 1, gen: 'pecPersen',
        teks: 'Bentuk persen dari ' + fr(n, d) + ' adalah ...',
        benar: fmt(v) + '%',
        salah: [[String(n) + String(d) + '%', 'persen-salah'], [fmt(v / 10) + '%', 'persen-salah'], [fmt(n * 10) + '%', 'persen-salah'], [fmt(d - n) + '%', 'persen-salah']],
        isi: fill(v, 5, '%'),
        bahas: 'Ubah penyebut menjadi 100: ' + fr(n, d) + ' = ' + fr(v, 100) + ' = ' + fmt(v) + '%.'
      });
    }
    if (lv === 2) {
      return mk(r, {
        mapel: M, materi: 'pecahan', level: 2, gen: 'pecPersen',
        teks: 'Bentuk desimal dari ' + fr(n, d) + ' adalah ...',
        benar: fmt(v / 100),
        salah: [['0,' + n + d, 'persen-salah'], [n + ',' + d, 'persen-salah'], [fmt(v / 1000), 'persen-salah'], [fmt(v / 10), 'persen-salah']],
        bahas: fr(n, d) + ' = ' + fr(v, 100) + ' = ' + fmt(v / 100) + '. Bisa juga dengan membagi ' + n + ' : ' + d + '.'
      });
    }
    // level 3: urutkan pecahan, desimal, persen
    var vals = shuffle(r, PERSEN_SET).slice(0, 8), ch = [];
    for (var i = 0; i < vals.length && ch.length < 3; i++) {
      var vv = vals[i][0] / vals[i][1];
      if (ch.every(function (c) { return Math.abs(c.v - vv) > 0.04; })) ch.push({ n: vals[i][0], d: vals[i][1], v: vv });
    }
    var bentuk = shuffle(r, ['fr', 'dec', 'pct']);
    ch.forEach(function (c, j) {
      c.t = bentuk[j] === 'fr' ? fr(c.n, c.d) : bentuk[j] === 'dec' ? fmt(c.v) : fmt(c.v * 100) + '%';
      c.raw = bentuk[j] === 'fr' ? c.n / c.d : bentuk[j] === 'dec' ? c.v : c.v * 100; // nilai jika dibaca "angkanya saja"
    });
    var asc = ch.slice().sort(function (a, b) { return a.v - b.v; });
    var naive = ch.slice().sort(function (a, b) { return a.raw - b.raw; });
    var join = function (arr) { return arr.map(function (c) { return c.t; }).join('; '); };
    return mk(r, {
      mapel: M, materi: 'pecahan', level: 3, gen: 'pecPersen',
      teks: 'Urutan bilangan berikut dari yang terkecil adalah ...<br><b>' + ch.map(function (c) { return c.t; }).join('&nbsp;&nbsp;&nbsp;') + '</b>',
      benar: join(asc),
      salah: [[join(naive), 'persen-salah'], [join(asc.slice().reverse()), 'salah-hitung'], [join([asc[1], asc[0], asc[2]]), 'persen-salah'], [join([asc[0], asc[2], asc[1]]), 'persen-salah']],
      bahas: 'Ubah semua ke bentuk yang sama, misalnya persen: ' + ch.map(function (c) { return c.t + ' = ' + fmt(c.v * 100) + '%'; }).join(', ') + '. Urutannya: ' + join(asc) + '.'
    });
  }

  function pecBanding(r, lv) {
    var list = [], guard = 0;
    while (list.length < 4 && guard++ < 200) {
      var d = ri(r, 3, 12), n = lv === 1 ? 1 : ri(r, 1, d - 1);
      if (gcd(n, d) !== 1) continue;
      var v = n / d;
      if (list.every(function (x) { return Math.abs(x.v - v) > 0.02; })) list.push({ n: n, d: d, v: v });
    }
    var max = list.reduce(function (a, b) { return b.v > a.v ? b : a; });
    var bigD = list.reduce(function (a, b) { return b.d > a.d ? b : a; });
    var bigN = list.reduce(function (a, b) { return b.n > a.n ? b : a; });
    var salah = [];
    if (bigD !== max) salah.push([fr(bigD.n, bigD.d), 'penyebut-besar']);
    if (bigN !== max && bigN !== bigD) salah.push([fr(bigN.n, bigN.d), 'penyebut-besar']);
    list.forEach(function (x) { if (x !== max) salah.push([fr(x.n, x.d), 'salah-hitung']); });
    return mk(r, {
      mapel: M, materi: 'pecahan', level: lv, gen: 'pecBanding',
      teks: 'Manakah pecahan yang paling besar?',
      benar: fr(max.n, max.d), salah: salah,
      bahas: 'Ubah ke desimal: ' + list.map(function (x) { return fr(x.n, x.d) + ' ≈ ' + fmt(Math.round(x.v * 100) / 100); }).join(', ') + '. Yang terbesar ' + fr(max.n, max.d) + '. Penyebut besar justru membuat bagiannya lebih kecil.'
    });
  }

  function pecDari(r, lv) {
    var d = pick(r, [3, 4, 5, 6, 8]), a = ri(r, 2, d - 1);
    while (gcd(a, d) !== 1) a = ri(r, 1, d - 1);
    if (a === 1) a = d - 1;
    var k = ri(r, 3, 12), T = d * k, bagian = a * k, sisa = T - bagian;
    var hal = pick(r, [['murid di kelas', 'murid', 'suka sepak bola'], ['kue di toko', 'kue', 'sudah terjual'], ['buku di rak', 'buku', 'buku cerita'], ['ayam milik Pak Udin', 'ekor', 'berwarna putih']]);
    var tanyaSisa = lv === 3;
    var teks = 'Ada ' + T + ' ' + hal[0] + '. Sebanyak ' + fr(a, d) + ' bagian ' + hal[2] + '. ' + (tanyaSisa ? 'Berapa ' + hal[1] + ' yang tidak ' + hal[2].replace(/^sudah /, '').replace(/^suka/, 'suka') + '?' : 'Berapa ' + hal[1] + ' yang ' + hal[2] + '?');
    if (tanyaSisa) teks = 'Ada ' + T + ' ' + hal[0] + '. Sebanyak ' + fr(a, d) + ' bagian ' + hal[2] + ', sisanya tidak. Berapa banyaknya yang tidak ' + hal[2] + '?';
    var benar = tanyaSisa ? sisa : bagian;
    return mk(r, {
      mapel: M, materi: 'pecahan', level: lv, gen: 'pecDari', teks: teks,
      benar: fmt(benar),
      salah: [tanyaSisa ? [fmt(bagian), 'salah-operasi-cerita'] : null, [fmt(k), 'lupa-kali-pembilang'], [fmt(T * a), 'salah-kali-pecahan'], [fmt(Math.round(T / a)), 'salah-kali-pecahan'], tanyaSisa ? [fmt(T - k), 'lupa-kali-pembilang'] : null],
      isi: fill(benar, 2),
      bahas: fr(a, d) + ' dari ' + T + ' = ' + T + ' : ' + d + ' × ' + a + ' = ' + bagian + '.' + (tanyaSisa ? ' Yang tidak = ' + T + ' − ' + bagian + ' = ' + sisa + '.' : '')
    });
  }

  function pecSenilai(r, lv) {
    var bases = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [1, 4], [4, 5], [5, 6]];
    var b = pick(r, bases), n = b[0], d = b[1];
    var ks = shuffle(r, [2, 3, 4, 5, 6]).slice(0, 2);
    var opsi = ks.map(function (k) { return { t: fr(n * k, d * k), ok: true }; });
    var t1 = ri(r, 1, 4), t2 = t1 + ri(r, 1, 3);
    opsi.push({ t: fr(n + t1, d + t1), ok: false, lab: 'senilai-tambah' });
    opsi.push({ t: fr(n * 2, d + 2), ok: false, lab: 'senilai-tambah' });
    if (lv >= 2) opsi.push({ t: fr(d, n) === fr(n, d) ? fr(n + t2, d + t2) : fr(d * 2, n * 2), ok: false, lab: 'salah-kali-pecahan' });
    return mkPgk(r, {
      mapel: M, materi: 'pecahan', level: lv, gen: 'pecSenilai',
      teks: 'Pilih <b>semua</b> pecahan yang senilai dengan ' + fr(n, d) + '. (Jawaban bisa lebih dari satu)',
      opsi: opsi,
      bahas: 'Pecahan senilai didapat dengan mengali pembilang dan penyebut dengan angka yang sama: ' + ks.map(function (k) { return fr(n, d) + ' = ' + fr(n * k, d * k) + ' (dikali ' + k + ')'; }).join(', ') + '. Menambah angka yang sama tidak menghasilkan pecahan senilai.'
    });
  }

  function pecKali(r, lv) {
    var a, b, c, d;
    do { b = ri(r, 2, 9); d = ri(r, 2, 9); a = ri(r, 1, b - 1); c = ri(r, 1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1 || (a === c && b === d));
    var bagi = lv === 3;
    var hn = bagi ? a * d : a * c, hd = bagi ? b * c : b * d;
    return mk(r, {
      mapel: M, materi: 'pecahan', level: lv, gen: 'pecKali',
      teks: 'Hasil dari ' + fr(a, b) + (bagi ? ' : ' : ' × ') + fr(c, d) + ' adalah ...',
      benar: frac(hn, hd),
      salah: bagi ? [[frac(a * c, b * d), 'salah-kali-pecahan'], [frac(b * c, a * d), 'salah-kali-pecahan'], [frac(a * d + 1, b * c), 'salah-hitung'], [frac(a + c, b + d), 'jumlah-penyebut']]
        : [[frac(a * d, b * c), 'salah-kali-pecahan'], [frac(a + c, b + d), 'jumlah-penyebut'], [frac(a * c, b + d), 'salah-kali-pecahan'], [frac(a * c + 1, b * d), 'salah-hitung']],
      isi: function (r2) { return [frac(hn + ri(r2, 1, 5), hd + ri(r2, 0, 3)), 'salah-hitung']; },
      bahas: bagi ? 'Membagi pecahan = mengali dengan kebalikannya: ' + fr(a, b) + ' × ' + fr(d, c) + ' = ' + fr(a * d, b * c) + (frac(hn, hd) !== fr(a * d, b * c) ? ' = ' + frac(hn, hd) : '') + '.'
        : 'Kalikan pembilang dengan pembilang, penyebut dengan penyebut: ' + fr(a + ' × ' + c, b + ' × ' + d) + ' = ' + fr(a * c, b * d) + (frac(hn, hd) !== fr(a * c, b * d) ? ' = ' + frac(hn, hd) : '') + '.'
    });
  }

  // ---------- OPERASI HITUNG ----------
  function opUrutan(r, lv) {
    var a, b, c, d, teks, benar, ltr, bahas, g = 0;
    while (g++ < 100) {
      if (lv === 1) {
        a = ri(r, 5, 40); b = ri(r, 2, 9); c = ri(r, 2, 9);
        benar = a + b * c; ltr = (a + b) * c; teks = a + ' + ' + b + ' × ' + c;
        bahas = 'Kali dulu: ' + b + ' × ' + c + ' = ' + (b * c) + '. Lalu ' + a + ' + ' + (b * c) + ' = ' + benar + '.';
      } else if (lv === 2) {
        b = ri(r, 3, 9); c = ri(r, 3, 9); a = b * c + ri(r, 5, 60); d = ri(r, 2, 30);
        benar = a - b * c + d; ltr = (a - b) * c + d; teks = a + ' − ' + b + ' × ' + c + ' + ' + d;
        bahas = 'Kali dulu: ' + b + ' × ' + c + ' = ' + (b * c) + '. Lalu dari kiri: ' + a + ' − ' + (b * c) + ' + ' + d + ' = ' + benar + '.';
      } else {
        a = ri(r, 12, 40); b = ri(r, 3, 12); d = ri(r, 2, 9); c = d * ri(r, 3, 15);
        if ((a * b - c) % d !== 0 || a * b - c <= 0) continue;
        benar = a * b - c / d; ltr = (a * b - c) / d; teks = a + ' × ' + b + ' − ' + c + ' : ' + d;
        bahas = 'Kali dan bagi dulu: ' + a + ' × ' + b + ' = ' + (a * b) + ' dan ' + c + ' : ' + d + ' = ' + (c / d) + '. Lalu ' + (a * b) + ' − ' + (c / d) + ' = ' + benar + '.';
      }
      if (ltr !== benar && ltr > 0) break;
    }
    return mk(r, {
      mapel: M, materi: 'operasi', level: lv, gen: 'opUrutan',
      teks: 'Hasil dari ' + teks + ' adalah ...', benar: fmt(benar),
      salah: [[fmt(ltr), 'urutan-operasi'], [fmt(benar + 10), 'salah-hitung'], [fmt(Math.abs(benar - ri(r, 2, 9))), 'salah-hitung']],
      isi: fill(benar, 1), bahas: bahas
    });
  }

  function opCerita(r, lv) {
    var kotak = ri(r, 12, 48), isi = ri(r, 12, 36), kelas = pick(r, [4, 6, 8, 12]);
    var total = kotak * isi;
    while (total % kelas !== 0) { isi++; total = kotak * isi; }
    var rusak = 0;
    if (lv === 3) { rusak = kelas * ri(r, 2, 6); }
    var benar, teks, salah, bahas;
    if (lv === 1) {
      benar = total;
      teks = 'Sebuah sekolah membeli ' + kotak + ' kotak buku tulis. Setiap kotak berisi ' + isi + ' buku. Berapa banyak buku tulis seluruhnya?';
      salah = [[fmt(kotak + isi), 'salah-operasi-cerita'], [fmt(total + 10 * ri(r, 1, 4)), 'salah-hitung'], [fmt(total - isi), 'salah-hitung']];
      bahas = kotak + ' × ' + isi + ' = ' + fmt(total) + ' buku.';
    } else {
      benar = (total - rusak) / kelas;
      teks = 'Sebuah sekolah membeli ' + kotak + ' kotak buku tulis. Setiap kotak berisi ' + isi + ' buku. ' + (rusak ? rusak + ' buku ternyata rusak. Buku yang baik ' : 'Buku ') + 'dibagikan sama rata ke ' + kelas + ' kelas. Setiap kelas mendapat berapa buku?';
      salah = [[fmt(total), 'salah-operasi-cerita'], [fmt(Math.round(total / kelas)), rusak ? 'salah-operasi-cerita' : 'salah-hitung'], [fmt(Math.round((kotak + isi) / kelas * 10) / 10), 'salah-operasi-cerita'], [fmt(benar + kelas), 'salah-hitung']];
      bahas = 'Jumlah buku: ' + kotak + ' × ' + isi + ' = ' + fmt(total) + '. ' + (rusak ? 'Dikurangi yang rusak: ' + fmt(total) + ' − ' + rusak + ' = ' + fmt(total - rusak) + '. ' : '') + 'Dibagi ' + kelas + ' kelas: ' + fmt(total - rusak) + ' : ' + kelas + ' = ' + fmt(benar) + ' buku.';
    }
    return mk(r, { mapel: M, materi: 'operasi', level: lv, gen: 'opCerita', teks: teks, benar: fmt(benar), salah: salah, isi: fill(benar, 3), bahas: bahas });
  }

  function opBs(r, lv) {
    var pool = [];
    function add(t, ok, lab) { pool.push({ t: t, ok: ok, lab: lab }); }
    var a = ri(r, 11, 49), b = ri(r, 3, 9);
    add(fmt(a * 25) + ' × 4 = ' + fmt(a * 100), true, 'salah-hitung');
    var c = ri(r, 2, 9), d = ri(r, 2, 9), e = c * d * ri(r, 2, 5);
    add(e + ' : ' + c + ' × ' + d + ' = ' + (e / c * d), true, 'urutan-operasi');
    var x = ri(r, 3, 9), y = ri(r, 3, 9), z = ri(r, 10, 40);
    add(z + ' + ' + x + ' × ' + y + ' = ' + ((z + x) * y), false, 'urutan-operasi');
    var p = ri(r, 101, 899), q = ri(r, 101, 899);
    add(fmt(p) + ' + ' + fmt(q) + ' = ' + fmt(p + q + (r() < 0.5 ? 10 : 100)), false, 'salah-hitung');
    var m = ri(r, 12, 30) * 10, n = ri(r, 2, 6);
    add(fmt(m * n) + ' : ' + n + ' = ' + fmt(m), true, 'salah-hitung');
    add(fmt(b * 1000) + ' − ' + fmt(b * 100) + ' = ' + fmt(b * 900), true, 'salah-hitung');
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, {
      mapel: M, materi: 'operasi', level: lv, gen: 'opBs',
      teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.',
      pernyataan: pn,
      bahas: 'Ingat: kali dan bagi dikerjakan sebelum tambah dan kurang. Kali dan bagi yang berdampingan dikerjakan dari kiri. ' + pn.filter(function (s) { return !s.ok; }).map(function (s) { return '"' + s.t + '" salah.'; }).join(' ')
    });
  }

  function opTaksir(r, lv) {
    var a = ri(r, 2, 9) * 10 + pick(r, [-2, -1, 1, 2, 3, 4, -3, -4]), b = ri(r, 2, 9) * 10 + pick(r, [-2, -1, 1, 2, -3, 3]);
    var ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10;
    var wrongA = a % 10 >= 5 ? ra - 10 : ra + 10;
    return mk(r, {
      mapel: M, materi: 'operasi', level: lv, gen: 'opTaksir',
      teks: 'Hasil taksiran ' + a + ' × ' + b + ' dengan membulatkan setiap bilangan ke puluhan terdekat adalah ...',
      benar: fmt(ra * rb),
      salah: [[fmt(a * b), 'pembulatan'], [fmt(wrongA * rb), 'pembulatan'], [fmt(ra * (b % 10 >= 5 ? rb - 10 : rb + 10)), 'pembulatan'], [fmt(ra + rb), 'salah-operasi-cerita']],
      bahas: a + ' dibulatkan menjadi ' + ra + ', ' + b + ' dibulatkan menjadi ' + rb + '. Taksirannya ' + ra + ' × ' + rb + ' = ' + fmt(ra * rb) + '.'
    });
  }

  // ---------- KPK, FPB, FAKTOR ----------
  var PAS_KPK = [[4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [12, 18], [9, 12], [6, 10], [12, 16], [15, 20], [4, 10], [8, 10]];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function tglPlus(tgl, bln, plus) {
    var dt = new Date(2027, bln, tgl + plus);
    return dt.getDate() + ' ' + BULAN[dt.getMonth()];
  }
  function kpkCerita(r, lv) {
    var p = pick(r, PAS_KPK), a = p[0], b = p[1], K = lcm(a, b), F = gcd(a, b);
    var dn = duaNama(r), n1 = dn[0], n2 = dn[1];
    if (lv === 3) {
      var tg = ri(r, 1, 12), bl = ri(r, 0, 2);
      return mk(r, {
        mapel: M, materi: 'kpk', level: 3, gen: 'kpkCerita',
        teks: n1 + ' berenang setiap ' + a + ' hari sekali, sedangkan ' + n2 + ' setiap ' + b + ' hari sekali. Mereka berenang bersama pada tanggal ' + tg + ' ' + BULAN[bl] + '. Mereka akan berenang bersama lagi pada tanggal ...',
        benar: tglPlus(tg, bl, K),
        salah: [[tglPlus(tg, bl, F), 'kpk-fpb-tertukar'], [tglPlus(tg, bl, a * b), 'kali-langsung'], [tglPlus(tg, bl, a + b), 'salah-hitung'], [tglPlus(tg, bl, K + 1), 'salah-hitung']],
        bahas: 'KPK dari ' + a + ' dan ' + b + ' adalah ' + K + '. Jadi ' + K + ' hari setelah ' + tg + ' ' + BULAN[bl] + ', yaitu ' + tglPlus(tg, bl, K) + '.'
      });
    }
    var cer = pick(r, [['Lampu merah menyala setiap ' + a + ' detik dan lampu biru setiap ' + b + ' detik. Kedua lampu baru saja menyala bersamaan. Setelah berapa detik keduanya menyala bersamaan lagi?', ' detik'],
    [n1 + ' les menggambar setiap ' + a + ' hari dan ' + n2 + ' setiap ' + b + ' hari. Hari ini mereka les bersama. Setelah berapa hari mereka les bersama lagi?', ' hari']]);
    return mk(r, {
      mapel: M, materi: 'kpk', level: lv, gen: 'kpkCerita', teks: cer[0],
      benar: K + cer[1],
      salah: [[F + cer[1], 'kpk-fpb-tertukar'], [a * b + cer[1], 'kali-langsung'], [(a + b) + cer[1], 'salah-hitung'], [(K * 2) + cer[1], 'salah-hitung']],
      bahas: 'Kelipatan ' + a + ': ' + [1, 2, 3, 4, 5].map(function (i) { return a * i; }).join(', ') + ', ... Kelipatan ' + b + ': ' + [1, 2, 3, 4].map(function (i) { return b * i; }).join(', ') + ', ... Kelipatan sama terkecil (KPK) = ' + K + '.'
    });
  }
  var PAS_FPB = [[24, 36], [18, 30], [32, 48], [45, 60], [28, 42], [36, 54], [24, 40], [30, 45], [42, 56], [48, 72], [20, 50], [27, 36]];
  function fpbCerita(r, lv) {
    var p = pick(r, PAS_FPB), a = p[0], b = p[1], F = gcd(a, b), K = lcm(a, b);
    var buah = pick(r, [['apel', 'jeruk', 'keranjang'], ['buku tulis', 'pensil', 'paket'], ['roti', 'susu kotak', 'kantong']]);
    var tanyaIsi = lv >= 2;
    var teks = 'Bu Rina punya ' + a + ' ' + buah[0] + ' dan ' + b + ' ' + buah[1] + '. Semuanya akan dimasukkan ke ' + buah[2] + ' sebanyak-banyaknya dengan isi yang sama. ' + (tanyaSi(tanyaIsi) ? 'Setiap ' + buah[2] + ' berisi berapa ' + buah[0] + '?' : 'Berapa banyak ' + buah[2] + ' yang dibutuhkan?');
    function tanyaSi(x) { return x; }
    var benar = tanyaIsi ? a / F : F;
    var salah = tanyaIsi ? [[String(F), 'salah-operasi-cerita'], [String(b / F), 'detail-tertukar' === '' ? '' : 'salah-hitung'], [String(a / (F / 2 === Math.floor(F / 2) ? F / 2 : 1)), 'faktor-kelipatan'], [String(K), 'kpk-fpb-tertukar']]
      : [[String(K), 'kpk-fpb-tertukar'], [String(F / 2 === Math.floor(F / 2) ? F / 2 : F * 2), 'faktor-kelipatan'], [String(a + b), 'salah-hitung'], [String(b - a), 'salah-hitung']];
    return mk(r, {
      mapel: M, materi: 'kpk', level: lv, gen: 'fpbCerita', teks: teks, benar: String(benar), salah: salah,
      isi: fill(benar, 1),
      bahas: '"Sebanyak-banyaknya dengan isi sama" artinya FPB. FPB dari ' + a + ' dan ' + b + ' = ' + F + ', jadi ada ' + F + ' ' + buah[2] + '.' + (tanyaIsi ? ' Setiap ' + buah[2] + ' berisi ' + a + ' : ' + F + ' = ' + (a / F) + ' ' + buah[0] + '.' : '')
    });
  }
  function faktorPgk(r, lv) {
    var N = pick(r, [12, 18, 20, 24, 30, 36, 40, 42, 48]);
    var fak = []; for (var i = 2; i < N; i++) if (N % i === 0) fak.push(i);
    var benar = shuffle(r, fak).slice(0, ri(r, 2, 3));
    var non = []; for (var j = 3; j < N; j++) if (N % j !== 0) non.push(j);
    var opsi = benar.map(function (f) { return { t: String(f), ok: true }; });
    opsi.push({ t: String(N * 2), ok: false, lab: 'faktor-kelipatan' });
    opsi.push({ t: String(pick(r, non)), ok: false, lab: 'salah-hitung' });
    if (lv >= 2) opsi.push({ t: String(N * 3), ok: false, lab: 'faktor-kelipatan' });
    return mkPgk(r, {
      mapel: M, materi: 'kpk', level: lv, gen: 'faktorPgk',
      teks: 'Pilih <b>semua</b> bilangan yang merupakan <b>faktor</b> dari ' + N + '. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Faktor ' + N + ' adalah bilangan yang membagi habis ' + N + ': 1, ' + fak.join(', ') + ', ' + N + '. Bilangan seperti ' + (N * 2) + ' adalah kelipatan, bukan faktor.'
    });
  }
  function sup(n) { return n === 1 ? '' : '<sup>' + n + '</sup>'; }
  function faktorisasi(N) { var f = {}, n = N, p = 2; while (n > 1) { while (n % p === 0) { f[p] = (f[p] || 0) + 1; n /= p; } p++; } return f; }
  function faktorPrima(r, lv) {
    var N = pick(r, [24, 36, 48, 60, 72, 90, 100, 120, 84, 150]);
    var f = faktorisasi(N), ps = Object.keys(f).map(Number);
    var tulis = function (ff) { return Object.keys(ff).map(Number).sort(function (a, b) { return a - b; }).map(function (p) { return p + sup(ff[p]); }).join(' × '); };
    var w1 = {}; ps.forEach(function (p) { w1[p] = f[p]; });
    if (ps.length >= 2) { var t = w1[ps[0]]; w1[ps[0]] = w1[ps[1]]; w1[ps[1]] = t; } else w1[ps[0]]++;
    var w2 = {}; ps.forEach(function (p) { w2[p] = f[p]; }); w2[ps[0]] = Math.max(1, w2[ps[0]] - 1);
    var a1 = 2, rest = N / 2;
    return mk(r, {
      mapel: M, materi: 'kpk', level: lv, gen: 'faktorPrima',
      teks: 'Faktorisasi prima dari ' + N + ' adalah ...', benar: tulis(f),
      salah: [[tulis(w1), 'salah-hitung'], [a1 + ' × ' + rest, 'faktor-kelipatan'], [tulis(w2), 'salah-hitung']],
      isi: function (rr) {
        var w = {}; ps.forEach(function (p) { w[p] = f[p]; });
        var p = pick(rr, ps.concat([3, 7]));
        w[p] = (w[p] || 0) + (rr() < 0.5 && w[p] > 1 ? -1 : 1);
        return [tulis(w), 'salah-hitung'];
      },
      bahas: 'Bagi terus dengan bilangan prima (2, 3, 5, ...) sampai habis. ' + N + ' = ' + tulis(f) + '. Bilangan ' + rest + ' bukan bilangan prima, jadi "2 × ' + rest + '" belum faktorisasi prima.'
    });
  }

  // ---------- GEOMETRI ----------
  function geoPersegiPanjang(r, lv) {
    var p = ri(r, 6, 25), l = ri(r, 3, p - 1), L = p * l, K = 2 * (p + l);
    if (lv === 3) {
      var s = ri(r, 2, Math.min(l - 1, 6));
      var sisa = L - s * s;
      return mk(r, {
        mapel: M, materi: 'geometri', level: 3, gen: 'geoPersegiPanjang',
        teks: 'Sebuah karton berbentuk persegi panjang berukuran ' + p + ' cm × ' + l + ' cm. Di salah satu pojoknya dipotong persegi dengan sisi ' + s + ' cm. Berapa luas karton yang tersisa?',
        benar: sisa + ' cm²',
        salah: [[L + ' cm²', 'bangun-gabungan'], [(L + s * s) + ' cm²', 'bangun-gabungan'], [(L - 4 * s) + ' cm²', 'keliling-luas'], [K + ' cm²', 'keliling-luas']],
        bahas: 'Luas karton awal ' + p + ' × ' + l + ' = ' + L + ' cm². Luas potongan ' + s + ' × ' + s + ' = ' + (s * s) + ' cm². Sisa = ' + L + ' − ' + (s * s) + ' = ' + sisa + ' cm².'
      });
    }
    var tanyaK = r() < 0.5;
    var teks = lv === 1 ? (tanyaK ? 'Keliling persegi panjang dengan panjang ' + p + ' cm dan lebar ' + l + ' cm adalah ...' : 'Luas persegi panjang dengan panjang ' + p + ' cm dan lebar ' + l + ' cm adalah ...')
      : (tanyaK ? 'Sebuah kebun berbentuk persegi panjang berukuran ' + p + ' m × ' + l + ' m akan dipagari di sekelilingnya. Berapa meter pagar yang dibutuhkan?' : 'Lantai kamar berukuran ' + p + ' m × ' + l + ' m akan ditutup karpet seluruhnya. Berapa luas karpet yang dibutuhkan?');
    var sat = lv === 1 ? 'cm' : 'm';
    return mk(r, {
      mapel: M, materi: 'geometri', level: lv, gen: 'geoPersegiPanjang', teks: teks + TKA.gb.persegiPanjang(p, l, sat),
      benar: tanyaK ? K + ' ' + sat : L + ' ' + sat + '²',
      salah: tanyaK ? [[L + ' ' + sat, 'keliling-luas'], [(p + l) + ' ' + sat, 'keliling-luas'], [(2 * p + l) + ' ' + sat, 'salah-hitung']]
        : [[K + ' ' + sat + '²', 'keliling-luas'], [(p + l) + ' ' + sat + '²', 'keliling-luas'], [(L + p) + ' ' + sat + '²', 'salah-hitung']],
      bahas: tanyaK ? 'Keliling = 2 × (p + l) = 2 × (' + p + ' + ' + l + ') = ' + K + ' ' + sat + '.' : 'Luas = p × l = ' + p + ' × ' + l + ' = ' + L + ' ' + sat + '².'
    });
  }
  function geoSegitiga(r, lv) {
    var a = ri(r, 4, 24), t = ri(r, 3, 18);
    if ((a * t) % 2) a++;
    var L = a * t / 2;
    var teks = lv === 1 ? 'Luas segitiga dengan alas ' + a + ' cm dan tinggi ' + t + ' cm adalah ...'
      : 'Sebuah bendera berbentuk segitiga memiliki alas ' + a + ' cm dan tinggi ' + t + ' cm. Berapa luas kain bendera itu?';
    return mk(r, {
      mapel: M, materi: 'geometri', level: lv, gen: 'geoSegitiga', teks: teks + TKA.gb.segitiga(a, t, 'cm'),
      benar: fmt(L) + ' cm²', salah: [[fmt(a * t) + ' cm²', 'lupa-setengah'], [fmt(a + t) + ' cm²', 'keliling-luas'], [fmt(L / 2) + ' cm²', 'salah-hitung'], [fmt(2 * (a + t)) + ' cm²', 'keliling-luas']],
      bahas: 'Luas segitiga = alas × tinggi : 2 = ' + a + ' × ' + t + ' : 2 = ' + fmt(L) + ' cm².'
    });
  }
  function geoVolume(r, lv) {
    if (lv === 1) {
      var s = ri(r, 3, 12);
      return mk(r, {
        mapel: M, materi: 'geometri', level: 1, gen: 'geoVolume', teks: 'Volume kubus dengan panjang rusuk ' + s + ' cm adalah ...' + TKA.gb.kubus(s, 'cm'),
        benar: fmt(s * s * s) + ' cm³', salah: [[fmt(s * 3) + ' cm³', 'volume-salah'], [fmt(s * s) + ' cm³', 'volume-salah'], [fmt(6 * s * s) + ' cm³', 'volume-salah'], [fmt(12 * s) + ' cm³', 'sifat-bangun']],
        bahas: 'Volume kubus = s × s × s = ' + s + ' × ' + s + ' × ' + s + ' = ' + fmt(s * s * s) + ' cm³.'
      });
    }
    var p = ri(r, 5, 20), l = ri(r, 3, 12), t = ri(r, 3, 15);
    if (lv === 3) {
      p = pick(r, [40, 50, 60, 80, 100]); l = pick(r, [20, 25, 30, 40]); t = pick(r, [20, 30, 40, 50]);
      var cm3 = p * l * t;
      return mk(r, {
        mapel: M, materi: 'geometri', level: 3, gen: 'geoVolume',
        teks: 'Sebuah akuarium berbentuk balok berukuran panjang ' + p + ' cm, lebar ' + l + ' cm, dan tinggi ' + t + ' cm. Jika diisi air sampai penuh, berapa liter air di dalamnya? (1 liter = 1.000 cm³)' + TKA.gb.balok(p, l, t, 'cm'),
        benar: fmt(cm3 / 1000) + ' liter', salah: [[fmt(cm3) + ' liter', 'konversi-satuan'], [fmt(cm3 / 100) + ' liter', 'konversi-satuan'], [fmt((p + l + t)) + ' liter', 'volume-salah'], [fmt(p * l / 1000 * 10) + ' liter', 'volume-salah']],
        bahas: 'Volume = ' + p + ' × ' + l + ' × ' + t + ' = ' + fmt(cm3) + ' cm³. Karena 1 liter = 1.000 cm³, maka ' + fmt(cm3) + ' : 1.000 = ' + fmt(cm3 / 1000) + ' liter.'
      });
    }
    return mk(r, {
      mapel: M, materi: 'geometri', level: 2, gen: 'geoVolume', teks: 'Sebuah kotak berbentuk balok berukuran ' + p + ' cm × ' + l + ' cm × ' + t + ' cm. Volume kotak itu adalah ...' + TKA.gb.balok(p, l, t, 'cm'),
      benar: fmt(p * l * t) + ' cm³', salah: [[fmt(p + l + t) + ' cm³', 'volume-salah'], [fmt(2 * (p * l + p * t + l * t)) + ' cm³', 'volume-salah'], [fmt(p * l) + ' cm³', 'volume-salah']],
      bahas: 'Volume balok = p × l × t = ' + p + ' × ' + l + ' × ' + t + ' = ' + fmt(p * l * t) + ' cm³.'
    });
  }
  function geoLingkaran(r, lv) {
    var rr = pick(r, [7, 14, 21, 28, 35]), d = 2 * rr;
    var luas = 22 * rr * rr / 7, kel = 22 * d / 7;
    var tanyaL = lv === 3 ? true : r() < 0.5;
    var pakaiD = lv === 3;
    var teks = (tanyaL ? 'Luas' : 'Keliling') + ' lingkaran dengan ' + (pakaiD ? 'diameter ' + d : 'jari-jari ' + rr) + ' cm adalah ... (π = ' + fr(22, 7) + ')';
    return mk(r, {
      mapel: M, materi: 'geometri', level: lv, gen: 'geoLingkaran', teks: teks + TKA.gb.lingkaran(pakaiD ? d : rr, pakaiD ? 'd' : 'r', 'cm'),
      benar: tanyaL ? fmt(luas) + ' cm²' : fmt(kel) + ' cm',
      salah: tanyaL ? [[fmt(kel) + ' cm²', 'lingkaran-rumus'], [fmt(22 * d * d / 7) + ' cm²', 'lingkaran-rumus'], [fmt(22 * rr / 7) + ' cm²', 'lingkaran-rumus'], [fmt(luas / 2) + ' cm²', 'salah-hitung']]
        : [[fmt(luas) + ' cm', 'lingkaran-rumus'], [fmt(22 * rr / 7) + ' cm', 'lingkaran-rumus'], [fmt(kel * 2) + ' cm', 'lingkaran-rumus']],
      bahas: tanyaL ? (pakaiD ? 'Diameter ' + d + ' cm berarti jari-jari ' + rr + ' cm. ' : '') + 'Luas = π × r × r = ' + fr(22, 7) + ' × ' + rr + ' × ' + rr + ' = ' + fmt(luas) + ' cm².'
        : 'Keliling = π × d = ' + fr(22, 7) + ' × ' + d + ' = ' + fmt(kel) + ' cm.'
    });
  }
  var SIFAT = [
    ['Persegi memiliki 4 sisi yang sama panjang.', true], ['Persegi panjang memiliki 4 sudut siku-siku.', true],
    ['Belah ketupat selalu memiliki 4 sudut siku-siku.', false], ['Jajargenjang memiliki 2 pasang sisi sejajar.', true],
    ['Trapesium selalu memiliki 2 pasang sisi sejajar.', false], ['Layang-layang memiliki 2 pasang sisi yang sama panjang.', true],
    ['Segitiga sama sisi memiliki 3 sudut yang sama besar.', true], ['Kubus memiliki 8 titik sudut.', true],
    ['Kubus memiliki 8 rusuk.', false], ['Balok memiliki 6 sisi.', true], ['Kubus memiliki 12 rusuk yang sama panjang.', true],
    ['Semua sisi balok selalu berbentuk persegi.', false], ['Balok memiliki 8 titik sudut.', true], ['Segi enam beraturan memiliki 6 sisi yang sama panjang.', true],
    ['Balok memiliki 6 rusuk.', false], ['Jumlah sudut dalam segitiga adalah 360°.', false]
  ];
  function geoSifat(r, lv) {
    var pn = shuffle(r, SIFAT).slice(0, 4);
    if (pn.every(function (s) { return s[1]; })) pn[3] = SIFAT[2];
    if (pn.every(function (s) { return !s[1]; })) pn[3] = SIFAT[0];
    return mkBs(r, {
      mapel: M, materi: 'geometri', level: lv, gen: 'geoSifat',
      teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan tentang bangun berikut.',
      pernyataan: pn.map(function (s) { return { t: s[0], ok: s[1], lab: 'sifat-bangun' }; }),
      bahas: 'Yang salah: ' + pn.filter(function (s) { return !s[1]; }).map(function (s) { return '"' + s[0] + '"'; }).join(' ') + ' Ingat: kubus dan balok punya 12 rusuk, 8 titik sudut, 6 sisi. Jumlah sudut segitiga 180°.'
    });
  }
  function geoKawat(r, lv) {
    var s = ri(r, 5, 25), kubus = lv < 3;
    if (kubus) return mk(r, {
      mapel: M, materi: 'geometri', level: lv, gen: 'geoKawat', teks: 'Kerangka sebuah kubus dibuat dari kawat. Panjang setiap rusuknya ' + s + ' cm. Berapa panjang kawat yang dibutuhkan?' + TKA.gb.kubus(s, 'cm'),
      benar: fmt(12 * s) + ' cm', salah: [[fmt(8 * s) + ' cm', 'sifat-bangun'], [fmt(6 * s) + ' cm', 'sifat-bangun'], [fmt(4 * s) + ' cm', 'sifat-bangun'], [fmt(s * s * s) + ' cm', 'volume-salah']],
      bahas: 'Kubus memiliki 12 rusuk. Panjang kawat = 12 × ' + s + ' = ' + fmt(12 * s) + ' cm.'
    });
    var p = ri(r, 10, 30), l = ri(r, 5, 15), t = ri(r, 5, 20), K = 4 * (p + l + t);
    return mk(r, {
      mapel: M, materi: 'geometri', level: 3, gen: 'geoKawat', teks: 'Kerangka balok berukuran ' + p + ' cm × ' + l + ' cm × ' + t + ' cm dibuat dari kawat. Berapa panjang kawat yang dibutuhkan?' + TKA.gb.balok(p, l, t, 'cm'),
      benar: fmt(K) + ' cm', salah: [[fmt(p + l + t) + ' cm', 'sifat-bangun'], [fmt(2 * (p + l + t)) + ' cm', 'sifat-bangun'], [fmt(p * l * t) + ' cm', 'volume-salah']],
      bahas: 'Balok memiliki 4 rusuk panjang, 4 rusuk lebar, dan 4 rusuk tinggi. Kawat = 4 × (' + p + ' + ' + l + ' + ' + t + ') = ' + fmt(K) + ' cm.'
    });
  }

  // ---------- PENGUKURAN ----------
  var TANGGA = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  function ukSatuan(r, lv) {
    if (lv === 1) {
      var i = ri(r, 0, 4), j = i + ri(r, 1, 2); if (j > 6) j = 6;
      var v = ri(r, 2, 45), k = j - i, hasil = v * Math.pow(10, k);
      return mk(r, {
        mapel: M, materi: 'ukur', level: 1, gen: 'ukSatuan', teks: fmt(v) + ' ' + TANGGA[i] + ' = ... ' + TANGGA[j],
        benar: fmt(hasil), salah: [[fmt(hasil * 10), 'konversi-satuan'], [fmt(hasil / 10), 'konversi-satuan'], [fmt(v / Math.pow(10, k)), 'konversi-satuan'], [fmt(hasil * 100), 'konversi-satuan']],
        bahas: 'Dari ' + TANGGA[i] + ' ke ' + TANGGA[j] + ' turun ' + k + ' tangga, jadi dikali ' + fmt(Math.pow(10, k)) + '. ' + fmt(v) + ' × ' + fmt(Math.pow(10, k)) + ' = ' + fmt(hasil) + '.'
      });
    }
    if (lv === 2) {
      var km = ri(r, 1, 9), m = ri(r, 1, 9) * 50 + ri(r, 0, 9) * 0;
      var tot = km * 1000 + m;
      return mk(r, {
        mapel: M, materi: 'ukur', level: 2, gen: 'ukSatuan', teks: km + ' km + ' + m + ' m = ... m',
        benar: fmt(tot), salah: [[fmt(km + m), 'konversi-satuan'], [fmt(km * 100 + m), 'konversi-satuan'], [fmt(km * 10000 + m), 'konversi-satuan'], [fmt(tot + 100), 'salah-hitung']],
        bahas: '1 km = 1.000 m, jadi ' + km + ' km = ' + fmt(km * 1000) + ' m. Lalu ' + fmt(km * 1000) + ' + ' + m + ' = ' + fmt(tot) + ' m.'
      });
    }
    var kg = pick(r, [1.5, 2.5, 2, 3, 1.25, 0.75]), g = pick(r, [250, 500, 750, 400, 600]);
    var tg = kg * 1000 + g, sisaTanya = r() < 0.5 && kg * 1000 > g;
    var hasil3 = sisaTanya ? kg * 1000 - g : tg;
    return mk(r, {
      mapel: M, materi: 'ukur', level: 3, gen: 'ukSatuan',
      teks: sisaTanya ? 'Ibu membeli ' + fmt(kg) + ' kg tepung. Sebanyak ' + g + ' gram dipakai untuk membuat kue. Sisa tepung ibu adalah ... gram.' : 'Ibu membeli ' + fmt(kg) + ' kg gula dan ' + g + ' gram garam. Berat belanjaan ibu seluruhnya adalah ... gram.',
      benar: fmt(hasil3), salah: [[fmt(sisaTanya ? Math.abs(kg * 100 - g) : kg * 100 + g), 'konversi-satuan'], [fmt(sisaTanya ? Math.abs(kg * 10 - g) : kg * 10 + g), 'konversi-satuan'], [fmt(sisaTanya ? tg : Math.abs(kg * 1000 - g)), 'salah-operasi-cerita'], [fmt(hasil3 + 100), 'salah-hitung']],
      bahas: '1 kg = 1.000 gram, jadi ' + fmt(kg) + ' kg = ' + fmt(kg * 1000) + ' gram. ' + (sisaTanya ? fmt(kg * 1000) + ' − ' + g : fmt(kg * 1000) + ' + ' + g) + ' = ' + fmt(hasil3) + ' gram.'
    });
  }
  function jam(mnt) { var h = Math.floor(mnt / 60) % 24, m = mnt % 60; return (h < 10 ? '0' : '') + h + '.' + (m < 10 ? '0' : '') + m; }
  function durasi(m) { var h = Math.floor(m / 60), mm = m % 60; return (h ? h + ' jam ' : '') + (mm || !h ? mm + ' menit' : '').trim(); }
  function ukWaktu(r, lv) {
    if (lv === 3) {
      var j = pick(r, [1.5, 2.5, 1.25, 0.75, 3.5, 2.25]), men = j * 60;
      return mk(r, {
        mapel: M, materi: 'ukur', level: 3, gen: 'ukWaktu', teks: fmt(j) + ' jam = ... menit',
        benar: fmt(men), salah: [[fmt(j * 100), 'waktu-desimal'], [fmt(Math.floor(j) * 60 + Math.round((j % 1) * 10)), 'waktu-desimal'], [fmt(Math.floor(j) * 60 + Math.round((j % 1) * 100)), 'waktu-desimal'], [fmt(men + 10), 'salah-hitung']],
        bahas: '1 jam = 60 menit, jadi ' + fmt(j) + ' × 60 = ' + fmt(men) + ' menit.'
      });
    }
    var mulai, dur, g = 0;
    do { mulai = ri(r, 6 * 60, 14 * 60); mulai -= mulai % 5; dur = ri(r, 40, 170); dur -= dur % 5; g++; } while (g < 50 && (mulai % 60) <= ((mulai + dur) % 60));
    var akhir = mulai + dur;
    var nm = pick(r, NAMA);
    if (lv === 1) {
      return mk(r, {
        mapel: M, materi: 'ukur', level: 1, gen: 'ukWaktu', teks: nm + ' mulai mengerjakan PR pukul ' + jam(mulai) + ' selama ' + durasi(dur) + '. ' + nm + ' selesai pukul ...',
        benar: jam(akhir), salah: [[jam(mulai + Math.floor(dur / 60) * 60 + (dur % 60) - 60 + 100 > mulai ? mulai + dur + 40 : mulai + dur + 40), 'waktu-desimal'], [jam(akhir - 60), 'salah-hitung'], [jam(akhir + 60), 'salah-hitung'], [jam(akhir - 10), 'salah-hitung']],
        bahas: jam(mulai) + ' ditambah ' + durasi(dur) + '. Ingat 60 menit = 1 jam, jadi hasilnya pukul ' + jam(akhir) + '.'
      });
    }
    // level 2: lama waktu, dengan "meminjam" 60 menit
    var hm = Math.floor(mulai / 60) * 100 + mulai % 60, ha = Math.floor(akhir / 60) * 100 + akhir % 60, naif = ha - hm;
    var naifTxt = Math.floor(naif / 100) + ' jam ' + (naif % 100) + ' menit';
    return mk(r, {
      mapel: M, materi: 'ukur', level: 2, gen: 'ukWaktu', teks: 'Kereta berangkat pukul ' + jam(mulai) + ' dan tiba pukul ' + jam(akhir) + '. Berapa lama perjalanan kereta itu?',
      benar: durasi(dur), salah: [[naifTxt, 'waktu-desimal'], [durasi(dur + 60), 'salah-hitung'], [durasi(dur - 10), 'salah-hitung'], [durasi(dur + 10), 'salah-hitung']],
      bahas: 'Dari ' + jam(mulai) + ' sampai ' + jam(akhir) + ' = ' + durasi(dur) + '. Saat meminjam 1 jam, nilainya 60 menit, bukan 100 menit.'
    });
  }
  function ukKecepatan(r, lv) {
    if (lv === 1) {
      var v = pick(r, [40, 45, 50, 60, 70, 80]), t = ri(r, 2, 5), d = v * t;
      return mk(r, {
        mapel: M, materi: 'ukur', level: 1, gen: 'ukKecepatan', teks: 'Sebuah mobil menempuh jarak ' + d + ' km dalam waktu ' + t + ' jam. Kecepatan rata-rata mobil itu adalah ...',
        benar: v + ' km/jam', salah: [[fmt(d * t) + ' km/jam', 'kecepatan-rumus'], [(d + t) + ' km/jam', 'kecepatan-rumus'], [(d - t) + ' km/jam', 'salah-hitung'], [(v + 10) + ' km/jam', 'salah-hitung']],
        bahas: 'Kecepatan = jarak : waktu = ' + d + ' : ' + t + ' = ' + v + ' km/jam.'
      });
    }
    var v2 = pick(r, [40, 48, 60, 80]), mnt = pick(r, [90, 150, 75, 45, 135]), d2 = v2 * mnt / 60;
    if (lv === 2) {
      var jamDes = Math.floor(mnt / 60) + (mnt % 60) / 100;
      return mk(r, {
        mapel: M, materi: 'ukur', level: 2, gen: 'ukKecepatan', teks: 'Pak Budi bersepeda motor dengan kecepatan ' + v2 + ' km/jam selama ' + durasi(mnt) + '. Berapa jarak yang ditempuh?',
        benar: fmt(d2) + ' km', salah: [[fmt(Math.round(v2 * jamDes * 10) / 10) + ' km', 'waktu-desimal'], [fmt(Math.round(v2 / (mnt / 60) * 10) / 10) + ' km', 'kecepatan-rumus'], [fmt(v2 * mnt) + ' km', 'konversi-satuan'], [fmt(d2 + 10) + ' km', 'salah-hitung']],
        bahas: durasi(mnt) + ' = ' + fmt(mnt / 60) + ' jam. Jarak = kecepatan × waktu = ' + v2 + ' × ' + fmt(mnt / 60) + ' = ' + fmt(d2) + ' km.'
      });
    }
    var brk = ri(r, 6 * 60, 9 * 60); brk -= brk % 5;
    var tiba = brk + mnt;
    var salahJam = brk + Math.floor(mnt / 60) * 60 + Math.round((mnt % 60) / 60 * 100);
    return mk(r, {
      mapel: M, materi: 'ukur', level: 3, gen: 'ukKecepatan', teks: 'Bus berangkat pukul ' + jam(brk) + ' menuju kota yang jaraknya ' + fmt(d2) + ' km. Kecepatan rata-rata bus ' + v2 + ' km/jam. Bus tiba pukul ...',
      benar: jam(tiba), salah: [[jam(salahJam), 'waktu-desimal'], [jam(brk + 60 * Math.round(d2 / v2 + 1)), 'salah-hitung'], [jam(tiba + 30), 'salah-hitung'], [jam(tiba - 15), 'salah-hitung']],
      bahas: 'Waktu = jarak : kecepatan = ' + fmt(d2) + ' : ' + v2 + ' = ' + fmt(mnt / 60) + ' jam = ' + durasi(mnt) + '. ' + jam(brk) + ' + ' + durasi(mnt) + ' = pukul ' + jam(tiba) + '.'
    });
  }
  function ukVolume(r, lv) {
    var L = pick(r, [1.5, 2, 2.5, 3, 1.2, 1.8]), gelas = pick(r, [200, 250, 300, 150]);
    var ml = L * 1000; if (ml % gelas !== 0) gelas = pick(r, [100, 200, 300].filter(function (x) { return ml % x === 0; }).concat([100]));
    var n = ml / gelas;
    return mk(r, {
      mapel: M, materi: 'ukur', level: lv, gen: 'ukVolume', teks: 'Sebotol sirup berisi ' + fmt(L) + ' liter dituang ke gelas-gelas yang masing-masing berisi ' + gelas + ' ml sampai habis. Berapa gelas yang terisi?',
      benar: fmt(n) + ' gelas', salah: [[fmt(L * 100 / gelas * 10) + ' gelas', 'konversi-satuan'], [fmt(n * 10) + ' gelas', 'konversi-satuan'], [fmt(Math.floor(L) * 1000 / gelas) + ' gelas', 'salah-hitung'], [fmt(n + 2) + ' gelas', 'salah-hitung']],
      bahas: '1 liter = 1.000 ml, jadi ' + fmt(L) + ' liter = ' + fmt(ml) + ' ml. ' + fmt(ml) + ' : ' + gelas + ' = ' + n + ' gelas.'
    });
  }
  function ukSudut(r, lv) {
    if (lv <= 2) {
      var h = pick(r, [1, 2, 3, 4, 5, 7, 8, 10, 11]), sud = 30 * Math.min(h, 12 - h);
      return mk(r, {
        mapel: M, materi: 'ukur', level: lv, gen: 'ukSudut', teks: 'Besar sudut terkecil yang dibentuk jarum jam (jarum pendek dan panjang) pada pukul ' + jam(h * 60) + ' adalah ...',
        benar: sud + '°', salah: [[(360 - sud) + '°', 'sudut'], [(h * 10) + '°', 'sudut'], [(h * 60 % 360 || 60) + '°', 'sudut'], [(sud + 30) + '°', 'salah-hitung']],
        bahas: 'Jarak antara dua angka jam = 360° : 12 = 30°. Pada pukul ' + jam(h * 60) + ' jarumnya terpisah ' + Math.min(h, 12 - h) + ' angka, jadi ' + Math.min(h, 12 - h) + ' × 30° = ' + sud + '°.'
      });
    }
    var a = ri(r, 30, 80), b = ri(r, 30, 80), c = 180 - a - b;
    return mk(r, {
      mapel: M, materi: 'ukur', level: 3, gen: 'ukSudut', teks: 'Sebuah segitiga memiliki dua sudut yang besarnya ' + a + '° dan ' + b + '°. Besar sudut ketiga adalah ...',
      benar: c + '°', salah: [[(360 - a - b) + '°', 'sudut'], [(a + b) + '°', 'sudut'], [(90 - Math.abs(a - b) % 90) + '°', 'salah-hitung'], [(c + 10) + '°', 'salah-hitung']],
      bahas: 'Jumlah sudut segitiga = 180°. Sudut ketiga = 180° − ' + a + '° − ' + b + '° = ' + c + '°.'
    });
  }
  var TAKSIR = [
    ['Tinggi pintu kelas kira-kira ...', '2 m', ['20 m', '2 cm', '20 cm']], ['Berat sebuah semangka besar kira-kira ...', '4 kg', ['4 g', '40 kg', '400 kg']],
    ['Isi sebuah galon air minum kira-kira ...', '19 liter', ['19 ml', '190 liter', '1,9 ml']], ['Panjang sebatang pensil baru kira-kira ...', '18 cm', ['18 m', '18 mm', '1,8 m']],
    ['Berat badan anak kelas 6 kira-kira ...', '35 kg', ['35 g', '350 kg', '3,5 kg']], ['Panjang lapangan sepak bola kira-kira ...', '100 m', ['100 cm', '10 km', '10 m']],
    ['Isi sebotol air mineral kecil kira-kira ...', '600 ml', ['600 liter', '6 ml', '60 liter']], ['Lama pelajaran satu jam pelajaran di SD kira-kira ...', '35 menit', ['35 detik', '35 jam', '3,5 menit']]
  ];
  function ukTaksir(r, lv) {
    var t = pick(r, TAKSIR);
    return mk(r, {
      mapel: M, materi: 'ukur', level: 1, gen: 'ukTaksir', teks: t[0], benar: t[1],
      salah: t[2].map(function (s) { return [s, 'taksir-ukuran']; }),
      bahas: 'Bayangkan bendanya dan bandingkan dengan ukuran yang kamu kenal. Jawaban yang masuk akal: ' + t[1] + '.'
    });
  }

  // ---------- DATA ----------
  function barSvg(lbl, val, step, judul) {
    var W = 320, H = 210, x0 = 38, y0 = 176, top = 20;
    var max = Math.max.apply(null, val), ymax = Math.ceil((max + step * 0.5) / step) * step;
    var sc = (y0 - top) / ymax, bw = Math.min(46, (W - x0 - 10) / lbl.length - 14);
    var s = '<svg class="grafik" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + judul + '">';
    s += '<text x="' + (W / 2) + '" y="12" text-anchor="middle" class="gj">' + judul + '</text>';
    for (var y = 0; y <= ymax; y += step) {
      var yy = y0 - y * sc;
      s += '<line x1="' + x0 + '" x2="' + (W - 6) + '" y1="' + yy + '" y2="' + yy + '" class="gl"/><text x="' + (x0 - 5) + '" y="' + (yy + 4) + '" text-anchor="end" class="gt">' + y + '</text>';
    }
    lbl.forEach(function (l, i) {
      var cx = x0 + 12 + i * ((W - x0 - 16) / lbl.length) + bw / 2;
      s += '<rect x="' + (cx - bw / 2) + '" y="' + (y0 - val[i] * sc) + '" width="' + bw + '" height="' + (val[i] * sc) + '" class="gb"/>';
      s += '<text x="' + cx + '" y="' + (y0 + 15) + '" text-anchor="middle" class="gt">' + l + '</text>';
    });
    return s + '</svg>';
  }
  function datBatang(r, lv) {
    var set = pick(r, [['Buah kesukaan murid kelas 6', ['Apel', 'Jeruk', 'Mangga', 'Pisang', 'Melon'], 'murid'], ['Buku yang dibaca dalam sebulan', ['Dina', 'Raka', 'Sari', 'Bima', 'Ayu'], 'buku'], ['Pengunjung perpustakaan', ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'], 'orang']]);
    var step = pick(r, [2, 5, 10]), n = lv === 1 ? 4 : 5;
    var lbl = set[1].slice(0, n), val = [];
    while (val.length < n) { var v = step * ri(r, 1, 8); if (val.indexOf(v) < 0) val.push(v); }
    var svg = barSvg(lbl, val, step, set[0]);
    var i = ri(r, 0, n - 1), j; do { j = ri(r, 0, n - 1); } while (j === i);
    var teks, benar, salah, bahas;
    if (lv === 1) {
      teks = svg + '<br>Berdasarkan diagram, nilai untuk <b>' + lbl[i] + '</b> adalah ...';
      benar = val[i] + ' ' + set[2];
      salah = [[(val[i] / step) + ' ' + set[2], 'skala-data'], [val[(i + 1) % n] + ' ' + set[2], 'baca-data'], [(val[i] + step) + ' ' + set[2], 'skala-data'], [(val[i] + 1) + ' ' + set[2], 'skala-data']];
      bahas = 'Ikuti ujung batang ' + lbl[i] + ' ke garis di kiri. Setiap garis bernilai ' + step + ', jadi nilainya ' + val[i] + '.';
    } else if (lv === 2) {
      var hi = val[i] > val[j] ? i : j, lo = hi === i ? j : i;
      teks = svg + '<br>Selisih antara <b>' + lbl[hi] + '</b> dan <b>' + lbl[lo] + '</b> adalah ...';
      benar = (val[hi] - val[lo]) + ' ' + set[2];
      salah = [[(val[hi] + val[lo]) + ' ' + set[2], 'baca-data'], [((val[hi] - val[lo]) / step) + ' ' + set[2], 'skala-data'], [(val[hi] - val[lo] + step) + ' ' + set[2], 'skala-data'], [val[hi] + ' ' + set[2], 'baca-data']];
      bahas = lbl[hi] + ' = ' + val[hi] + ', ' + lbl[lo] + ' = ' + val[lo] + '. Selisihnya ' + val[hi] + ' − ' + val[lo] + ' = ' + (val[hi] - val[lo]) + '.';
    } else {
      var tot = val.reduce(function (a, b) { return a + b; }, 0);
      teks = svg + '<br>Jumlah seluruhnya adalah ...';
      benar = tot + ' ' + set[2];
      salah = [[(tot / step) + ' ' + set[2], 'skala-data'], [(tot - val[n - 1]) + ' ' + set[2], 'baca-data'], [Math.max.apply(null, val) + ' ' + set[2], 'baca-data'], [(tot + step) + ' ' + set[2], 'salah-hitung']];
      bahas = 'Jumlahkan semua batang: ' + val.join(' + ') + ' = ' + tot + '.';
    }
    return mk(r, { mapel: M, materi: 'data', level: lv, gen: 'datBatang', teks: teks, benar: benar, salah: salah, bahas: bahas });
  }
  function datTabel(r, lv) {
    var nil = [60, 70, 80, 90, 100], fq = [], g = 0;
    do { fq = nil.map(function () { return ri(r, 1, 9); }); g++; } while (g < 50 && fq.filter(function (f) { return f === Math.max.apply(null, fq); }).length > 1);
    var tbl = '<table class="tb"><tr><th>Nilai</th>' + nil.map(function (n) { return '<td>' + n + '</td>'; }).join('') + '</tr><tr><th>Banyak murid</th>' + fq.map(function (f) { return '<td>' + f + '</td>'; }).join('') + '</tr></table>';
    var tot = fq.reduce(function (a, b) { return a + b; }, 0), mi = fq.indexOf(Math.max.apply(null, fq));
    if (lv === 1) {
      return mk(r, {
        mapel: M, materi: 'data', level: 1, gen: 'datTabel', teks: 'Tabel nilai ulangan Matematika kelas 6:' + tbl + 'Nilai yang diperoleh paling banyak murid adalah ...',
        benar: String(nil[mi]), salah: [[String(fq[mi]), 'baca-data'], ['100', 'baca-data'], [String(nil[(mi + 2) % 5]), 'baca-data'], ['80', 'baca-data']],
        bahas: 'Cari banyak murid yang terbesar: ' + fq[mi] + ' murid, yaitu pada nilai ' + nil[mi] + '. Jawabannya nilainya (' + nil[mi] + '), bukan banyak muridnya.'
      });
    }
    if (lv === 2) {
      var ge = fq[2] + fq[3] + fq[4], gt = fq[3] + fq[4];
      return mk(r, {
        mapel: M, materi: 'data', level: 2, gen: 'datTabel', teks: 'Tabel nilai ulangan Matematika kelas 6:' + tbl + 'Murid yang lulus jika nilainya <b>paling sedikit 80</b>. Banyak murid yang lulus adalah ...',
        benar: ge + ' murid', salah: [[gt + ' murid', 'baca-data'], [(tot - ge) + ' murid', 'baca-data'], [tot + ' murid', 'baca-data'], [(80 + 90 + 100) + ' murid', 'baca-data']],
        bahas: '"Paling sedikit 80" berarti nilai 80, 90, dan 100. Jumlahnya ' + fq[2] + ' + ' + fq[3] + ' + ' + fq[4] + ' = ' + ge + ' murid.'
      });
    }
    var atas = fq[3] + fq[4], bawah = fq[0] + fq[1];
    if (atas === bawah) { fq[4]++; atas++; tot++; tbl = '<table class="tb"><tr><th>Nilai</th>' + nil.map(function (n) { return '<td>' + n + '</td>'; }).join('') + '</tr><tr><th>Banyak murid</th>' + fq.map(function (f) { return '<td>' + f + '</td>'; }).join('') + '</tr></table>'; }
    var lebih = atas > bawah;
    return mk(r, {
      mapel: M, materi: 'data', level: 3, gen: 'datTabel', teks: 'Tabel nilai ulangan Matematika kelas 6:' + tbl + 'Murid yang nilainya <b>lebih dari 80</b> ' + (lebih ? 'lebih banyak' : 'lebih sedikit') + ' daripada murid yang nilainya <b>kurang dari 80</b>. Selisihnya adalah ...',
      benar: Math.abs(atas - bawah) + ' murid', salah: [[Math.abs(atas + fq[2] - bawah) + ' murid', 'baca-data'], [(atas + bawah) + ' murid', 'baca-data'], [Math.abs(fq[4] - fq[0]) + ' murid', 'baca-data'], [(Math.abs(atas - bawah) + 2) + ' murid', 'salah-hitung']],
      bahas: 'Lebih dari 80: nilai 90 dan 100 = ' + fq[3] + ' + ' + fq[4] + ' = ' + atas + '. Kurang dari 80: nilai 60 dan 70 = ' + fq[0] + ' + ' + fq[1] + ' = ' + bawah + '. Nilai 80 tidak dihitung. Selisih = ' + Math.abs(atas - bawah) + ' murid.'
    });
  }
  function datPikto(r, lv) {
    var em = pick(r, [['🍎', 'apel terjual'], ['🥚', 'telur dikumpulkan'], ['📘', 'buku dipinjam']]), k = pick(r, [2, 4, 10, 5]);
    var hari = ['Senin', 'Selasa', 'Rabu', 'Kamis'], cnt = hari.map(function () { return ri(r, 2, 6); });
    var half = lv === 3 && k % 2 === 0 ? ri(r, 0, 3) : -1;
    var rows = hari.map(function (h, i) { return '<tr><th>' + h + '</th><td class="pk">' + new Array(cnt[i] + 1).join(em[0]) + (i === half ? '<span class="half">' + em[0] + '</span>' : '') + '</td></tr>'; }).join('');
    var tbl = '<table class="tb pkt">' + rows + '</table><div class="ket">Keterangan: ' + em[0] + ' = ' + k + ' ' + em[1].split(' ')[0] + (half >= 0 ? ', setengah gambar = ' + (k / 2) : '') + '</div>';
    var val = cnt.map(function (c, i) { return c * k + (i === half ? k / 2 : 0); });
    if (lv <= 2) {
      var i = half >= 0 ? half : ri(r, 0, 3);
      return mk(r, {
        mapel: M, materi: 'data', level: lv, gen: 'datPikto', teks: 'Piktogram ' + em[1] + ':' + tbl + 'Banyak ' + em[1] + ' pada hari <b>' + hari[i] + '</b> adalah ...',
        benar: String(val[i]), salah: [[String(cnt[i] + (i === half ? 1 : 0)), 'skala-data'], [String(cnt[i] * (k + 1)), 'skala-data'], [String(val[(i + 1) % 4]), 'baca-data'], [String(val[i] + k), 'skala-data']],
        bahas: 'Ada ' + cnt[i] + ' gambar dan setiap gambar bernilai ' + k + ', jadi ' + cnt[i] + ' × ' + k + ' = ' + (cnt[i] * k) + '.'
      });
    }
    var tot = val.reduce(function (a, b) { return a + b; }, 0), ic = cnt.reduce(function (a, b) { return a + b; }, 0);
    return mk(r, {
      mapel: M, materi: 'data', level: 3, gen: 'datPikto', teks: 'Piktogram ' + em[1] + ':' + tbl + 'Jumlah ' + em[1] + ' dari Senin sampai Kamis adalah ...',
      benar: fmt(tot), salah: [[fmt(ic * k), 'skala-data'], [fmt(ic + (half >= 0 ? 1 : 0)), 'skala-data'], [fmt(tot + k / 2 + k), 'salah-hitung'], [fmt((ic + 1) * k), 'skala-data']],
      bahas: 'Hitung nilai setiap hari: ' + val.join(' + ') + ' = ' + fmt(tot) + '. Setengah gambar bernilai ' + (k / 2) + '.'
    });
  }
  function datRata(r, lv) {
    var n = 5, xs, s, g = 0;
    do { xs = []; for (var i = 0; i < n; i++) xs.push(ri(r, 12, 19) * 5); s = xs.reduce(function (a, b) { return a + b; }, 0); g++; } while (s % n !== 0 && g < 100);
    var nm = pick(r, NAMA);
    if (lv === 3) {
      var m4 = ri(r, 14, 18) * 5, x5;
      do { x5 = ri(r, 12, 20) * 5; } while ((m4 * 4 + x5) % 5 !== 0);
      var baru = (m4 * 4 + x5) / 5;
      return mk(r, {
        mapel: M, materi: 'data', level: 3, gen: 'datRata', teks: 'Rata-rata 4 kali ulangan ' + nm + ' adalah ' + m4 + '. Pada ulangan ke-5, ' + nm + ' mendapat nilai ' + x5 + '. Rata-rata kelima ulangan ' + nm + ' menjadi ...',
        benar: fmt(baru), salah: [[fmt((m4 + x5) / 2), 'rata-rata'], [fmt((m4 * 4 + x5) / 4), 'rata-rata'], [fmt(m4 + x5), 'rata-rata'], [fmt(baru + 1), 'salah-hitung']],
        bahas: 'Jumlah 4 nilai = 4 × ' + m4 + ' = ' + (m4 * 4) + '. Ditambah ' + x5 + ' menjadi ' + (m4 * 4 + x5) + '. Rata-rata = ' + (m4 * 4 + x5) + ' : 5 = ' + fmt(baru) + '.'
      });
    }
    var sorted = xs.slice().sort(function (a, b) { return a - b; });
    return mk(r, {
      mapel: M, materi: 'data', level: lv, gen: 'datRata', teks: 'Nilai ulangan ' + nm + ': ' + xs.join(', ') + '. Rata-rata nilai ' + nm + ' adalah ...',
      benar: fmt(s / n), salah: [[fmt(s), 'rata-rata'], [fmt(sorted[2]), 'rata-rata'], [fmt(Math.round(s / 4 * 10) / 10), 'rata-rata'], [fmt(s / n + 5), 'salah-hitung']],
      bahas: 'Jumlah = ' + xs.join(' + ') + ' = ' + s + '. Rata-rata = ' + s + ' : ' + n + ' = ' + fmt(s / n) + '.'
    });
  }

  // Daftar pembuat soal per materi, dengan level yang didukung
  TKA.GEN_MAT = {
    pecahan: [[pecJumlah, [1, 2, 3]], [pecPersen, [1, 2, 3]], [pecBanding, [1, 2]], [pecDari, [1, 2, 3]], [pecSenilai, [1, 2]], [pecKali, [2, 3]]],
    operasi: [[opUrutan, [1, 2, 3]], [opCerita, [1, 2, 3]], [opBs, [2, 3]], [opTaksir, [2]]],
    kpk: [[kpkCerita, [1, 2, 3]], [fpbCerita, [1, 2, 3]], [faktorPgk, [1, 2]], [faktorPrima, [2, 3]]],
    geometri: [[geoPersegiPanjang, [1, 2, 3]], [geoSegitiga, [1, 2]], [geoVolume, [1, 2, 3]], [geoSifat, [1, 2]], [geoKawat, [2, 3]]],
    ukur: [[ukSatuan, [1, 2, 3]], [ukWaktu, [1, 2, 3]], [ukKecepatan, [1, 2, 3]], [ukVolume, [2]], [ukSudut, [1, 2, 3]], [ukTaksir, [1]]],
    data: [[datBatang, [1, 2, 3]], [datTabel, [1, 2, 3]], [datPikto, [1, 2, 3]]]
  };
  // Membuat satu soal: materi, level, dan (opsional) nama pembuat tertentu
  TKA.soalMat = function (r, materi, level, genName) {
    var list = TKA.GEN_MAT[materi];
    if (genName && !list.some(function (g) { return g[0].name === genName; })) genName = null;
    var cocok = list.filter(function (g) { return (!genName || g[0].name === genName) && g[1].indexOf(level) >= 0; });
    if (!cocok.length) cocok = list.filter(function (g) { return !genName || g[0].name === genName; });
    var g = pick(r, cocok);
    var lv = g[1].indexOf(level) >= 0 ? level : g[1][g[1].length - 1] < level ? g[1][g[1].length - 1] : g[1][0];
    var it = g[0](r, lv);
    it.gen = g[0].name;
    return it;
  };
})(typeof window !== 'undefined' ? window : globalThis);
