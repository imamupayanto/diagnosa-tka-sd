/* Dokter TKA SMP - pembuat soal Matematika (bagian 1): Bilangan, Perbandingan, Aljabar, Fungsi.
   Setiap fungsi membuat soal baru dengan angka acak. Pengecoh dirancang mewakili pola kesalahan. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var U = TKA.util, ri = U.ri, pick = U.pick, shuffle = U.shuffle, gcd = U.gcd, lcm = U.lcm,
    fmt = U.fmt, fr = U.fr, frac = U.frac, mk = U.mk, mkPgk = U.mkPgk, mkBs = U.mkBs;
  var M = 'mat';
  var H = TKA.hm = {};  // pembantu yang dipakai juga oleh soal-mat2.js
  function near(r, v, step) { var d = ri(r, 1, 3) * (step || 1) * (r() < 0.5 ? -1 : 1); return v + d > 0 ? v + d : v + Math.abs(d) + (step || 1); }
  function fill(v, step, satuan, lab) { return function (r) { return [fmt(near(r, v, step)) + (satuan || ''), lab || 'salah-hitung']; }; }
  function bil(n) { return n < 0 ? '−' + fmt(-n) : fmt(n); }
  function kur(n) { return n < 0 ? '(' + bil(n) + ')' : bil(n); }
  function rp(n) { return 'Rp' + fmt(n); }
  function pk(a, n) { return a + '<sup>' + n + '</sup>'; }
  function sup(n) { return '<sup>' + (n < 0 ? '−' + (-n) : n) + '</sup>'; }
  // suku aljabar: koef, variabel, apakah suku pertama
  function suku(c, v, awal) {
    if (c === 0) return '';
    var abs = Math.abs(c), s = (abs === 1 && v ? '' : fmt(abs)) + (v || '');
    if (awal) return (c < 0 ? '−' : '') + s;
    return (c < 0 ? ' − ' : ' + ') + s;
  }
  function poli(daftar) { // [[koef, var], ...]
    var s = '', awal = true;
    daftar.forEach(function (d) { if (d[0] !== 0) { s += suku(d[0], d[1], awal); awal = false; } });
    return s || '0';
  }
  function bulat1(x) { return Math.round(x * 10) / 10; }
  var NAMA = ['Dina', 'Raka', 'Sari', 'Bima', 'Ayu', 'Fajar', 'Nisa', 'Tono', 'Lala', 'Rudi', 'Mira', 'Andi', 'Putri', 'Yoga'];
  H.near = near; H.fill = fill; H.bil = bil; H.kur = kur; H.rp = rp; H.pk = pk; H.suku = suku; H.poli = poli; H.bulat1 = bulat1; H.NAMA = NAMA;

  // =================== BILANGAN ===================
  function bilNegatif(r, lv) {
    if (lv === 1) {
      var x = -ri(r, 2, 15), y = ri(r, 3, 12);
      return mk(r, { mapel: M, materi: 'bilangan', level: 1, gen: 'bilNegatif', teks: 'Hasil dari ' + bil(x) + ' − (' + bil(-y) + ') adalah ...',
        benar: bil(x + y), salah: [[bil(x - y), 'bulat-negatif'], [bil(-x + y), 'bulat-negatif'], [bil(-x - y), 'bulat-negatif']],
        bahas: 'Mengurangi bilangan negatif sama dengan menambah: ' + bil(x) + ' − (' + bil(-y) + ') = ' + bil(x) + ' + ' + y + ' = ' + bil(x + y) + '.' });
    }
    if (lv === 2) {
      var a = ri(r, 2, 9), b = ri(r, 2, 9), d = ri(r, 2, 6), q = ri(r, 2, 9), c = d * q;
      var hasil = -a * b - q, kiri = (-a * b + c) / -d;
      return mk(r, { mapel: M, materi: 'bilangan', level: 2, gen: 'bilNegatif', teks: 'Hasil dari ' + a + ' × (−' + b + ') + ' + c + ' : (−' + d + ') adalah ...',
        benar: bil(hasil), salah: [Number.isInteger(kiri) ? [bil(kiri), 'urutan-operasi'] : null, [bil(-a * b + q), 'bulat-negatif'], [bil(a * b - q), 'bulat-negatif'], [bil(a * b + q), 'bulat-negatif']],
        bahas: 'Kali dan bagi dulu: ' + a + ' × (−' + b + ') = ' + bil(-a * b) + ' dan ' + c + ' : (−' + d + ') = ' + bil(-q) + '. Lalu ' + bil(-a * b) + ' + (' + bil(-q) + ') = ' + bil(hasil) + '.' });
    }
    var s0 = -ri(r, 2, 8), naik = ri(r, 6, 15), turun = ri(r, 8, 20), akhir = s0 + naik - turun;
    var kota = pick(r, ['puncak gunung', 'kota di Eropa', 'ruang pendingin', 'kutub']);
    return mk(r, { mapel: M, materi: 'bilangan', level: 3, gen: 'bilNegatif',
      teks: 'Suhu di sebuah ' + kota + ' pada pagi hari ' + bil(s0) + '°C. Siang harinya suhu naik ' + naik + '°C, lalu pada malam hari turun ' + turun + '°C dari suhu siang. Suhu pada malam hari adalah ...',
      benar: bil(akhir) + '°C', salah: [[bil(-s0 + naik - turun) + '°C', 'bulat-negatif'], [bil(s0 - naik + turun) + '°C', 'bulat-negatif'], [bil(s0 + naik + turun) + '°C', 'salah-hitung']],
      bahas: 'Siang: ' + bil(s0) + ' + ' + naik + ' = ' + bil(s0 + naik) + '°C. Malam: ' + bil(s0 + naik) + ' − ' + turun + ' = ' + bil(akhir) + '°C.' });
  }
  function bilPangkat(r, lv) {
    if (lv === 1) {
      var a = ri(r, 2, 6), n = a <= 3 ? ri(r, 3, 5) : ri(r, 2, 3), v = Math.pow(a, n), c = ri(r, 2, 9);
      return mk(r, { mapel: M, materi: 'bilangan', level: 1, gen: 'bilPangkat', teks: 'Hasil dari ' + pk(a, n) + ' − ' + c + ' × 2 adalah ...',
        benar: bil(v - 2 * c), salah: [[bil(a * n - 2 * c), 'pangkat-kali'], [bil((v - c) * 2), 'urutan-operasi'], [bil(Math.pow(n, a) - 2 * c), 'pangkat-kali']],
        bahas: pk(a, n) + ' = ' + Array(n + 1).join(a + ' × ').slice(0, -3) + ' = ' + v + '. Kali dulu: ' + c + ' × 2 = ' + 2 * c + '. Jadi ' + v + ' − ' + 2 * c + ' = ' + fmt(v - 2 * c) + '.' });
    }
    var b = pick(r, [2, 3, 5, 'a']), m = ri(r, 3, 7), k = ri(r, 2, 5), p = ri(r, 2, 6);
    if (lv === 2) {
      var hasil = m + k - p;
      return mk(r, { mapel: M, materi: 'bilangan', level: 2, gen: 'bilPangkat', teks: 'Bentuk sederhana dari ' + pk(b, m) + ' × ' + pk(b, k) + ' : ' + pk(b, p) + ' adalah ...',
        benar: b + sup(hasil), salah: [[b + sup(m * k - p), 'sifat-pangkat'], [b + sup(m + k + p), 'sifat-pangkat'], [b + sup(m * k / p === Math.round(m * k / p) ? m * k / p : m * k + p), 'sifat-pangkat']],
        bahas: 'Perkalian bilangan pokok sama: pangkat dijumlah (' + m + ' + ' + k + ' = ' + (m + k) + '). Pembagian: pangkat dikurang (' + (m + k) + ' − ' + p + ' = ' + hasil + ').' });
    }
    var q = ri(r, 1, m * k - 1), h3 = m * k - q;
    return mk(r, { mapel: M, materi: 'bilangan', level: 3, gen: 'bilPangkat', teks: 'Bentuk sederhana dari (' + pk(b, m) + ')' + sup(k) + ' × ' + b + sup(-q) + ' adalah ...',
      benar: b + sup(h3), salah: [[b + sup(m + k - q), 'sifat-pangkat'], [b + sup(m * k + q), 'sifat-pangkat'], [b + sup(m + k + q), 'sifat-pangkat']],
      bahas: 'Pangkat dipangkatkan: dikali, (' + pk(b, m) + ')' + sup(k) + ' = ' + b + sup(m * k) + '. Lalu ' + b + sup(m * k) + ' × ' + b + sup(-q) + ' = ' + b + sup(m * k + ' + (−' + q + ')') + ' = ' + b + sup(h3) + '.' });
  }
  var BEBAS = [2, 3, 5, 6, 7];
  function rt(k, s) { return (k === 1 ? '' : k) + '√' + s; }
  function bilAkar(r, lv) {
    var s = pick(r, BEBAS);
    if (lv === 1) {
      var k = ri(r, 2, 6), n = k * k * s;
      return mk(r, { mapel: M, materi: 'bilangan', level: 1, gen: 'bilAkar', teks: 'Bentuk sederhana dari √' + n + ' adalah ...',
        benar: rt(k, s), salah: [[rt(k * k, s), 'akar-salah'], [rt(s, k * k), 'akar-salah'], [rt(k, s * 2) === rt(k, s) ? null : rt(k + 1, s), 'akar-salah']],
        bahas: n + ' = ' + k * k + ' × ' + s + ', dan ' + k * k + ' adalah kuadrat sempurna. Jadi √' + n + ' = √' + k * k + ' × √' + s + ' = ' + rt(k, s) + '.' });
    }
    if (lv === 2) {
      var a = ri(r, 2, 9), b = ri(r, 2, 9), c = ri(r, 1, a + b - 1), h = a + b - c;
      return mk(r, { mapel: M, materi: 'bilangan', level: 2, gen: 'bilAkar', teks: 'Hasil dari ' + rt(a, s) + ' + ' + rt(b, s) + ' − ' + rt(c, s) + ' adalah ...',
        benar: rt(h, s), salah: [[rt(h, 3 * s), 'akar-salah'], [rt(h, s * s), 'akar-salah'], [rt(a + b + c, s), 'salah-hitung']],
        bahas: 'Suku akar sejenis (sama-sama √' + s + ') dijumlah seperti biasa: ' + a + ' + ' + b + ' − ' + c + ' = ' + h + '. Bilangan di dalam akar tetap.' });
    }
    var k1 = ri(r, 2, 5), k2 = ri(r, 2, 6); if (k2 === k1) k2++;
    var n1 = k1 * k1 * s, n2 = k2 * k2 * s;
    return mk(r, { mapel: M, materi: 'bilangan', level: 3, gen: 'bilAkar', teks: 'Hasil dari √' + n1 + ' + √' + n2 + ' adalah ...',
      benar: rt(k1 + k2, s), salah: [['√' + (n1 + n2), 'akar-salah'], [rt(k1 * k2, s), 'akar-salah'], [rt(k1 + k2, 2 * s), 'akar-salah']],
      bahas: '√' + n1 + ' = ' + rt(k1, s) + ' dan √' + n2 + ' = ' + rt(k2, s) + '. Jumlahnya ' + rt(k1 + k2, s) + '. Akar tidak boleh dijumlah langsung: √' + n1 + ' + √' + n2 + ' ≠ √' + (n1 + n2) + '.' });
  }
  // notasi ilmiah
  var MANT = [[12, 1], [25, 1], [37, 1], [405, 2], [68, 1], [725, 2], [19, 1], [84, 1]];
  function angkaPanjang(dig, e) { // dig: angka tanpa koma, e: pangkat untuk bentuk d,ddd
    var s = String(dig);
    if (e >= 0) { var nol = e - (s.length - 1); var t = nol >= 0 ? s + Array(nol + 1).join('0') : s.slice(0, s.length + nol) + ',' + s.slice(s.length + nol); return t.replace(/^(\d+)/, function (x) { return x.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }); }
    return '0,' + Array(-e).join('0') + s;
  }
  function mant(dig, des) { var s = String(dig); return s.charAt(0) + (des ? ',' + s.slice(1) : ''); }
  function sci(m, e) { return m + ' × 10<sup>' + (e < 0 ? '−' + (-e) : e) + '</sup>'; }
  function bilIlmiah(r, lv) {
    var mm = pick(r, MANT), e = lv === 2 ? -ri(r, 3, 6) : ri(r, 5, 9), m = mant(mm[0], mm[1]);
    if (lv <= 2) {
      var angka = angkaPanjang(mm[0], e), konteks = e < 0 ? pick(r, ['Ukuran sebuah bakteri adalah ', 'Diameter sebuah sel adalah ', 'Ketebalan selembar lapisan adalah ']) : pick(r, ['Jumlah penduduk sebuah provinsi adalah ', 'Jarak dua benda langit adalah ', 'Anggaran sebuah proyek adalah ']);
      var sat = e < 0 ? ' meter' : konteks.indexOf('Jarak') === 0 ? ' km' : konteks.indexOf('Anggaran') === 0 ? ' rupiah' : ' jiwa';
      return mk(r, { mapel: M, materi: 'bilangan', level: lv, gen: 'bilIlmiah', teks: konteks + angka + sat + '. Bentuk baku (notasi ilmiah) bilangan tersebut adalah ...',
        benar: sci(m, e), salah: [[sci(m, e + 1), 'notasi-ilmiah'], [sci(m, e - 1), 'notasi-ilmiah'], [sci(mm[0], e - mm[1]), 'notasi-ilmiah']],
        bahas: 'Bentuk baku: a × 10<sup>n</sup> dengan 1 ≤ a < 10. Geser koma sampai tersisa satu angka bukan nol di depan koma: ' + m + '. Koma digeser ' + Math.abs(e) + ' kali ' + (e < 0 ? 'ke kanan, jadi pangkatnya negatif.' : 'ke kiri, jadi pangkatnya positif.') });
    }
    var a = pick(r, [2, 3, 4, 5, 6, 8]), b = pick(r, [2, 3, 4, 5, 6]), p = ri(r, 3, 8), q = ri(r, 2, 6), ab = a * b;
    var hasilM = ab >= 10 ? fmt(ab / 10) : String(ab), hasilE = ab >= 10 ? p + q + 1 : p + q;
    return mk(r, { mapel: M, materi: 'bilangan', level: 3, gen: 'bilIlmiah', teks: 'Hasil dari (' + sci(a, p) + ') × (' + sci(b, q) + ') dalam bentuk baku adalah ...',
      benar: sci(hasilM, hasilE), salah: [[ab >= 10 ? sci(ab, p + q) : sci(ab, p * q), 'notasi-ilmiah'], [sci(hasilM, p * q), 'sifat-pangkat'], [sci(hasilM, hasilE + (ab >= 10 ? -1 : 1)), 'notasi-ilmiah']],
      bahas: 'Kalikan angka depannya: ' + a + ' × ' + b + ' = ' + ab + '. Pangkat 10 dijumlah: ' + p + ' + ' + q + ' = ' + (p + q) + '.' + (ab >= 10 ? ' Karena ' + ab + ' ≥ 10, tulis ' + ab + ' = ' + hasilM + ' × 10, sehingga pangkatnya menjadi ' + hasilE + '.' : '') });
  }
  var RASIONAL = [[-0.75, '−' + fr(3, 4)], [-0.5, '−0,5'], [-1.2, '−1,2'], [-0.4, '−' + fr(2, 5)], [0.6, '0,6'], [2 / 3, fr(2, 3)], [0.45, '45%'], [0.25, fr(1, 4)], [-0.3, '−0,3'], [1.25, '1,25'], [-1.5, '−1' + fr(1, 2)], [0.8, '80%']];
  function bilBanding(r, lv) {
    var neg = shuffle(r, RASIONAL.filter(function (x) { return x[0] < 0; })), pos = shuffle(r, RASIONAL.filter(function (x) { return x[0] > 0; }));
    var set = neg.slice(0, 2).concat(pos.slice(0, lv === 1 ? 2 : 1)).concat(lv === 1 ? [] : [neg[2]]);
    var asc = set.slice().sort(function (a, b) { return a[0] - b[0]; });
    var abs = set.slice().sort(function (a, b) { return Math.abs(a[0]) - Math.abs(b[0]); });
    var desc = asc.slice().reverse();
    var tukar = asc.slice(); var t = tukar[0]; tukar[0] = tukar[1]; tukar[1] = t;
    var j = function (a) { return a.map(function (x) { return x[1]; }).join('; '); };
    return mk(r, { mapel: M, materi: 'bilangan', level: lv, gen: 'bilBanding', teks: 'Urutan bilangan ' + j(shuffle(r, set)) + ' dari yang <b>terkecil</b> adalah ...',
      benar: j(asc), salah: [[j(abs), 'banding-rasional'], [j(desc), 'banding-rasional'], [j(tukar), 'banding-rasional']],
      bahas: 'Ubah semua ke desimal: ' + asc.map(function (x) { return x[1] + ' = ' + bil(x[0]); }).join(', ') + '. Bilangan negatif lebih kecil dari nol, dan makin jauh dari nol makin kecil.' });
  }
  function faktorStr(f) { return f.filter(function (x) { return x[1] > 0; }).map(function (x) { return x[1] === 1 ? String(x[0]) : pk(x[0], x[1]); }).join(' × '); }
  function bilFaktor(r, lv) {
    if (lv === 1) {
      var e2 = ri(r, 1, 4), e3 = ri(r, 0, 2), e5 = ri(r, e3 ? 0 : 1, 1), N = Math.pow(2, e2) * Math.pow(3, e3) * Math.pow(5, e5);
      return mk(r, { mapel: M, materi: 'bilangan', level: 1, gen: 'bilFaktor', teks: 'Faktorisasi prima dari ' + fmt(N) + ' adalah ...',
        benar: faktorStr([[2, e2], [3, e3], [5, e5]]), salah: [[faktorStr([[2, e2 + 1], [3, e3], [5, e5]]), 'faktor-prima'], [faktorStr([[2, Math.max(1, e2 - 1)], [3, e3 + 1], [5, e5]]), 'faktor-prima'], [faktorStr([[2, e2], [3, e3], [5, e5 + 1]]), 'faktor-prima'], [faktorStr([[4, 1], [2, Math.max(0, e2 - 2)], [3, e3], [5, e5]]), 'faktor-prima']],
        bahas: 'Bagi terus dengan bilangan prima terkecil: ' + fmt(N) + ' = ' + faktorStr([[2, e2], [3, e3], [5, e5]]) + '. Angka 4 bukan bilangan prima.' });
    }
    var x = pick(r, [2, 3, 4, 5, 6]), a, b; do { a = ri(r, 3, 9); b = ri(r, 3, 9); } while (gcd(a, b) !== 1 || a === b);
    if (lv === 2) {
      var A = x * a * 4, B = x * b * 4, f = gcd(A, B), benda = pick(r, [['buku tulis', 'pensil'], ['roti', 'susu kotak'], ['apel', 'jeruk']]);
      return mk(r, { mapel: M, materi: 'bilangan', level: 2, gen: 'bilFaktor', teks: 'Panitia mempunyai ' + A + ' ' + benda[0] + ' dan ' + B + ' ' + benda[1] + '. Semuanya akan dibagikan ke dalam paket dengan isi sama banyak dan tanpa sisa. Paling banyak paket yang dapat dibuat adalah ...',
        benar: f + ' paket', salah: [[lcm(A, B) + ' paket', 'faktor-prima'], [(f / 2) + ' paket', 'faktor-prima'], [(A + B) / f + ' paket', 'baca-data']],
        bahas: '"Paling banyak paket dengan isi sama" berarti FPB. FPB dari ' + A + ' dan ' + B + ' adalah ' + f + '. Setiap paket berisi ' + A / f + ' ' + benda[0] + ' dan ' + B / f + ' ' + benda[1] + '.' });
    }
    var p = pick(r, [6, 8, 9, 10, 12, 15]), q = pick(r, [8, 10, 12, 14, 15, 18, 20]); if (p === q) q += 4;
    var L = lcm(p, q), jam = ri(r, 6, 9), mnt = jam * 60 + L, pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var jamStr = function (m) { return pad(Math.floor(m / 60) % 24) + '.' + pad(m % 60); };
    return mk(r, { mapel: M, materi: 'bilangan', level: 3, gen: 'bilFaktor', teks: 'Bus A berangkat dari terminal setiap ' + p + ' menit dan bus B setiap ' + q + ' menit. Pada pukul ' + pad(jam) + '.00 kedua bus berangkat bersamaan. Kedua bus akan berangkat bersamaan lagi pada pukul ...',
      benar: jamStr(mnt), salah: [[jamStr(jam * 60 + p * q), 'faktor-prima'], [jamStr(jam * 60 + gcd(p, q)), 'faktor-prima'], [jamStr(jam * 60 + p + q), 'salah-hitung']],
      bahas: '"Bersamaan lagi" berarti KPK. KPK dari ' + p + ' dan ' + q + ' adalah ' + L + ' menit. Pukul ' + pad(jam) + '.00 + ' + L + ' menit = pukul ' + jamStr(mnt) + '.' });
  }
  function bilBs(r, lv) {
    var pool = [], a = ri(r, 2, 9), b = ri(r, 2, 9), m = ri(r, 2, 5), n = ri(r, 2, 5), k = ri(r, 2, 5), s = pick(r, BEBAS);
    function add(t, ok, lab) { pool.push({ t: t, ok: ok, lab: lab }); }
    add('(−' + a + ') × (−' + b + ') = ' + a * b, true, 'bulat-negatif');
    add('−' + a + ' − (−' + b + ') = ' + bil(-a - b), false, 'bulat-negatif');
    add(pk(2, m) + ' × ' + pk(2, n) + ' = ' + pk(2, m * n), m * n === m + n, 'sifat-pangkat');
    add(pk(a, 0) + ' = 1', true, 'sifat-pangkat');
    add('√' + k * k * s + ' = ' + rt(k, s), true, 'akar-salah');
    add('√' + (9 + 16 * a * a / a / a) + ' = √9 + √16', false, 'akar-salah');
    add('0,000' + a + ' = ' + sci(a, -4), true, 'notasi-ilmiah');
    add('−' + fr(1, 2) + ' lebih kecil daripada −' + fr(1, 3), true, 'banding-rasional');
    add(pk(3, 2) + ' = 6', false, 'pangkat-kali');
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'bilangan', level: lv, gen: 'bilBs', teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: 'Ingat: negatif × negatif = positif; perkalian pangkat dengan bilangan pokok sama, pangkatnya dijumlah; akar tidak bisa dipecah pada penjumlahan. ' + pn.filter(function (x) { return !x.ok; }).map(function (x) { return '"' + x.t + '" salah.'; }).join(' ') });
  }
  var IRASIONAL = [['√2', true], ['√5', true], ['π', true], ['√3', true], ['√9', false], [fr(22, 7), false], ['√16', false], ['0,25', false], ['1,333...', false], ['√' + fr(4, 9), false], ['−√7', true]];
  function bilPgk(r, lv) {
    var benar = shuffle(r, IRASIONAL.filter(function (x) { return x[1]; })).slice(0, 2), salah = shuffle(r, IRASIONAL.filter(function (x) { return !x[1]; })).slice(0, 3);
    var opsi = benar.map(function (x) { return { t: x[0], ok: true }; }).concat(salah.map(function (x) { return { t: x[0], ok: false, lab: 'banding-rasional' }; }));
    return mkPgk(r, { mapel: M, materi: 'bilangan', level: lv, gen: 'bilPgk', teks: 'Pilih <b>semua</b> bilangan irasional di bawah ini. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Bilangan irasional tidak dapat ditulis sebagai pecahan a/b, misalnya ' + benar.map(function (x) { return x[0]; }).join(' dan ') + '. Bilangan seperti √9 = 3, √16 = 4, ' + fr(22, 7) + ', dan 1,333... = ' + fr(4, 3) + ' adalah rasional.' });
  }

  // =================== PERBANDINGAN & ARITMETIKA SOSIAL ===================
  function rasSenilai(r, lv) {
    if (lv === 1) {
      var a = ri(r, 3, 8), h = pick(r, [2500, 3000, 3500, 4000, 4500, 6000]), b = a + ri(r, 2, 7), benda = pick(r, ['buku tulis', 'pulpen', 'botol minum', 'roti']);
      return mk(r, { mapel: M, materi: 'rasio', level: 1, gen: 'rasSenilai', teks: 'Harga ' + a + ' ' + benda + ' adalah ' + rp(a * h) + '. Harga ' + b + ' ' + benda + ' yang sama adalah ...',
        benar: rp(b * h), salah: [[rp(a * h * a / b) === rp(Math.round(a * h * a / b)) ? rp(Math.round(a * h * a / b)) : rp(a * h + b * 100), 'senilai-berbalik'], [rp(a * h + (b - a) * 1000), 'salah-hitung'], [rp(a * h * b), 'salah-hitung']],
        isi: fill(b * h, 500, '', 'salah-hitung'),
        bahas: 'Perbandingan senilai: makin banyak barang, makin mahal. Harga satu ' + benda + ' = ' + rp(a * h) + ' : ' + a + ' = ' + rp(h) + '. Harga ' + b + ' ' + benda + ' = ' + b + ' × ' + rp(h) + ' = ' + rp(b * h) + '.' });
    }
    var d, p, q;
    do { p = ri(r, 4, 15); q = ri(r, 3, 20); d = ri(r, 6, 30); } while (p === q || (d * p) % q);
    if (lv === 2) {
      var hasil = d * p / q, senilai = d * q / p;
      return mk(r, { mapel: M, materi: 'rasio', level: 2, gen: 'rasSenilai', teks: 'Sebuah pekerjaan dapat diselesaikan oleh ' + p + ' orang dalam ' + d + ' hari. Jika dikerjakan oleh ' + q + ' orang dengan kemampuan sama, pekerjaan itu selesai dalam ...',
        benar: fmt(hasil) + ' hari', salah: [[fmt(bulat1(senilai)) + ' hari', 'senilai-berbalik'], [fmt(Math.max(1, d - (q - p))) + ' hari', 'senilai-berbalik'], [fmt(d + q - p > 0 ? d + q - p : d + 2) + ' hari', 'senilai-berbalik']],
        isi: fill(hasil, 1, ' hari'),
        bahas: 'Perbandingan berbalik nilai: makin banyak orang, makin cepat selesai. Banyak kerja = ' + p + ' × ' + d + ' = ' + p * d + ' hari-orang. Dengan ' + q + ' orang: ' + p * d + ' : ' + q + ' = ' + fmt(hasil) + ' hari.' });
    }
    // lv3: tambahan pekerja di tengah jalan
    var pp, dd, kk, tt, sisa;
    do { pp = ri(r, 6, 12); dd = ri(r, 20, 40); kk = ri(r, 4, dd - 8); tt = ri(r, 2, 8); sisa = (dd - kk) * pp / (pp + tt); } while (!Number.isInteger(sisa));
    var total = kk + sisa;
    return mk(r, { mapel: M, materi: 'rasio', level: 3, gen: 'rasSenilai', teks: 'Sebuah rumah direncanakan selesai dibangun dalam ' + dd + ' hari oleh ' + pp + ' pekerja. Setelah ' + kk + ' hari bekerja, ditambah ' + tt + ' pekerja lagi. Pembangunan rumah itu selesai lebih cepat dari rencana selama ...',
      benar: (dd - total) + ' hari', salah: [[fmt(bulat1((dd - kk) * (pp + tt) / pp - (dd - kk))) + ' hari', 'senilai-berbalik'], [sisa + ' hari', 'baca-data'], [total + ' hari', 'baca-data']],
      isi: fill(dd - total, 1, ' hari'),
      bahas: 'Sisa pekerjaan = ' + (dd - kk) + ' hari × ' + pp + ' pekerja = ' + (dd - kk) * pp + ' hari-orang. Dikerjakan ' + (pp + tt) + ' pekerja: ' + (dd - kk) * pp + ' : ' + (pp + tt) + ' = ' + sisa + ' hari. Total ' + kk + ' + ' + sisa + ' = ' + total + ' hari, jadi lebih cepat ' + (dd - total) + ' hari.' });
  }
  function rasSkala(r, lv) {
    var S = pick(r, [200000, 250000, 500000, 1500000, 2000000]), j = pick(r, [2, 3, 4, 5, 6, 7, 8, 2.5, 3.5, 4.5]);
    var km = j * S / 100000;
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'rasio', level: 1, gen: 'rasSkala', teks: 'Jarak dua kota pada peta berskala 1 : ' + fmt(S) + ' adalah ' + fmt(j) + ' cm. Jarak sebenarnya kedua kota itu adalah ...',
        benar: fmt(km) + ' km', salah: [[fmt(km * 100) + ' km', 'skala-salah'], [fmt(km / 10) + ' km', 'skala-salah'], [fmt(km * 1000) + ' km', 'skala-salah']],
        bahas: 'Jarak sebenarnya = ' + fmt(j) + ' × ' + fmt(S) + ' cm = ' + fmt(j * S) + ' cm. 1 km = 100.000 cm, jadi ' + fmt(j * S) + ' : 100.000 = ' + fmt(km) + ' km.' });
    }
    if (lv === 2) {
      return mk(r, { mapel: M, materi: 'rasio', level: 2, gen: 'rasSkala', teks: 'Jarak kota A ke kota B sebenarnya ' + fmt(km) + ' km. Pada peta, jarak kedua kota itu ' + fmt(j) + ' cm. Skala peta tersebut adalah ...',
        benar: '1 : ' + fmt(S), salah: [['1 : ' + fmt(S / 100), 'skala-salah'], ['1 : ' + fmt(S * 10), 'skala-salah'], ['1 : ' + fmt(km / j), 'skala-salah']],
        bahas: 'Ubah ke satuan yang sama: ' + fmt(km) + ' km = ' + fmt(km * 100000) + ' cm. Skala = ' + fmt(j) + ' : ' + fmt(km * 100000) + ' = 1 : ' + fmt(S) + '.' });
    }
    var Sd = pick(r, [100, 200, 50]), p = ri(r, 3, 8), l = ri(r, 2, 6), pm = p * Sd / 100, lm = l * Sd / 100;
    return mk(r, { mapel: M, materi: 'rasio', level: 3, gen: 'rasSkala', teks: 'Pada denah berskala 1 : ' + Sd + ', sebuah kamar berbentuk persegi panjang berukuran ' + p + ' cm × ' + l + ' cm. Luas kamar sebenarnya adalah ...',
      benar: fmt(pm * lm) + ' m²', salah: [[fmt(p * l * Sd / 100) + ' m²', 'skala-salah'], [fmt(p * l * Sd) + ' m²', 'skala-salah'], [fmt(2 * (pm + lm)) + ' m²', 'keliling-luas']],
      bahas: 'Ubah setiap sisi dulu: panjang = ' + p + ' × ' + Sd + ' = ' + p * Sd + ' cm = ' + fmt(pm) + ' m, lebar = ' + l + ' × ' + Sd + ' = ' + l * Sd + ' cm = ' + fmt(lm) + ' m. Luas = ' + fmt(pm) + ' × ' + fmt(lm) + ' = ' + fmt(pm * lm) + ' m². Luas pada denah tidak cukup dikali skala sekali.' });
  }
  function rasDiskon(r, lv) {
    var Hg = pick(r, [80000, 120000, 150000, 200000, 240000, 250000, 300000, 400000]), d = pick(r, [10, 15, 20, 25, 30, 40]);
    var barang = pick(r, ['sepatu', 'tas sekolah', 'jaket', 'kemeja', 'helm']);
    if (lv === 1) {
      var bayar = Hg * (100 - d) / 100;
      return mk(r, { mapel: M, materi: 'rasio', level: 1, gen: 'rasDiskon', teks: 'Harga sebuah ' + barang + ' ' + rp(Hg) + '. Toko memberikan diskon ' + d + '%. Harga yang harus dibayar adalah ...',
        benar: rp(bayar), salah: [[rp(Hg * d / 100), 'persen-dasar'], [rp(Hg * (100 + d) / 100), 'persen-dasar'], [rp(Hg - d * 1000), 'persen-dasar']],
        bahas: 'Diskon = ' + d + '% × ' + rp(Hg) + ' = ' + rp(Hg * d / 100) + '. Harga bayar = ' + rp(Hg) + ' − ' + rp(Hg * d / 100) + ' = ' + rp(bayar) + '.' });
    }
    if (lv === 2) {
      var d2 = pick(r, [10, 20]), h1 = Hg * (100 - d) / 100, h2 = h1 * (100 - d2) / 100;
      return mk(r, { mapel: M, materi: 'rasio', level: 2, gen: 'rasDiskon', teks: 'Sebuah ' + barang + ' berharga ' + rp(Hg) + ' mendapat diskon ' + d + '% + ' + d2 + '% (diskon kedua dihitung dari harga setelah diskon pertama). Harga yang harus dibayar adalah ...',
        benar: rp(h2), salah: [[rp(Hg * (100 - d - d2) / 100), 'bunga-salah'], [rp(h1), 'baca-data'], [rp(Hg * (d + d2) / 100), 'persen-dasar']],
        bahas: 'Setelah diskon ' + d + '%: ' + rp(Hg) + ' − ' + rp(Hg * d / 100) + ' = ' + rp(h1) + '. Diskon ' + d2 + '% dari ' + rp(h1) + ' = ' + rp(h1 * d2 / 100) + '. Bayar ' + rp(h2) + '. Diskon ' + d + '% + ' + d2 + '% tidak sama dengan diskon ' + (d + d2) + '%.' });
    }
    var pj = pick(r, [10, 11]), hd = Hg * (100 - d) / 100, tot = hd * (100 + pj) / 100;
    return mk(r, { mapel: M, materi: 'rasio', level: 3, gen: 'rasDiskon', teks: 'Harga sebuah ' + barang + ' ' + rp(Hg) + '. Setelah mendapat diskon ' + d + '%, pembeli dikenai pajak ' + pj + '% dari harga setelah diskon. Total yang harus dibayar adalah ...',
      benar: rp(tot), salah: [[rp(Hg * (100 - d + pj) / 100), 'bunga-salah'], [rp(hd), 'baca-data'], [rp(Hg * (100 + pj) / 100 - Hg * d / 100), 'persen-dasar']],
      bahas: 'Harga setelah diskon = ' + rp(Hg) + ' × ' + (100 - d) + '% = ' + rp(hd) + '. Pajak = ' + pj + '% × ' + rp(hd) + ' = ' + rp(hd * pj / 100) + '. Total = ' + rp(tot) + '.' });
  }
  function rasUntung(r, lv) {
    var B = pick(r, [40000, 50000, 80000, 120000, 200000, 250000]), p = pick(r, [10, 15, 20, 25, 30, 40]);
    if (lv <= 2) {
      var untung = lv === 1, J = untung ? B * (100 + p) / 100 : B * (100 - p) / 100, sel = Math.abs(J - B);
      var salahDasar = bulat1(sel / J * 100);
      return mk(r, { mapel: M, materi: 'rasio', level: lv, gen: 'rasUntung', teks: 'Seorang pedagang membeli barang seharga ' + rp(B) + ' dan menjualnya seharga ' + rp(J) + '. Persentase ' + (untung ? 'keuntungan' : 'kerugian') + ' pedagang itu adalah ...',
        benar: p + '%', salah: [[fmt(salahDasar) + '%', 'persen-dasar'], [fmt(sel / 1000) + '%', 'persen-dasar'], [(100 - p) + '%', 'persen-dasar']],
        bahas: (untung ? 'Untung' : 'Rugi') + ' = ' + rp(sel) + '. Persentase dihitung dari harga beli: ' + rp(sel) + ' : ' + rp(B) + ' × 100% = ' + p + '%.' });
    }
    var lusin = ri(r, 2, 5), hl = pick(r, [24000, 30000, 36000, 42000, 48000]), hb = hl / 12 + pick(r, [500, 1000, 1500]);
    var modal = lusin * hl, jual = lusin * 12 * hb, un = jual - modal, pct = bulat1(un / modal * 100);
    return mk(r, { mapel: M, materi: 'rasio', level: 3, gen: 'rasUntung', teks: 'Bu Rina membeli ' + lusin + ' lusin gantungan kunci dengan harga ' + rp(hl) + ' per lusin. Semua gantungan kunci dijual dengan harga ' + rp(hb) + ' per buah. Keuntungan Bu Rina adalah ...',
      benar: rp(un), salah: [[rp(hb * lusin - modal > 0 ? hb * lusin * 12 - hl : un + 1000), 'model-cerita'], [rp(jual), 'baca-data'], [rp((hb - hl / 12) * lusin), 'model-cerita']],
      isi: function (r2) { return [rp(un + ri(r2, 1, 4) * 1000), 'salah-hitung']; },
      bahas: '1 lusin = 12 buah. Modal = ' + lusin + ' × ' + rp(hl) + ' = ' + rp(modal) + '. Penjualan = ' + lusin * 12 + ' × ' + rp(hb) + ' = ' + rp(jual) + '. Untung = ' + rp(un) + ' (sekitar ' + fmt(pct) + '% dari modal).' });
  }
  function rasBunga(r, lv) {
    var Mo = pick(r, [1000000, 1200000, 2000000, 2400000, 3000000, 5000000]), b = pick(r, [6, 8, 9, 10, 12]), n = pick(r, [3, 4, 6, 8, 9, 10]);
    var bunga = Mo * b / 100 * n / 12;
    if (lv === 1) return mk(r, { mapel: M, materi: 'rasio', level: 1, gen: 'rasBunga', teks: 'Kak Dimas menabung ' + rp(Mo) + ' di bank dengan bunga tunggal ' + b + '% per tahun. Besar bunga yang diterima setelah ' + n + ' bulan adalah ...',
      benar: rp(bunga), salah: [[rp(Mo * b / 100 * n), 'bunga-salah'], [rp(Mo * b / 100), 'bunga-salah'], [rp(Mo + bunga), 'baca-data']],
      bahas: 'Bunga setahun = ' + b + '% × ' + rp(Mo) + ' = ' + rp(Mo * b / 100) + '. Bunga ' + n + ' bulan = ' + fr(n, 12) + ' × ' + rp(Mo * b / 100) + ' = ' + rp(bunga) + '.' });
    if (lv === 2) return mk(r, { mapel: M, materi: 'rasio', level: 2, gen: 'rasBunga', teks: 'Raka menabung ' + rp(Mo) + ' di koperasi dengan bunga tunggal ' + b + '% per tahun. Jumlah tabungan Raka setelah ' + n + ' bulan adalah ...',
      benar: rp(Mo + bunga), salah: [[rp(Mo + Mo * b / 100 * n), 'bunga-salah'], [rp(bunga), 'baca-data'], [rp(Mo + Mo * b / 100), 'bunga-salah']],
      bahas: 'Bunga ' + n + ' bulan = ' + fr(n, 12) + ' × ' + b + '% × ' + rp(Mo) + ' = ' + rp(bunga) + '. Tabungan akhir = ' + rp(Mo) + ' + ' + rp(bunga) + ' = ' + rp(Mo + bunga) + '.' });
    return mk(r, { mapel: M, materi: 'rasio', level: 3, gen: 'rasBunga', teks: 'Tabungan awal Nisa ' + rp(Mo) + '. Setelah beberapa bulan, tabungannya menjadi ' + rp(Mo + bunga) + '. Jika bank memberi bunga tunggal ' + b + '% per tahun, lama Nisa menabung adalah ...',
      benar: n + ' bulan', salah: [[fmt(bulat1(bunga / (Mo * b / 100))) + ' bulan', 'bunga-salah'], [(n + 2) + ' bulan', 'salah-hitung'], [fmt(bulat1(n / 12)) + ' bulan', 'bunga-salah']],
      bahas: 'Bunga = ' + rp(Mo + bunga) + ' − ' + rp(Mo) + ' = ' + rp(bunga) + '. Bunga per bulan = ' + b + '% × ' + rp(Mo) + ' : 12 = ' + rp(Mo * b / 1200) + '. Lama = ' + rp(bunga) + ' : ' + rp(Mo * b / 1200) + ' = ' + n + ' bulan.' });
  }
  function jamMenit(x) { var j = Math.floor(x), m = Math.round((x - j) * 60); return (j ? j + ' jam' : '') + (j && m ? ' ' : '') + (m ? m + ' menit' : ''); }
  function rasLaju(r, lv) {
    if (lv === 1) {
      var v = pick(r, [40, 45, 50, 60, 72, 80]), t = pick(r, [1.5, 2, 2.5, 0.75, 1.25]), s = v * t;
      return mk(r, { mapel: M, materi: 'rasio', level: 1, gen: 'rasLaju', teks: 'Sebuah mobil menempuh jarak ' + fmt(s) + ' km dalam waktu ' + jamMenit(t) + '. Kecepatan rata-rata mobil itu adalah ...',
        benar: v + ' km/jam', salah: [[fmt(bulat1(s / (Math.floor(t) + (t % 1) * 100 / 60 * 0 + Math.round((t % 1) * 60) / 100))) + ' km/jam', 'laju-salah'], [fmt(bulat1(s * t)) + ' km/jam', 'laju-salah'], [fmt(bulat1(t / s * 1000)) + ' km/jam', 'laju-salah']],
        isi: fill(v, 5, ' km/jam', 'laju-salah'),
        bahas: jamMenit(t) + ' = ' + fmt(t) + ' jam (60 menit = 1 jam). Kecepatan = jarak : waktu = ' + fmt(s) + ' : ' + fmt(t) + ' = ' + v + ' km/jam.' });
    }
    if (lv === 2) {
      var deb = pick(r, [5, 8, 10, 12, 15, 20]), mnt = pick(r, [15, 20, 25, 30, 45]), V = deb * mnt;
      return mk(r, { mapel: M, materi: 'rasio', level: 2, gen: 'rasLaju', teks: 'Sebuah bak berisi ' + fmt(V) + ' liter air dikuras dengan pompa berdebit ' + deb + ' liter/menit. Waktu yang diperlukan sampai bak kosong adalah ...',
        benar: mnt + ' menit', salah: [[fmt(V * deb) + ' menit', 'laju-salah'], [fmt(bulat1(mnt / 60)) + ' menit', 'laju-salah'], [(mnt + 5) + ' menit', 'salah-hitung']],
        bahas: 'Waktu = volume : debit = ' + fmt(V) + ' : ' + deb + ' = ' + mnt + ' menit.' });
    }
    var v1 = pick(r, [40, 50, 60]), v2 = pick(r, [30, 45, 50, 70]), t3 = pick(r, [1.5, 2, 2.5, 3]), D = (v1 + v2) * t3, jam0 = ri(r, 6, 9);
    var tiba = jam0 * 60 + t3 * 60, fmtJ = function (m) { return (Math.floor(m / 60) < 10 ? '0' : '') + Math.floor(m / 60) + '.' + (m % 60 < 10 ? '0' : '') + m % 60; };
    var salah1 = v1 !== v2 ? jam0 * 60 + Math.round(D / Math.abs(v1 - v2) * 60) : tiba + 30;
    return mk(r, { mapel: M, materi: 'rasio', level: 3, gen: 'rasLaju', teks: 'Jarak kota P dan Q adalah ' + fmt(D) + ' km. Pada pukul ' + fmtJ(jam0 * 60) + ', Andi berangkat dari P ke Q dengan kecepatan ' + v1 + ' km/jam, dan Budi berangkat dari Q ke P dengan kecepatan ' + v2 + ' km/jam melalui jalan yang sama. Mereka berpapasan pada pukul ...',
      benar: fmtJ(tiba), salah: [[fmtJ(salah1 % 1440), 'laju-salah'], [fmtJ(jam0 * 60 + Math.round(D / v1 * 60)), 'laju-salah'], [fmtJ(jam0 * 60 + Math.round(t3 * 100)), 'laju-salah']],
      bahas: 'Berlawanan arah: kecepatan dijumlah, ' + v1 + ' + ' + v2 + ' = ' + (v1 + v2) + ' km/jam. Waktu = ' + fmt(D) + ' : ' + (v1 + v2) + ' = ' + fmt(t3) + ' jam' + (t3 % 1 ? ' = ' + jamMenit(t3) : '') + '. Berpapasan pukul ' + fmtJ(tiba) + '.' });
  }
  function rasBs(r, lv) {
    var pool = [], a = ri(r, 3, 6), h = pick(r, [2000, 2500, 3000]), S = pick(r, [100000, 200000, 500000]);
    function add(t, ok, lab) { pool.push({ t: t, ok: ok, lab: lab }); }
    add('Banyak pekerja dan lama waktu menyelesaikan pekerjaan merupakan perbandingan berbalik nilai.', true, 'senilai-berbalik');
    add('Banyak barang yang dibeli dan total harganya merupakan perbandingan berbalik nilai.', false, 'senilai-berbalik');
    add('Kecepatan kendaraan dan waktu tempuh untuk jarak yang sama merupakan perbandingan senilai.', false, 'senilai-berbalik');
    add('Jika ' + a + ' pensil harganya ' + rp(a * h) + ', maka ' + 2 * a + ' pensil harganya ' + rp(2 * a * h) + '.', true, 'senilai-berbalik');
    add('Pada peta berskala 1 : ' + fmt(S) + ', jarak 1 cm mewakili ' + fmt(S / 100000) + ' km.', true, 'skala-salah');
    add('Diskon 20% lalu diskon 10% sama dengan diskon 30%.', false, 'bunga-salah');
    add('Persentase keuntungan dihitung dari harga beli.', true, 'persen-dasar');
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'rasio', level: lv, gen: 'rasBs', teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: 'Senilai: keduanya naik bersama. Berbalik nilai: satu naik, satu turun. ' + pn.filter(function (x) { return !x.ok; }).map(function (x) { return '"' + x.t + '" salah.'; }).join(' ') });
  }

  // =================== ALJABAR ===================
  function aljSederhana(r, lv) {
    if (lv === 1) {
      var a = ri(r, 2, 9), b = ri(r, 2, 9), c = ri(r, 1, 9), d = ri(r, 1, 9); if (c === a) c++;
      var X = a - c, Y = b + d;
      return mk(r, { mapel: M, materi: 'aljabar', level: 1, gen: 'aljSederhana', teks: 'Bentuk sederhana dari ' + poli([[a, 'x'], [b, 'y'], [-c, 'x'], [d, 'y']]) + ' adalah ...',
        benar: poli([[X, 'x'], [Y, 'y']]), salah: [[poli([[X + Y, 'xy']]), 'suku-tak-sejenis'], [poli([[a + c, 'x'], [Y, 'y']]), 'salah-hitung'], [poli([[X, 'x'], [b - d, 'y']]), 'salah-hitung']],
        bahas: 'Kelompokkan suku sejenis: (' + a + ' − ' + c + ')x + (' + b + ' + ' + d + ')y = ' + poli([[X, 'x'], [Y, 'y']]) + '. Suku x dan y tidak bisa dijumlah menjadi xy.' });
    }
    if (lv === 2) {
      var p = ri(r, 2, 6), q = ri(r, 2, 6), m = ri(r, 1, 9), e = ri(r, 1, 5), f = ri(r, 1, 9);
      var kx = p * q - e * 1, k0 = -p * m - e * f;
      // a(qx − m) − e(x + f)
      return mk(r, { mapel: M, materi: 'aljabar', level: 2, gen: 'aljSederhana', teks: 'Bentuk sederhana dari ' + p + '(' + poli([[q, 'x'], [-m, '']]) + ') − ' + e + '(x + ' + f + ') adalah ...',
        benar: poli([[kx, 'x'], [k0, '']]), salah: [[poli([[kx, 'x'], [-p * m + e * f, '']]), 'distributif'], [poli([[kx, 'x'], [-m - e * f, '']]), 'distributif'], [poli([[p * q + e, 'x'], [-p * m + e * f, '']]), 'distributif']],
        bahas: p + '(' + poli([[q, 'x'], [-m, '']]) + ') = ' + poli([[p * q, 'x'], [-p * m, '']]) + ' dan −' + e + '(x + ' + f + ') = ' + poli([[-e, 'x'], [-e * f, '']]) + '. Jumlahkan: ' + poli([[kx, 'x'], [k0, '']]) + '.' });
    }
    var s1 = ri(r, 1, 7) * (r() < 0.5 ? -1 : 1), s2 = ri(r, 1, 7);
    var B = s1 + s2, C = s1 * s2;
    return mk(r, { mapel: M, materi: 'aljabar', level: 3, gen: 'aljSederhana', teks: 'Hasil dari (x ' + (s1 < 0 ? '− ' + -s1 : '+ ' + s1) + ')(x + ' + s2 + ') adalah ...',
      benar: poli([[1, 'x²'], [B, 'x'], [C, '']]), salah: [[poli([[1, 'x²'], [C, '']]), 'distributif'], [poli([[1, 'x²'], [C, 'x'], [B, '']]), 'distributif'], [poli([[1, 'x²'], [-B || 1, 'x'], [C, '']]), 'bulat-negatif']],
      bahas: 'Kalikan setiap suku: x·x + x·' + s2 + ' + (' + bil(s1) + ')·x + (' + bil(s1) + ')·' + s2 + ' = x² + ' + s2 + 'x ' + (s1 < 0 ? '− ' : '+ ') + (Math.abs(s1) === 1 ? '' : Math.abs(s1)) + 'x ' + (C < 0 ? '− ' + -C : '+ ' + C) + ' = ' + poli([[1, 'x²'], [B, 'x'], [C, '']]) + '.' });
  }
  function aljPersamaan(r, lv) {
    var x = ri(r, -6, 12); if (x === 0) x = 3;
    if (lv === 1) {
      var a = ri(r, 2, 9), b = ri(r, 1, 20), c = a * x + b;
      return mk(r, { mapel: M, materi: 'aljabar', level: 1, gen: 'aljPersamaan', teks: 'Nilai x yang memenuhi ' + poli([[a, 'x'], [b, '']]) + ' = ' + bil(c) + ' adalah ...',
        benar: 'x = ' + bil(x), salah: [Number.isInteger((c + b) / a) ? ['x = ' + bil((c + b) / a), 'pindah-ruas'] : ['x = ' + fmt(bulat1((c + b) / a)), 'pindah-ruas'], ['x = ' + bil((c - b) * a), 'pindah-ruas'], ['x = ' + bil(c - b), 'pindah-ruas']],
        bahas: 'Kurangi kedua ruas dengan ' + b + ': ' + a + 'x = ' + bil(c - b) + '. Bagi kedua ruas dengan ' + a + ': x = ' + bil(x) + '.' });
    }
    if (lv === 2) {
      var a2 = ri(r, 3, 9), c2 = ri(r, 1, a2 - 1), b2 = ri(r, -10, 10), d2 = (a2 - c2) * x + b2;
      return mk(r, { mapel: M, materi: 'aljabar', level: 2, gen: 'aljPersamaan', teks: 'Penyelesaian dari ' + poli([[a2, 'x'], [b2, '']]) + ' = ' + poli([[c2, 'x'], [d2, '']]) + ' adalah ...',
        benar: 'x = ' + bil(x), salah: [['x = ' + bil(Number.isInteger((d2 + b2) / (a2 - c2)) ? (d2 + b2) / (a2 - c2) : x + 2), 'pindah-ruas'], [Number.isInteger((d2 - b2) / (a2 + c2)) ? ['x = ' + bil((d2 - b2) / (a2 + c2)), 'pindah-ruas'][0] : 'x = ' + bil(-x), 'pindah-ruas'], ['x = ' + bil(-x || 1), 'bulat-negatif']],
        bahas: 'Kumpulkan suku x di kiri dan angka di kanan: ' + a2 + 'x − ' + c2 + 'x = ' + bil(d2) + ' − ' + kur(b2) + ', sehingga ' + (a2 - c2) + 'x = ' + bil(d2 - b2) + ' dan x = ' + bil(x) + '.' });
    }
    var A = ri(r, 2, 5), Bb = ri(r, 1, 6), D = ri(r, 2, 6), Ee = ri(r, 1, 6); if (D === A) D++;
    var C3 = A * (x - Bb) - D * (x + Ee);
    // A(x − Bb) − C3 = D(x + Ee)  -> setelah dipindah: (A−D)x = A·Bb + D·Ee + C3
    var C3s = C3 >= 0 ? ' − ' + C3 : ' + ' + -C3;
    return mk(r, { mapel: M, materi: 'aljabar', level: 3, gen: 'aljPersamaan', teks: 'Nilai x yang memenuhi ' + A + '(x − ' + Bb + ')' + C3s + ' = ' + D + '(x + ' + Ee + ') adalah ...',
      benar: 'x = ' + bil(x), salah: [['x = ' + bil(-x), 'pindah-ruas'], ['x = ' + bil(x + Bb), 'distributif'], ['x = ' + bil(x - Ee || x + 4), 'distributif']],
      bahas: 'Buka kurung: ' + poli([[A, 'x'], [-A * Bb - C3, '']]) + ' = ' + poli([[D, 'x'], [D * Ee, '']]) + '. Kumpulkan: ' + poli([[A - D, 'x']]) + ' = ' + bil(D * Ee + A * Bb + C3) + ', jadi x = ' + bil(x) + '.' });
  }
  function aljPertidaksamaan(r, lv) {
    if (lv <= 2) {
      var k = ri(r, -5, 8), a = ri(r, 2, 6), b = ri(r, -9, 9), neg = lv === 2, A = neg ? -a : a, c = A * k + b;
      var tanda = pick(r, ['<', '>']), hasil = neg ? (tanda === '<' ? '>' : '<') : tanda, balik = hasil === '<' ? '>' : '<';
      return mk(r, { mapel: M, materi: 'aljabar', level: lv, gen: 'aljPertidaksamaan', teks: 'Penyelesaian dari ' + poli([[A, 'x'], [b, '']]) + ' ' + tanda + ' ' + bil(c) + ' adalah ...',
        benar: 'x ' + hasil + ' ' + bil(k), salah: [['x ' + balik + ' ' + bil(k), 'tanda-pertidaksamaan'], ['x ' + hasil + ' ' + bil(-k || 2), 'bulat-negatif'], ['x ' + balik + ' ' + bil(-k || 2), 'tanda-pertidaksamaan']],
        bahas: 'Pindahkan ' + bil(b) + ': ' + poli([[A, 'x']]) + ' ' + tanda + ' ' + bil(c - b) + '. Bagi dengan ' + bil(A) + (neg ? '. Karena dibagi bilangan negatif, tanda dibalik' : '') + ': x ' + hasil + ' ' + bil(k) + '.' });
    }
    var p = pick(r, [3000, 4000, 5000]), q = pick(r, [2000, 2500, 3000]), t = ri(r, 4, 9), U0 = p + q * (t - 1) + ri(r, 0, q / 500 - 1) * 500;
    return mk(r, { mapel: M, materi: 'aljabar', level: 3, gen: 'aljPertidaksamaan', teks: 'Tarif parkir sepeda motor ' + rp(p) + ' untuk 1 jam pertama dan ' + rp(q) + ' untuk setiap jam berikutnya. Uang Dika ' + rp(U0) + '. Paling lama Dika dapat parkir selama ...',
      benar: t + ' jam', salah: [[Math.floor(U0 / q) + ' jam', 'model-cerita'], [(t - 1) + ' jam', 'model-cerita'], [Math.floor((U0 - p) / q) + 2 + ' jam', 'model-cerita']],
      bahas: 'Misalkan lama parkir t jam: ' + fmt(p) + ' + ' + fmt(q) + '(t − 1) ≤ ' + fmt(U0) + '. Jadi ' + fmt(q) + '(t − 1) ≤ ' + fmt(U0 - p) + ', t − 1 ≤ ' + fmt(bulat1((U0 - p) / q)) + ', sehingga t paling besar ' + t + ' jam.' });
  }
  function aljCerita(r, lv) {
    if (lv === 1) {
      var k = ri(r, 3, 5), anak = ri(r, 8, 14), tot = anak * (k + 1);
      return mk(r, { mapel: M, materi: 'aljabar', level: 1, gen: 'aljCerita', teks: 'Umur ayah ' + k + ' kali umur Bima. Jumlah umur mereka ' + tot + ' tahun. Umur Bima sekarang adalah ...',
        benar: anak + ' tahun', salah: [[tot / k === Math.round(tot / k) ? tot / k + ' tahun' : (anak + 2) + ' tahun', 'model-cerita'], [anak * k + ' tahun', 'baca-data'], [Math.round(tot / 2) + ' tahun', 'model-cerita']],
        bahas: 'Misalkan umur Bima = x, umur ayah = ' + k + 'x. x + ' + k + 'x = ' + tot + ', jadi ' + (k + 1) + 'x = ' + tot + ' dan x = ' + anak + '.' });
    }
    if (lv === 2) {
      var l = ri(r, 4, 15), sel = ri(r, 2, 8), pj = l + sel, K = 2 * (pj + l);
      return mk(r, { mapel: M, materi: 'aljabar', level: 2, gen: 'aljCerita', teks: 'Panjang sebuah kebun ' + sel + ' m lebih dari lebarnya. Keliling kebun itu ' + K + ' m. Luas kebun itu adalah ...',
        benar: pj * l + ' m²', salah: [[(K / 2) * l + ' m²', 'model-cerita'], [(pj + sel) * pj + ' m²', 'model-cerita'], [K + ' m²', 'keliling-luas']],
        bahas: 'Misalkan lebar = x, panjang = x + ' + sel + '. Keliling: 2(x + ' + sel + ' + x) = ' + K + ', jadi 4x + ' + 2 * sel + ' = ' + K + ' dan x = ' + l + '. Panjang ' + pj + ' m. Luas = ' + pj + ' × ' + l + ' = ' + pj * l + ' m².' });
    }
    var n = pick(r, [3, 4, 5]), awal = ri(r, 5, 25) * 2 + 1, S = 0; for (var i = 0; i < n; i++) S += awal + 2 * i;
    var terbesar = awal + 2 * (n - 1);
    return mk(r, { mapel: M, materi: 'aljabar', level: 3, gen: 'aljCerita', teks: 'Jumlah ' + n + ' bilangan ganjil berurutan adalah ' + S + '. Bilangan terbesar dari bilangan-bilangan itu adalah ...',
      benar: String(terbesar), salah: [[String(awal), 'baca-data'], [String(terbesar + 2), 'model-cerita'], [String(S / n + n), 'model-cerita']],
      bahas: 'Bilangan ganjil berurutan selisihnya 2: x, x + 2, ' + (n > 3 ? 'x + 4, ..., ' : '') + 'x + ' + 2 * (n - 1) + '. Jumlahnya ' + n + 'x + ' + (n * (n - 1)) + ' = ' + S + ', jadi x = ' + awal + '. Terbesar = ' + terbesar + '.' });
  }
  function aljSpldv(r, lv) {
    if (lv === 1) {
      var x = ri(r, 2, 15), y = ri(r, 1, x - 1);
      return mk(r, { mapel: M, materi: 'aljabar', level: 1, gen: 'aljSpldv', teks: 'Diketahui x + y = ' + (x + y) + ' dan x − y = ' + (x - y) + '. Nilai x × y adalah ...',
        benar: String(x * y), salah: [[String(x + y), 'baca-data'], [String((x + 1) * (y - 1)), 'spldv-salah'], [String(x * x), 'spldv-salah']],
        bahas: 'Jumlahkan kedua persamaan: 2x = ' + 2 * x + ', x = ' + x + '. Substitusi: y = ' + (x + y) + ' − ' + x + ' = ' + y + '. Jadi x × y = ' + x * y + '.' });
    }
    var hA = pick(r, [2000, 2500, 3000, 3500, 4000, 5000]), hB = pick(r, [1500, 2000, 3000, 4500, 6000]); if (hA === hB) hB += 1000;
    if (lv === 2) {
      var a1 = ri(r, 2, 4), b1 = ri(r, 1, 3), a2 = ri(r, 1, 3), b2 = ri(r, 2, 4); if (a1 * b2 === a2 * b1) b2++;
      var benda = pick(r, [['buku', 'pensil'], ['apel', 'jeruk'], ['roti', 'susu']]), tanya = ri(r, 1, 3);
      return mk(r, { mapel: M, materi: 'aljabar', level: 2, gen: 'aljSpldv', teks: 'Harga ' + a1 + ' ' + benda[0] + ' dan ' + b1 + ' ' + benda[1] + ' adalah ' + rp(a1 * hA + b1 * hB) + '. Harga ' + a2 + ' ' + benda[0] + ' dan ' + b2 + ' ' + benda[1] + ' adalah ' + rp(a2 * hA + b2 * hB) + '. Harga ' + tanya + ' ' + benda[0] + ' dan ' + tanya + ' ' + benda[1] + ' adalah ...',
        benar: rp(tanya * (hA + hB)), salah: [[rp(tanya * (hA + hB) + 500), 'spldv-salah'], [rp(tanya * 2 * hA), 'spldv-salah'], [rp(tanya * 2 * hB), 'spldv-salah']],
        isi: function (r2) { return [rp(tanya * (hA + hB) + ri(r2, 1, 4) * 1000 * (r2() < 0.5 ? -1 : 1)), 'salah-hitung']; },
        bahas: 'Misalkan ' + benda[0] + ' = x, ' + benda[1] + ' = y. ' + a1 + 'x + ' + b1 + 'y = ' + fmt(a1 * hA + b1 * hB) + ' dan ' + a2 + 'x + ' + b2 + 'y = ' + fmt(a2 * hA + b2 * hB) + '. Dengan eliminasi dan substitusi: x = ' + fmt(hA) + ', y = ' + fmt(hB) + '. Jadi ' + tanya + 'x + ' + tanya + 'y = ' + rp(tanya * (hA + hB)) + '.' });
    }
    var td = pick(r, [15000, 20000, 25000]), ta = pick(r, [8000, 10000, 12000]), nd = ri(r, 20, 60), na = ri(r, 20, 80), N = nd + na, Tot = nd * td + na * ta;
    return mk(r, { mapel: M, materi: 'aljabar', level: 3, gen: 'aljSpldv', teks: 'Harga tiket masuk taman wisata ' + rp(td) + ' untuk dewasa dan ' + rp(ta) + ' untuk anak-anak. Pada suatu hari terjual ' + N + ' tiket dengan pendapatan ' + rp(Tot) + '. Banyak tiket anak-anak yang terjual adalah ...',
      benar: na + ' tiket', salah: [[nd + ' tiket', 'baca-data'], [Math.round(N / 2) + ' tiket', 'model-cerita'], [Math.round(Tot / (td + ta)) + ' tiket', 'spldv-salah']],
      isi: fill(na, 2, ' tiket', 'spldv-salah'),
      bahas: 'Misalkan dewasa = x, anak = y. x + y = ' + N + ' dan ' + fmt(td) + 'x + ' + fmt(ta) + 'y = ' + fmt(Tot) + '. Kalikan persamaan pertama dengan ' + fmt(ta) + ' lalu kurangkan: ' + fmt(td - ta) + 'x = ' + fmt(Tot - N * ta) + ', x = ' + nd + '. Jadi y = ' + na + '.' });
  }
  function aljBs(r, lv) {
    var pool = [], a = ri(r, 2, 7), b = ri(r, 2, 7), c = ri(r, 2, 6), k = ri(r, 2, 6);
    function add(t, ok, lab) { pool.push({ t: t, ok: ok, lab: lab }); }
    add(a + 'x + ' + b + 'y = ' + (a + b) + 'xy', false, 'suku-tak-sejenis');
    add('−' + c + '(x − ' + b + ') = −' + c + 'x + ' + b * c, true, 'distributif');
    add('−' + c + '(x − ' + b + ') = −' + c + 'x − ' + b * c, false, 'distributif');
    add('Jika −' + a + 'x > ' + a * k + ', maka x < −' + k, true, 'tanda-pertidaksamaan');
    add('Jika −' + a + 'x > ' + a * k + ', maka x > −' + k, false, 'tanda-pertidaksamaan');
    add('x = ' + k + ' adalah penyelesaian dari ' + a + 'x − ' + b + ' = ' + (a * k - b), true, 'pindah-ruas');
    add(a + 'x² + ' + b + 'x² = ' + (a + b) + 'x²', true, 'suku-tak-sejenis');
    add('(x + ' + c + ')² = x² + ' + c * c, false, 'distributif');
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'aljabar', level: lv, gen: 'aljBs', teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: 'Hanya suku sejenis yang bisa dijumlah, tanda minus di depan kurung berlaku untuk semua suku di dalamnya, dan tanda pertidaksamaan dibalik saat dibagi bilangan negatif. ' + pn.filter(function (x) { return !x.ok; }).map(function (x) { return '"' + x.t + '" salah.'; }).join(' ') });
  }
  function aljPgk(r, lv) {
    var a = ri(r, 2, 4), c = a * ri(r, 3, 6), pas = [], tak = [];
    for (var x = 0; x <= c / a; x++) { var y = c - a * x; pas.push('(' + x + ', ' + y + ')'); }
    pas = shuffle(r, pas).slice(0, 2);
    for (var i = 0; i < 6; i++) { var xx = ri(r, 0, c / a), yy = c - a * xx + pick(r, [-2, -1, 1, 2, a]); var s = '(' + xx + ', ' + yy + ')'; if (pas.indexOf(s) < 0 && tak.indexOf(s) < 0) tak.push(s); }
    tak.push('(' + (c - a) + ', 1)');
    var opsi = pas.map(function (t) { return { t: t, ok: true }; }).concat(shuffle(r, tak).filter(function (t) { return pas.indexOf(t) < 0; }).slice(0, 3).map(function (t) { return { t: t, ok: false, lab: 'fungsi-substitusi' }; }));
    return mkPgk(r, { mapel: M, materi: 'aljabar', level: lv, gen: 'aljPgk', teks: 'Pilih <b>semua</b> pasangan (x, y) yang memenuhi persamaan ' + a + 'x + y = ' + c + '. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Substitusikan setiap pasangan: ' + a + ' × x + y harus sama dengan ' + c + '. Pasangan yang benar: ' + pas.join(' dan ') + '. Perhatikan urutan (x, y): angka pertama x, angka kedua y.' });
  }

  // =================== RELASI, FUNGSI, BARISAN & DERET ===================
  function funNilai(r, lv) {
    if (lv === 1) {
      var a = ri(r, 2, 9) * (r() < 0.3 ? -1 : 1), b = ri(r, -12, 12), k = ri(r, -6, 8); if (!k) k = 4;
      return mk(r, { mapel: M, materi: 'fungsi', level: 1, gen: 'funNilai', teks: 'Diketahui f(x) = ' + poli([[a, 'x'], [b, '']]) + '. Nilai f(' + bil(k) + ') adalah ...',
        benar: bil(a * k + b), salah: [[bil(a + k + b), 'fungsi-substitusi'], [bil(a * k - b), 'fungsi-substitusi'], [bil(a * -k + b), 'bulat-negatif']],
        bahas: 'Ganti x dengan ' + bil(k) + ': f(' + bil(k) + ') = ' + bil(a) + ' × ' + kur(k) + ' + ' + kur(b) + ' = ' + bil(a * k) + ' + ' + kur(b) + ' = ' + bil(a * k + b) + '.' });
    }
    if (lv === 2) {
      var A = ri(r, 2, 7), B = ri(r, -10, 10), p = ri(r, 1, 4), q = p + ri(r, 1, 4), s = ri(r, 5, 10);
      return mk(r, { mapel: M, materi: 'fungsi', level: 2, gen: 'funNilai', teks: 'Fungsi f dirumuskan f(x) = ax + b. Jika f(' + p + ') = ' + bil(A * p + B) + ' dan f(' + q + ') = ' + bil(A * q + B) + ', nilai f(' + s + ') adalah ...',
        benar: bil(A * s + B), salah: [[bil(A * s), 'fungsi-substitusi'], [bil((A + 1) * s + B - 1), 'gradien-salah'], [bil(s + B), 'fungsi-substitusi']],
        bahas: 'a = (' + bil(A * q + B) + ' − ' + kur(A * p + B) + ') : (' + q + ' − ' + p + ') = ' + A + '. Dari f(' + p + '): ' + A + ' × ' + p + ' + b = ' + bil(A * p + B) + ', jadi b = ' + bil(B) + '. f(' + s + ') = ' + A + ' × ' + s + ' + ' + kur(B) + ' = ' + bil(A * s + B) + '.' });
    }
    var a3 = ri(r, 1, 6), b3 = ri(r, -8, 8), k3 = ri(r, 2, 5);
    // f(x) = x² − a3x + b3, hitung f(−k3)
    var benar = k3 * k3 + a3 * k3 + b3;
    return mk(r, { mapel: M, materi: 'fungsi', level: 3, gen: 'funNilai', teks: 'Diketahui f(x) = x² − ' + (a3 === 1 ? '' : a3) + 'x' + (b3 ? (b3 < 0 ? ' − ' + -b3 : ' + ' + b3) : '') + '. Nilai f(−' + k3 + ') adalah ...',
      benar: bil(benar), salah: [[bil(-k3 * k3 + a3 * k3 + b3), 'fungsi-substitusi'], [bil(k3 * k3 - a3 * k3 + b3), 'bulat-negatif'], [bil(-2 * k3 + a3 * k3 + b3), 'pangkat-kali']],
      bahas: 'f(−' + k3 + ') = (−' + k3 + ')² − ' + a3 + ' × (−' + k3 + ')' + (b3 ? ' + ' + kur(b3) : '') + ' = ' + k3 * k3 + ' + ' + a3 * k3 + (b3 ? ' + ' + kur(b3) : '') + ' = ' + bil(benar) + '. Ingat (−' + k3 + ')² = ' + k3 * k3 + ', positif.' });
  }
  function himp(a) { return '{' + a.join(', ') + '}'; }
  function funDomain(r, lv) {
    var A = shuffle(r, [1, 2, 3, 4, 5, 6]).slice(0, 4).sort(function (a, b) { return a - b; });
    var B = shuffle(r, [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]).slice(0, 5).sort(function (a, b) { return a - b; });
    var pas = A.map(function () { return pick(r, B); }); if (new Set(pas).size === B.length) pas[0] = pas[1];
    var range = B.filter(function (b) { return pas.indexOf(b) >= 0; });
    var pasangan = A.map(function (a, i) { return '(' + a + ', ' + pas[i] + ')'; }).join(', ');
    var t = lv === 3 ? 'range' : pick(r, ['range', 'domain', 'kodomain']);
    var jwb = { domain: himp(A), kodomain: himp(B), range: himp(range) };
    var lain = ['domain', 'kodomain', 'range'].filter(function (x) { return x !== t; });
    var salah = lain.map(function (x) { return [jwb[x], 'domain-range']; });
    salah.push([himp(pas), 'domain-range']);
    if (range.length === B.length) salah.push([himp(A.concat(range)), 'domain-range']);
    return mk(r, { mapel: M, materi: 'fungsi', level: lv, gen: 'funDomain', teks: 'Fungsi f dari A = ' + himp(A) + ' ke B = ' + himp(B) + ' dinyatakan dengan himpunan pasangan berurutan {' + pasangan + '}. <b>' + t.charAt(0).toUpperCase() + t.slice(1) + '</b> fungsi f adalah ...',
      benar: jwb[t], salah: salah,
      bahas: 'Domain = himpunan asal A = ' + himp(A) + '. Kodomain = himpunan kawan B = ' + himp(B) + '. Range = anggota B yang mendapat pasangan = ' + himp(range) + '.' });
  }
  function funRelasi(r, lv) {
    var opsi = [];
    function acak(fungsi) {
      var xs = [1, 2, 3, 4], ys = ['a', 'b', 'c'], p = xs.map(function (x) { return [x, pick(r, ys)]; });
      if (!fungsi) {
        var i = ri(r, 0, 3);
        if (r() < 0.6) { var y2 = ys.filter(function (y) { return y !== p[i][1]; }); p.splice(ri(r, 0, 4), 0, [p[i][0], pick(r, y2)]); }
        else p.splice(i, 1);
      }
      return '{' + p.map(function (q) { return '(' + q[0] + ', ' + q[1] + ')'; }).join(', ') + '}';
    }
    opsi.push({ t: acak(true), ok: true }); opsi.push({ t: acak(true), ok: true });
    for (var i = 0; i < 3; i++) opsi.push({ t: acak(false), ok: false, lab: 'bukan-fungsi' });
    if (lv === 1) opsi = opsi.slice(0, 4);
    return mkPgk(r, { mapel: M, materi: 'fungsi', level: lv, gen: 'funRelasi', teks: 'Diketahui A = {1, 2, 3, 4} dan B = {a, b, c}. Pilih <b>semua</b> relasi dari A ke B yang merupakan <b>fungsi</b>. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Relasi disebut fungsi jika setiap anggota A (1, 2, 3, 4) muncul tepat satu kali sebagai angka pertama. Relasi yang satu anggota A-nya punya dua pasangan, atau ada anggota A yang tidak punya pasangan, bukan fungsi.' });
  }
  function funGradien(r, lv) {
    if (lv === 1) {
      var x1 = ri(r, -4, 3), y1 = ri(r, -5, 6), m = pick(r, [-3, -2, -1, 1, 2, 3, 4]) , dx = ri(r, 1, 4), x2 = x1 + dx, y2 = y1 + m * dx;
      return mk(r, { mapel: M, materi: 'fungsi', level: 1, gen: 'funGradien', teks: 'Kemiringan (gradien) garis yang melalui titik (' + bil(x1) + ', ' + bil(y1) + ') dan (' + bil(x2) + ', ' + bil(y2) + ') adalah ...',
        benar: bil(m), salah: [[Math.abs(m) === 1 ? bil(m * 2) : (m < 0 ? '−' : '') + frac(1, Math.abs(m)), 'gradien-salah'], [bil(-m), 'gradien-salah'], [bil(y2 - y1 + x2 - x1), 'gradien-salah']],
        isi: function (r2) { return [bil(m + pick(r2, [-2, 2, 5])), 'gradien-salah']; },
        bahas: 'Gradien = (y₂ − y₁) : (x₂ − x₁) = (' + bil(y2) + ' − ' + kur(y1) + ') : (' + bil(x2) + ' − ' + kur(x1) + ') = ' + bil(y2 - y1) + ' : ' + dx + ' = ' + bil(m) + '.' });
    }
    var buka = pick(r, [5000, 6000, 7000, 8000]), perKm = pick(r, [3000, 3500, 4000, 4500]), km = [2, 4, 6].map(function (x) { return x + pick(r, [0, 1]); });
    km = [km[0], km[0] + 2, km[0] + 4];
    var tb = '<table class="tb"><tr><th>Jarak (km)</th>' + km.map(function (k) { return '<td>' + k + '</td>'; }).join('') + '</tr><tr><th>Tarif (Rp)</th>' + km.map(function (k) { return '<td>' + fmt(buka + perKm * k) + '</td>'; }).join('') + '</tr></table>';
    if (lv === 2) return mk(r, { mapel: M, materi: 'fungsi', level: 2, gen: 'funGradien', teks: 'Tarif taksi bergantung pada jarak tempuh, seperti tabel berikut.' + tb + 'Kenaikan tarif untuk setiap 1 km adalah ...',
      benar: rp(perKm), salah: [[rp(perKm * 2), 'gradien-salah'], [rp(Math.round((buka + perKm * km[0]) / km[0] / 100) * 100), 'gradien-salah'], [rp(buka), 'baca-data']],
      bahas: 'Setiap jarak bertambah 2 km, tarif naik ' + rp(perKm * 2) + '. Jadi kenaikan per 1 km = ' + rp(perKm * 2) + ' : 2 = ' + rp(perKm) + '. Inilah laju perubahan (gradien) fungsi tarif.' });
    var n = ri(r, 10, 25);
    return mk(r, { mapel: M, materi: 'fungsi', level: 3, gen: 'funGradien', teks: 'Tarif taksi bergantung pada jarak tempuh, seperti tabel berikut.' + tb + 'Tarif untuk jarak ' + n + ' km adalah ...',
      benar: rp(buka + perKm * n), salah: [[rp(perKm * n), 'gradien-salah'], [rp(Math.round((buka + perKm * km[0]) / km[0] * n)), 'senilai-berbalik'], [rp(buka + perKm * 2 * n), 'gradien-salah']],
      bahas: 'Kenaikan per km = ' + rp(perKm) + '. Biaya awal (saat 0 km) = ' + rp(buka + perKm * km[0]) + ' − ' + km[0] + ' × ' + rp(perKm) + ' = ' + rp(buka) + '. Rumus: T(x) = ' + fmt(buka) + ' + ' + fmt(perKm) + 'x. T(' + n + ') = ' + rp(buka + perKm * n) + '. Tarif tidak senilai dengan jarak karena ada biaya awal.' });
  }
  function funBarisan(r, lv) {
    var a = ri(r, -5, 15), b = pick(r, [-4, -3, 2, 3, 4, 5, 6, 7]);
    if (lv === 1) {
      var su = [0, 1, 2, 3, 4].map(function (i) { return a + i * b; });
      return mk(r, { mapel: M, materi: 'fungsi', level: 1, gen: 'funBarisan', teks: 'Dua suku berikutnya dari barisan ' + su.slice(0, 4).map(bil).join(', ') + ', ... adalah ...',
        benar: bil(su[4]) + ', ' + bil(su[4] + b), salah: [[bil(su[4] + 1) + ', ' + bil(su[4] + b + 2), 'pola-barisan'], [bil(su[3] - b) + ', ' + bil(su[3] - 2 * b), 'pola-barisan'], [bil(su[4] + b) + ', ' + bil(su[4] + 2 * b), 'pola-barisan']],
        bahas: 'Beda antarsuku: ' + bil(su[1]) + ' − ' + kur(su[0]) + ' = ' + bil(b) + '. Suku berikutnya: ' + bil(su[3]) + ' + ' + kur(b) + ' = ' + bil(su[4]) + ', lalu ' + bil(su[4] + b) + '.' });
    }
    if (lv === 2) {
      var n = ri(r, 15, 40), un = a + (n - 1) * b;
      return mk(r, { mapel: M, materi: 'fungsi', level: 2, gen: 'funBarisan', teks: 'Suku ke-' + n + ' dari barisan aritmetika ' + [0, 1, 2, 3].map(function (i) { return bil(a + i * b); }).join(', ') + ', ... adalah ...',
        benar: bil(un), salah: [[bil(a + n * b), 'pola-barisan'], [bil(n * b), 'pola-barisan'], [bil(a * n), 'pola-barisan']],
        bahas: 'Suku pertama a = ' + bil(a) + ', beda b = ' + bil(b) + '. Un = a + (n − 1)b = ' + bil(a) + ' + ' + (n - 1) + ' × ' + kur(b) + ' = ' + bil(un) + '.' });
    }
    var a0 = pick(r, [2, 3, 5, 10, 20]), rr = pick(r, [2, 3]), jam = pick(r, [3, 4, 5]), per = pick(r, [20, 30]), k = jam * 60 / per, hasil = a0 * Math.pow(rr, k);
    return mk(r, { mapel: M, materi: 'fungsi', level: 3, gen: 'funBarisan', teks: 'Sebuah bakteri membelah diri menjadi ' + rr + ' setiap ' + per + ' menit. Jika mula-mula terdapat ' + a0 + ' bakteri, banyak bakteri setelah ' + jam + ' jam adalah ...',
      benar: fmt(hasil), salah: [[fmt(a0 * rr * k), 'pola-barisan'], [fmt(a0 * Math.pow(rr, k - 1)), 'pola-barisan'], [fmt(a0 + rr * k), 'pola-barisan']],
      bahas: jam + ' jam = ' + jam * 60 + ' menit, terjadi ' + jam * 60 + ' : ' + per + ' = ' + k + ' kali pembelahan. Banyak bakteri = ' + a0 + ' × ' + rr + '<sup>' + k + '</sup> = ' + fmt(hasil) + '. Ini barisan geometri (dikali), bukan aritmetika (ditambah).' });
  }
  function funDeret(r, lv) {
    var a = ri(r, 10, 25), b = ri(r, 2, 4), n = pick(r, [10, 12, 15, 20]), un = a + (n - 1) * b, Sn = n / 2 * (a + un);
    if (lv <= 2) return mk(r, { mapel: M, materi: 'fungsi', level: lv, gen: 'funDeret', teks: 'Sebuah gedung pertunjukan mempunyai ' + n + ' baris kursi. Baris paling depan berisi ' + a + ' kursi, dan setiap baris di belakangnya berisi ' + b + ' kursi lebih banyak dari baris di depannya. Banyak kursi seluruhnya adalah ...',
      benar: fmt(Sn) + ' kursi', salah: [[un + ' kursi', 'deret-salah'], [fmt(n * a) + ' kursi', 'deret-salah'], [fmt(n / 2 * (a + a + n * b)) + ' kursi', 'pola-barisan']],
      bahas: 'Baris terakhir: U' + n + ' = ' + a + ' + ' + (n - 1) + ' × ' + b + ' = ' + un + '. Jumlah = ' + n + ' : 2 × (' + a + ' + ' + un + ') = ' + fmt(Sn) + ' kursi.' });
    var a3 = pick(r, [2000, 5000, 10000]), b3 = pick(r, [1000, 2000, 2500]), n3 = pick(r, [8, 10, 12]), u3 = a3 + (n3 - 1) * b3, s3 = n3 / 2 * (a3 + u3);
    return mk(r, { mapel: M, materi: 'fungsi', level: 3, gen: 'funDeret', teks: 'Pada minggu pertama Lala menabung ' + rp(a3) + '. Setiap minggu berikutnya, tabungannya ' + rp(b3) + ' lebih banyak dari minggu sebelumnya. Jumlah uang yang ditabung Lala selama ' + n3 + ' minggu adalah ...',
      benar: rp(s3), salah: [[rp(u3), 'deret-salah'], [rp(n3 * u3), 'deret-salah'], [rp(n3 * a3 + b3 * n3), 'deret-salah']],
      bahas: 'Tabungan minggu ke-' + n3 + ' = ' + fmt(a3) + ' + ' + (n3 - 1) + ' × ' + fmt(b3) + ' = ' + fmt(u3) + '. Jumlah = ' + n3 + ' : 2 × (' + fmt(a3) + ' + ' + fmt(u3) + ') = ' + rp(s3) + '.' });
  }
  function funBs(r, lv) {
    var pool = [], a = ri(r, 2, 6), b = ri(r, 1, 9), k = ri(r, 2, 5), d = ri(r, 2, 5), u = ri(r, 1, 9);
    function add(t, ok, lab) { pool.push({ t: t, ok: ok, lab: lab }); }
    add('Jika f(x) = ' + a + 'x + ' + b + ', maka f(' + k + ') = ' + (a * k + b) + '.', true, 'fungsi-substitusi');
    add('Jika f(x) = ' + a + 'x − ' + b + ', maka f(−' + k + ') = ' + String(a * k - b).replace('-', '−') + '.', false, 'bulat-negatif');
    add('Relasi {(1, a), (1, b), (2, c)} merupakan fungsi.', false, 'bukan-fungsi');
    add('Range suatu fungsi selalu merupakan himpunan bagian dari kodomainnya.', true, 'domain-range');
    add('Suku ke-10 barisan ' + u + ', ' + (u + d) + ', ' + (u + 2 * d) + ', ... adalah ' + (u + 9 * d) + '.', true, 'pola-barisan');
    add('Suku ke-10 barisan ' + u + ', ' + (u + d) + ', ' + (u + 2 * d) + ', ... adalah ' + (u + 10 * d) + '.', false, 'pola-barisan');
    add('Garis yang turun dari kiri ke kanan mempunyai gradien negatif.', true, 'gradien-salah');
    add('Jumlah 10 suku pertama barisan 1, 2, 3, ... adalah 55.', true, 'deret-salah');
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'fungsi', level: lv, gen: 'funBs', teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: pn.filter(function (x) { return !x.ok; }).map(function (x) { return '"' + x.t + '" salah.'; }).join(' ') + ' Periksa setiap pernyataan dengan menghitung ulang atau mengingat definisinya.' });
  }

  function bilEstimasi(r, lv) {
    if (lv === 1) {
      var A = ri(r, 3, 9) * 10, B = ri(r, 2, 9) * 10, a = A + pick(r, [-2, -1, 1, 2]), b = B + pick(r, [-1, 1]), E = A * B;
      return mk(r, { mapel: M, materi: 'bilangan', level: 1, gen: 'bilEstimasi', teks: 'Hasil ' + a + ' × ' + b + ' paling dekat dengan ...',
        benar: fmt(E), salah: [[fmt(E / 10), 'salah-hitung'], [fmt(E * 10), 'salah-hitung'], [fmt(A + B), 'salah-hitung']],
        bahas: 'Bulatkan ke puluhan terdekat: ' + a + ' ≈ ' + A + ' dan ' + b + ' ≈ ' + B + '. Jadi ' + a + ' × ' + b + ' ≈ ' + A + ' × ' + B + ' = ' + fmt(E) + '. Hasil tepatnya ' + fmt(a * b) + ', memang dekat dengan ' + fmt(E) + '.' });
    }
    if (lv === 2) {
      var n = pick(r, [19, 21, 29, 31, 39, 41]), N = Math.round(n / 10) * 10, H2 = pick(r, [5, 8, 10, 12, 15, 20]) * 1000, h = H2 - pick(r, [50, 100, 150]),
        brg = pick(r, ['bungkus roti', 'buku tulis', 'botol air minum', 'pak pensil']), E2 = N * H2;
      return mk(r, { mapel: M, materi: 'bilangan', level: 2, gen: 'bilEstimasi', teks: 'Panitia kelas membeli ' + n + ' ' + brg + ' dengan harga ' + rp(h) + ' per buah. Perkiraan uang yang perlu disiapkan adalah ...',
        benar: rp(E2), salah: [[rp(E2 / 10), 'salah-hitung'], [rp(E2 * 10), 'salah-hitung'], [rp(N * H2 / 2), 'salah-hitung']],
        bahas: 'Bulatkan: ' + n + ' ≈ ' + N + ' dan ' + rp(h) + ' ≈ ' + rp(H2) + '. Perkiraan = ' + N + ' × ' + rp(H2) + ' = ' + rp(E2) + '. Hitungan tepatnya ' + rp(n * h) + '.' });
    }
    var lebih = ri(r, 0, 1) === 1, x = ri(r, 1, 4), y = ri(r, 1, 4), p = lebih ? 400 - x : 400 + x, q = lebih ? 50 + y : 50 - y, nama = pick(r, ['Dina', 'Sinta', 'Rani', 'Putri']);
    var opsiL = 'Hasil sebenarnya lebih dari 20.000', opsiK = 'Hasil sebenarnya kurang dari 20.000';
    return mk(r, { mapel: M, materi: 'bilangan', level: 3, gen: 'bilEstimasi', teks: nama + ' memperkirakan ' + p + ' × ' + q + ' dengan cara 400 × 50 = 20.000. Tanpa menghitung hasil tepatnya, pernyataan yang benar adalah ...',
      benar: lebih ? opsiL : opsiK, salah: [[lebih ? opsiK : opsiL, 'salah-hitung'], ['Hasil sebenarnya tepat 20.000', 'salah-hitung'], ['Hasil sebenarnya lebih dari 25.000', 'salah-hitung']],
      bahas: (lebih ? p + ' hanya kurang ' + x + ' dari 400, tetapi ' + q + ' lebih ' + y + ' dari 50. Tambahan ' + y + ' × 400 = ' + fmt(400 * y) + ' jauh lebih besar daripada kekurangan ' + x + ' × 50 = ' + fmt(50 * x) + ', jadi hasilnya lebih dari 20.000.'
        : p + ' lebih ' + x + ' dari 400, tetapi ' + q + ' kurang ' + y + ' dari 50. Kekurangan ' + y + ' × 400 = ' + fmt(400 * y) + ' jauh lebih besar daripada tambahan ' + x + ' × 50 = ' + fmt(50 * x) + ', jadi hasilnya kurang dari 20.000.') + ' Hasil tepatnya ' + fmt(p * q) + '.' });
  }

  TKA.GEN_MAT = {
    bilangan: [[bilNegatif, [1, 2, 3]], [bilPangkat, [1, 2, 3]], [bilAkar, [1, 2, 3]], [bilIlmiah, [1, 2, 3]], [bilBanding, [1, 2]], [bilFaktor, [1, 2, 3]], [bilEstimasi, [1, 2, 3]], [bilBs, [2, 3]], [bilPgk, [2, 3]]],
    rasio: [[rasSenilai, [1, 2, 3]], [rasSkala, [1, 2, 3]], [rasDiskon, [1, 2, 3]], [rasUntung, [1, 2, 3]], [rasBunga, [1, 2, 3]], [rasLaju, [1, 2, 3]], [rasBs, [2, 3]]],
    aljabar: [[aljSederhana, [1, 2, 3]], [aljPersamaan, [1, 2, 3]], [aljPertidaksamaan, [1, 2, 3]], [aljCerita, [1, 2, 3]], [aljSpldv, [1, 2, 3]], [aljBs, [2, 3]], [aljPgk, [2, 3]]],
    fungsi: [[funNilai, [1, 2, 3]], [funDomain, [1, 2, 3]], [funRelasi, [2, 3]], [funGradien, [1, 2, 3]], [funBarisan, [1, 2, 3]], [funDeret, [1, 2, 3]], [funBs, [2, 3]]]
  };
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
