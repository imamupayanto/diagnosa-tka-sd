/* Dokter TKA SMP - pembuat soal Matematika (bagian 2): Geometri, Pengukuran, Data & Peluang.
   Dimuat setelah soal-mat.js dan menambah TKA.GEN_MAT. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var U = TKA.util, ri = U.ri, pick = U.pick, shuffle = U.shuffle, gcd = U.gcd, fmt = U.fmt, fr = U.fr, frac = U.frac,
    mk = U.mk, mkPgk = U.mkPgk, mkBs = U.mkBs, H = TKA.hm, fill = H.fill, bil = H.bil, kur = H.kur, bulat1 = H.bulat1, NAMA = H.NAMA;
  var M = 'mat';
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function t(x, y, s, anc) { return '<text x="' + Math.round(x) + '" y="' + Math.round(y) + '" class="gt"' + (anc ? ' text-anchor="' + anc + '"' : '') + '>' + s + '</text>'; }
  function ln(x1, y1, x2, y2, w) { return '<line x1="' + Math.round(x1) + '" y1="' + Math.round(y1) + '" x2="' + Math.round(x2) + '" y2="' + Math.round(y2) + '" stroke="#0f766e" stroke-width="' + (w || 2) + '"/>'; }
  function svgBuka(w, h, ket) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="grafik" role="img" aria-label="' + ket + '">'; }
  function ekspr(a, b) { return '(' + (a === 1 ? '' : a) + 'x' + (b ? (b < 0 ? ' − ' + -b : ' + ' + b) : '') + ')°'; }

  // =================== GEOMETRI ===================
  // dua garis sejajar dipotong garis lain; posisi sudut: TR, TL, BR, BL di titik atas (A) atau bawah (B)
  function svgSejajar(lab) {
    var s = svgBuka(320, 180, 'Dua garis sejajar dipotong garis lain'), y1 = 55, y2 = 125, xa = 175, xb = 125;
    s += ln(20, y1, 300, y1) + ln(20, y2, 300, y2) + ln(xb - 55, y2 + 55 * 1.4, xa + 55, y1 - 55 * 1.4);
    s += t(305, y1 + 4, 'k') + t(305, y2 + 4, 'l');
    var off = { TR: [16, -8, 'start'], TL: [-12, -8, 'end'], BR: [18, 18, 'start'], BL: [-14, 18, 'end'] };
    lab.forEach(function (L) { var x = L[0] === 'A' ? xa : xb, y = L[0] === 'A' ? y1 : y2, o = off[L[1]]; s += t(x + o[0], y + o[1], L[2], o[2]); });
    return s + '</svg><p class="kecil">Garis k sejajar garis l.</p>';
  }
  function geoSudut(r, lv) {
    if (lv === 1) {
      var a = ri(r, 2, 5), b = ri(r, 1, 4), x = ri(r, 10, 25); var s1 = a * x, s2 = 180 - s1; if (s2 % b) s2 -= s2 % b;
      var c = b, d = 180 - s1 - c * Math.round((180 - s1) / c); var xb = (180 - s1 - d) / c;
      // a·x + c·x + d = 180 dengan x sama
      var cc = ri(r, 1, 4), dd = 180 - (a + cc) * x;
      if (dd <= -40 || dd >= 120) { cc = 2; dd = 180 - (a + cc) * x; }
      var bes = cc * x + dd;
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoSudut', teks: 'Dua sudut saling berpelurus (jumlahnya 180°). Besar sudut pertama ' + ekspr(a, 0) + ' dan sudut kedua ' + ekspr(cc, dd) + '. Besar sudut kedua adalah ...',
        benar: bes + '°', salah: [[a * x + '°', 'baca-data'], [(90 - a * x > 0 ? 90 - a * x : 180 - bes + 10) + '°', 'sudut-garis'], [x + '°', 'baca-data']],
        isi: fill(bes, 5, '°', 'salah-hitung'),
        bahas: a + 'x + ' + (cc === 1 ? '' : cc) + 'x' + (dd ? (dd < 0 ? ' − ' + -dd : ' + ' + dd) : '') + ' = 180, jadi ' + (a + cc) + 'x = ' + (180 - dd) + ' dan x = ' + x + '. Sudut kedua = ' + cc + ' × ' + x + (dd ? (dd < 0 ? ' − ' + -dd : ' + ' + dd) : '') + ' = ' + bes + '°.' });
    }
    if (lv === 2) {
      var th = ri(r, 9, 16) * 5, jenis = pick(r, ['sehadap', 'berseberangan', 'sepihak']);
      var x2 = ri(r, 5, 20), a2 = ri(r, 2, 6), c2 = ri(r, 1, 5); if (c2 === a2) c2++;
      var pos, v1, v2;
      if (jenis === 'sehadap') { var q = pick(r, ['TR', 'BL']); pos = [['A', q], ['B', q]]; v1 = th; v2 = th; }
      else if (jenis === 'berseberangan') { pos = [['A', 'BL'], ['B', 'TR']]; v1 = th; v2 = th; }
      else { pos = [['A', 'BR'], ['B', 'TR']]; v1 = 180 - th; v2 = th; }
      var b2 = v1 - a2 * x2, d2 = v2 - c2 * x2;
      var gbr = svgSejajar([[pos[0][0], pos[0][1], ekspr(a2, b2)], [pos[1][0], pos[1][1], ekspr(c2, d2)]]);
      var alt = jenis === 'sepihak' ? (b2 - d2) / (c2 - a2) : (180 - b2 - d2) / (a2 + c2);
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoSudut', teks: 'Perhatikan gambar berikut.' + gbr + 'Nilai x adalah ...',
        benar: String(x2), salah: [[bil(bulat1(alt)), 'sudut-garis'], [String(x2 + 5), 'salah-hitung'], [String(v2), 'baca-data']],
        bahas: jenis === 'sepihak' ? 'Kedua sudut adalah sudut dalam sepihak, jumlahnya 180°: ' + ekspr(a2, b2) + ' + ' + ekspr(c2, d2) + ' = 180°, sehingga x = ' + x2 + '.'
          : 'Kedua sudut adalah sudut ' + (jenis === 'sehadap' ? 'sehadap' : 'dalam berseberangan') + ', besarnya sama: ' + ekspr(a2, b2) + ' = ' + ekspr(c2, d2) + ', sehingga x = ' + x2 + '.' });
    }
    var x3, p, q2, k, A, B, C;
    do { x3 = ri(r, 8, 20); p = ri(r, 2, 4); q2 = ri(r, 1, 3); k = ri(r, -10, 20); A = p * x3; B = q2 * x3 + k; C = 180 - A - B; } while (C < 20 || B < 20 || A === B || B === C || A === C);
    var terbesar = Math.max(A, B, C);
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoSudut', teks: 'Sudut-sudut sebuah segitiga berukuran ' + p + 'x°, ' + ekspr(q2, k) + ', dan ' + C + '°. Besar sudut terbesar segitiga itu adalah ...',
      benar: terbesar + '°', salah: [[x3 + '°', 'baca-data'], [Math.min(A, B, C) + '°', 'baca-data'], [(360 - A - B - C + terbesar > 0 && 360 - A - B - C + terbesar < 180 ? 360 - A - B - C + terbesar : terbesar + 10) + '°', 'sudut-garis']],
      bahas: 'Jumlah sudut segitiga 180°: ' + p + 'x + ' + (q2 === 1 ? '' : q2) + 'x' + (k ? (k < 0 ? ' − ' + -k : ' + ' + k) : '') + ' + ' + C + ' = 180, sehingga x = ' + x3 + '. Sudut-sudutnya ' + A + '°, ' + B + '°, dan ' + C + '°. Terbesar ' + terbesar + '°.' });
  }
  var TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [20, 21, 29]];
  function svgSiku(a, b, la, lb, lc) {
    var k = 140 / Math.max(a, b), w = Math.max(40, b * k), h = Math.max(40, a * k), x0 = 40, y0 = 20 + h;
    return svgBuka(w + 110, h + 50, 'Segitiga siku-siku') + '<polygon points="' + x0 + ',' + y0 + ' ' + (x0 + w) + ',' + y0 + ' ' + x0 + ',' + (y0 - h) + '" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
      '<rect x="' + x0 + '" y="' + (y0 - 12) + '" width="12" height="12" fill="none" stroke="#0f766e"/>' +
      t(x0 - 6, y0 - h / 2, la, 'end') + t(x0 + w / 2, y0 + 18, lb, 'middle') + t(x0 + w / 2 + 12, y0 - h / 2 - 6, lc, 'start') + '</svg>';
  }
  function geoPythagoras(r, lv) {
    var tr = pick(r, TRIPEL), a = tr[0], b = tr[1], c = tr[2];
    if (lv === 1) return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoPythagoras', teks: 'Perhatikan segitiga siku-siku berikut.' + svgSiku(a, b, a + ' cm', b + ' cm', '?') + 'Panjang sisi miring segitiga itu adalah ...',
      benar: c + ' cm', salah: [[(a + b) + ' cm', 'pythagoras'], [fmt(bulat1(Math.sqrt(b * b - a * a))) + ' cm', 'pythagoras'], [(a * a + b * b) + ' cm', 'pythagoras']],
      bahas: 'Sisi miring² = ' + a + '² + ' + b + '² = ' + a * a + ' + ' + b * b + ' = ' + c * c + '. Sisi miring = √' + c * c + ' = ' + c + ' cm.' });
    if (lv === 2) return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoPythagoras', teks: 'Perhatikan segitiga siku-siku berikut.' + svgSiku(a, b, '?', b + ' cm', c + ' cm') + 'Panjang sisi yang ditanyakan adalah ...',
      benar: a + ' cm', salah: [[fmt(bulat1(Math.sqrt(b * b + c * c))) + ' cm', 'pythagoras'], [(c - b) + ' cm', 'pythagoras'], [(c * c - b * b) + ' cm', 'pythagoras']],
      bahas: 'Yang dicari sisi siku-siku, jadi kurangkan: ? ² = ' + c + '² − ' + b + '² = ' + c * c + ' − ' + b * b + ' = ' + a * a + '. Panjangnya √' + a * a + ' = ' + a + ' cm.' });
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoPythagoras', teks: 'Sebuah tangga sepanjang ' + c + ' m disandarkan pada dinding tegak. Jarak kaki tangga ke dinding ' + a + ' m. Tinggi ujung atas tangga dari lantai adalah ...',
      benar: b + ' m', salah: [[fmt(bulat1(Math.sqrt(a * a + c * c))) + ' m', 'pythagoras'], [(c - a) + ' m', 'pythagoras'], [(c + a) + ' m', 'pythagoras']],
      bahas: 'Tangga adalah sisi miring. Tinggi² = ' + c + '² − ' + a + '² = ' + c * c + ' − ' + a * a + ' = ' + b * b + '. Tinggi = √' + b * b + ' = ' + b + ' m.' });
  }
  function geoSebangun(r, lv) {
    if (lv === 1) {
      if (ri(r, 0, 2) === 0) {
        var ka = ri(r, 5, 9), kb, kc; do { kb = ri(r, 6, 12); kc = ri(r, 7, 14); } while (kb === ka || kc === ka || kc === kb || ka + kb <= kc || ka + kc <= kb || kb + kc <= ka || ka + kc === kb);
        return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoSebangun', teks: 'Segitiga ABC kongruen dengan segitiga PQR, dengan ∠A = ∠P, ∠B = ∠Q, dan ∠C = ∠R. Jika AB = ' + ka + ' cm, BC = ' + kb + ' cm, dan AC = ' + kc + ' cm, panjang QR adalah ...',
          benar: kb + ' cm', salah: [[ka + ' cm', 'sebangun'], [kc + ' cm', 'sebangun'], [(ka + kc) + ' cm', 'sebangun']],
          bahas: 'Bangun yang kongruen sama bentuk dan ukurannya, jadi sisi yang bersesuaian sama panjang. QR terletak di antara sudut Q dan R, sama seperti BC di antara sudut B dan C. Jadi QR = BC = ' + kb + ' cm.' });
      }
      var p = ri(r, 4, 12), l = ri(r, 2, p - 1), k = pick(r, [2, 3, 1.5, 2.5]), P2 = p * k, L2 = l * k;
      if (!Number.isInteger(P2) || !Number.isInteger(L2)) { k = 2; P2 = 2 * p; L2 = 2 * l; }
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoSebangun', teks: 'Persegi panjang ABCD berukuran ' + p + ' cm × ' + l + ' cm sebangun dengan persegi panjang PQRS. Panjang PQRS ' + P2 + ' cm. Lebar PQRS adalah ...',
        benar: fmt(L2) + ' cm', salah: [[fmt(l + P2 - p) + ' cm', 'sebangun'], [fmt(bulat1(l * p / P2)) + ' cm', 'sebangun'], [fmt(P2 * l) + ' cm', 'sebangun']],
        bahas: 'Bangun sebangun: perbandingan sisi yang bersesuaian sama. ' + P2 + ' : ' + p + ' = ' + fmt(k) + ', jadi lebar PQRS = ' + l + ' × ' + fmt(k) + ' = ' + fmt(L2) + ' cm. Bukan ditambah selisihnya.' });
    }
    if (lv === 2) {
      var tg = ri(r, 12, 30) / 10, bt = ri(r, 15, 40) / 10, Tg = pick(r, [6, 8, 9, 10, 12, 15]), Bg = Tg * bt / tg; Bg = bulat1(Bg);
      Tg = bulat1(Bg * tg / bt);
      var tiang = 1.5, bay = pick(r, [1, 1.2, 2, 2.5, 3]), gedung = pick(r, [8, 10, 12, 15, 18]), bg = gedung * bay / tiang;
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoSebangun', teks: 'Pada saat yang sama, sebuah tongkat setinggi ' + fmt(tiang) + ' m mempunyai bayangan ' + fmt(bay) + ' m, sedangkan sebuah pohon mempunyai bayangan ' + fmt(bg) + ' m. Tinggi pohon itu adalah ...',
        benar: fmt(gedung) + ' m', salah: [[fmt(bulat1(bg * bay / tiang)) + ' m', 'sebangun'], [fmt(bulat1(bg + tiang - bay)) + ' m', 'sebangun'], [fmt(bulat1(bg * tiang)) + ' m', 'sebangun']],
        bahas: 'Tinggi benda : bayangan sama untuk keduanya. Tinggi pohon = ' + fmt(bg) + ' × ' + fmt(tiang) + ' : ' + fmt(bay) + ' = ' + fmt(gedung) + ' m.' });
    }
    var AD = ri(r, 2, 8), DB = ri(r, 2, 8), DE = ri(r, 3, 9) * (AD + DB) / gcd(AD + DB, 1);
    var kk = ri(r, 1, 3), de = AD * kk, bc = (AD + DB) * kk;
    var gbr = svgBuka(300, 170, 'Segitiga ABC dengan DE sejajar BC') + '<polygon points="150,15 40,150 260,150" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' + ln(150 - 110 * AD / (AD + DB), 15 + 135 * AD / (AD + DB), 150 + 110 * AD / (AD + DB), 15 + 135 * AD / (AD + DB)) +
      t(150, 11, 'A', 'middle') + t(32, 162, 'B', 'end') + t(268, 162, 'C', 'start') + t(150 - 110 * AD / (AD + DB) - 6, 15 + 135 * AD / (AD + DB), 'D', 'end') + t(150 + 110 * AD / (AD + DB) + 6, 15 + 135 * AD / (AD + DB), 'E', 'start') + '</svg>';
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoSebangun', teks: 'Pada segitiga ABC berikut, DE sejajar BC.' + gbr + 'Jika AD = ' + AD + ' cm, DB = ' + DB + ' cm, dan DE = ' + de + ' cm, panjang BC adalah ...',
      benar: bc + ' cm', salah: [[fmt(bulat1(de * DB / AD)) + ' cm', 'sebangun'], [(de + DB) + ' cm', 'sebangun'], [fmt(bulat1(de * (AD + DB) / DB)) + ' cm', 'sebangun']],
      bahas: 'Segitiga ADE sebangun dengan segitiga ABC. Sisi yang bersesuaian: AD dengan AB (bukan DB). AB = ' + AD + ' + ' + DB + ' = ' + (AD + DB) + ' cm. BC = DE × AB : AD = ' + de + ' × ' + (AD + DB) + ' : ' + AD + ' = ' + bc + ' cm.' });
  }
  function tit(x, y) { return '(' + bil(x) + ', ' + bil(y) + ')'; }
  function geoTransformasi(r, lv) {
    var x = ri(r, -7, 7) || 3, y = ri(r, -7, 7) || -4; if (Math.abs(x) === Math.abs(y)) y = y > 0 ? y + 1 : y - 1;
    if (lv === 1) {
      var a = ri(r, -6, 6) || 2, b = ri(r, -6, 6) || -3;
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoTransformasi', teks: 'Titik A' + tit(x, y) + ' ditranslasikan (digeser) oleh T = (' + bil(a) + ', ' + bil(b) + '). Bayangan titik A adalah ...',
        benar: 'A′' + tit(x + a, y + b), salah: [['A′' + tit(x - a, y - b), 'transformasi'], ['A′' + tit(x + b, y + a), 'transformasi'], ['A′' + tit(x * a, y * b), 'transformasi']],
        bahas: 'Translasi: tambahkan pergeserannya. x′ = ' + bil(x) + ' + ' + kur(a) + ' = ' + bil(x + a) + ', y′ = ' + bil(y) + ' + ' + kur(b) + ' = ' + bil(y + b) + '.' });
    }
    if (lv === 2) {
      var j = pick(r, ['sumbu-x', 'sumbu-y', 'garis y = x', 'rotasi']);
      var hsl = { 'sumbu-x': [x, -y], 'sumbu-y': [-x, y], 'garis y = x': [y, x], rotasi: [-y, x] };
      var nama = j === 'rotasi' ? 'diputar 90° berlawanan arah jarum jam dengan pusat O(0, 0)' : 'dicerminkan terhadap ' + j;
      var benar = hsl[j], lain = Object.keys(hsl).filter(function (k) { return k !== j; });
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoTransformasi', teks: 'Titik P' + tit(x, y) + ' ' + nama + '. Bayangan titik P adalah ...',
        benar: 'P′' + tit(benar[0], benar[1]), salah: lain.map(function (k) { return ['P′' + tit(hsl[k][0], hsl[k][1]), 'transformasi']; }).concat([['P′' + tit(y, -x), 'transformasi']]),
        bahas: { 'sumbu-x': 'Pencerminan terhadap sumbu-x: x tetap, y berganti tanda.', 'sumbu-y': 'Pencerminan terhadap sumbu-y: x berganti tanda, y tetap.', 'garis y = x': 'Pencerminan terhadap garis y = x: x dan y bertukar tempat.', rotasi: 'Rotasi 90° berlawanan arah jarum jam: (x, y) menjadi (−y, x).' }[j] + ' Hasilnya P′' + tit(benar[0], benar[1]) + '.' });
    }
    var k = pick(r, [2, 3, -2]), a3 = ri(r, -5, 5) || 1, b3 = ri(r, -5, 5) || 2;
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoTransformasi', teks: 'Titik Q' + tit(x, y) + ' didilatasi dengan pusat O(0, 0) dan faktor skala ' + bil(k) + ', lalu ditranslasikan oleh T = (' + bil(a3) + ', ' + bil(b3) + '). Bayangan akhir titik Q adalah ...',
      benar: 'Q″' + tit(k * x + a3, k * y + b3), salah: [['Q″' + tit(k * (x + a3), k * (y + b3)), 'transformasi'], ['Q″' + tit(x + k + a3, y + k + b3), 'transformasi'], ['Q″' + tit(k * x - a3, k * y - b3), 'transformasi']],
      bahas: 'Dilatasi dulu: (' + k + ' × ' + kur(x) + ', ' + k + ' × ' + kur(y) + ') = ' + tit(k * x, k * y) + '. Lalu geser: ' + tit(k * x + a3, k * y + b3) + '. Urutan transformasi berpengaruh pada hasil.' });
  }
  var SEGI = { 3: 'segitiga', 4: 'segi empat', 5: 'segi lima', 6: 'segi enam', 8: 'segi delapan' };
  function geoJaring(r, lv) {
    var n = pick(r, [3, 4, 5, 6, 8]);
    if (lv === 1) {
      var prisma = r() < 0.5, tanya = pick(r, ['sisi', 'rusuk', 'titik sudut']);
      var v = prisma ? { sisi: n + 2, rusuk: 3 * n, 'titik sudut': 2 * n } : { sisi: n + 1, rusuk: 2 * n, 'titik sudut': n + 1 };
      var w = !prisma ? { sisi: n + 2, rusuk: 3 * n, 'titik sudut': 2 * n } : { sisi: n + 1, rusuk: 2 * n, 'titik sudut': n + 1 };
      var lain = Object.keys(v).filter(function (k) { return k !== tanya; });
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoJaring', teks: 'Banyak ' + tanya + ' pada ' + (prisma ? 'prisma' : 'limas') + ' ' + SEGI[n] + ' adalah ...',
        benar: String(v[tanya]), salah: [[String(w[tanya]), 'jaring-jaring'], [String(v[lain[0]]), 'jaring-jaring'], [String(v[lain[1]]), 'jaring-jaring']],
        bahas: prisma ? 'Prisma segi-n: sisi n + 2, rusuk 3n, titik sudut 2n. Untuk n = ' + n + ': sisi ' + (n + 2) + ', rusuk ' + 3 * n + ', titik sudut ' + 2 * n + '.' : 'Limas segi-n: sisi n + 1, rusuk 2n, titik sudut n + 1. Untuk n = ' + n + ': sisi ' + (n + 1) + ', rusuk ' + 2 * n + ', titik sudut ' + (n + 1) + '.' });
    }
    if (lv === 2) {
      var prs = r() < 0.5;
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoJaring', teks: 'Jaring-jaring ' + (prs ? 'prisma' : 'limas') + ' ' + SEGI[n] + ' terdiri atas ...',
        benar: prs ? '2 ' + SEGI[n] + ' dan ' + n + ' persegi panjang' : '1 ' + SEGI[n] + ' dan ' + n + ' segitiga',
        salah: [[prs ? '1 ' + SEGI[n] + ' dan ' + n + ' persegi panjang' : '2 ' + SEGI[n] + ' dan ' + n + ' segitiga', 'jaring-jaring'], [prs ? '2 ' + SEGI[n] + ' dan ' + (n + 2) + ' persegi panjang' : '1 ' + SEGI[n] + ' dan ' + (n + 1) + ' segitiga', 'jaring-jaring'], [prs ? '2 ' + SEGI[n] + ' dan ' + n + ' segitiga' : '1 ' + SEGI[n] + ' dan ' + n + ' persegi panjang', 'jaring-jaring']],
        bahas: prs ? 'Prisma mempunyai alas dan tutup yang sama (2 ' + SEGI[n] + ') dan sisi tegak berupa persegi panjang sebanyak sisi alas (' + n + ').' : 'Limas mempunyai 1 alas dan sisi tegak berupa segitiga sebanyak sisi alas (' + n + ').' });
    }
    var rr = pick(r, [7, 14, 21]), tt = ri(r, 10, 30);
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoJaring', teks: 'Selembar kertas berbentuk persegi panjang digulung menjadi selimut tabung tanpa tutup dan alas. Tabung itu berjari-jari ' + rr + ' cm dan tinggi ' + tt + ' cm (π = ' + fr(22, 7) + '). Ukuran kertas itu adalah ...',
      benar: (44 * rr / 7) + ' cm × ' + tt + ' cm', salah: [[(22 * rr / 7) + ' cm × ' + tt + ' cm', 'jari-diameter'], [(22 * rr * rr / 7) + ' cm × ' + tt + ' cm', 'lingkaran-rumus'], [(2 * rr) + ' cm × ' + tt + ' cm', 'jaring-jaring']],
      bahas: 'Panjang persegi panjang sama dengan keliling alas: 2 × ' + fr(22, 7) + ' × ' + rr + ' = ' + 44 * rr / 7 + ' cm. Lebarnya sama dengan tinggi tabung, ' + tt + ' cm.' });
  }
  function geoBs(r, lv) {
    var pool = [], tr = pick(r, TRIPEL), x = ri(r, -6, 6) || 2, y = ri(r, -6, 6) || 5, s = ri(r, 30, 80);
    function add(tx, ok, lab) { pool.push({ t: tx, ok: ok, lab: lab }); }
    add('Segitiga dengan sisi ' + tr.join(' cm, ') + ' cm adalah segitiga siku-siku.', true, 'pythagoras');
    add('Segitiga dengan sisi ' + tr[0] + ' cm, ' + tr[1] + ' cm, ' + (tr[2] + 1) + ' cm adalah segitiga siku-siku.', false, 'pythagoras');
    add('Sudut sehadap pada dua garis sejajar besarnya sama.', true, 'sudut-garis');
    add('Sudut dalam sepihak pada dua garis sejajar besarnya sama.', false, 'sudut-garis');
    add('Pelurus sudut ' + s + '° adalah ' + (180 - s) + '°.', true, 'sudut-garis');
    add('Bayangan titik ' + tit(x, y) + ' oleh pencerminan terhadap sumbu-x adalah ' + tit(-x, y) + '.', false, 'transformasi');
    add('Dua persegi selalu sebangun.', true, 'sebangun');
    add('Dua persegi panjang selalu sebangun.', false, 'sebangun');
    add('Kubus mempunyai 12 rusuk.', true, 'jaring-jaring');
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'geometri', level: lv, gen: 'geoBs', teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: pn.filter(function (q) { return !q.ok; }).map(function (q) { return '"' + q.t + '" salah.'; }).join(' ') + ' Ingat: sudut dalam sepihak jumlahnya 180°, dan segitiga siku-siku memenuhi a² + b² = c².' });
  }
  function geoPgk(r, lv) {
    var benar = shuffle(r, TRIPEL).slice(0, 2).map(function (x) { return x.join(', '); });
    var salah = [];
    while (salah.length < 3) { var a = ri(r, 3, 12), b = ri(r, a + 1, 16), c = b + ri(r, 1, 4); if (a * a + b * b !== c * c) { var s = [a, b, c].join(', '); if (salah.indexOf(s) < 0) salah.push(s); } }
    var opsi = benar.map(function (x) { return { t: x, ok: true }; }).concat(salah.map(function (x) { return { t: x, ok: false, lab: 'pythagoras' }; }));
    return mkPgk(r, { mapel: M, materi: 'geometri', level: lv, gen: 'geoPgk', teks: 'Pilih <b>semua</b> ukuran sisi (dalam cm) yang membentuk segitiga siku-siku. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Periksa apakah kuadrat sisi terpanjang sama dengan jumlah kuadrat dua sisi lainnya. Yang memenuhi: ' + benar.join(' dan ') + '.' });
  }

  // =================== PENGUKURAN ===================
  function piPilih(r) { return r() < 0.6 ? { pi: 22 / 7, tulis: fr(22, 7), r: pick(r, [7, 14, 21, 28, 35]) } : { pi: 3.14, tulis: '3,14', r: pick(r, [10, 20, 5, 30]) }; }
  function ukLingkaran(r, lv) {
    var p = piPilih(r), R = p.r, L = bulat1(p.pi * R * R), K = bulat1(2 * p.pi * R);
    if (lv === 1) return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukLingkaran', teks: 'Luas lingkaran dengan jari-jari ' + R + ' cm (π = ' + p.tulis + ') adalah ...',
      benar: fmt(L) + ' cm²', salah: [[fmt(K) + ' cm²', 'lingkaran-rumus'], [fmt(bulat1(p.pi * 4 * R * R)) + ' cm²', 'jari-diameter'], [fmt(bulat1(p.pi * R)) + ' cm²', 'lingkaran-rumus']],
      bahas: 'Luas = π × r × r = ' + p.tulis + ' × ' + R + ' × ' + R + ' = ' + fmt(L) + ' cm².' });
    if (lv === 2) return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukLingkaran', teks: 'Sebuah taman berbentuk lingkaran dengan diameter ' + 2 * R + ' m (π = ' + p.tulis + '). Di sekeliling taman akan dipasang pagar. Panjang pagar yang diperlukan adalah ...',
      benar: fmt(K) + ' m', salah: [[fmt(bulat1(2 * K)) + ' m', 'jari-diameter'], [fmt(L) + ' m', 'keliling-luas'], [fmt(bulat1(K / 2)) + ' m', 'jari-diameter']],
      bahas: 'Panjang pagar = keliling = π × d = ' + p.tulis + ' × ' + 2 * R + ' = ' + fmt(K) + ' m.' });
    var n = pick(r, [100, 200, 250, 500, 1000]), jarak = bulat1(K * n / 100);
    return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukLingkaran', teks: 'Roda sebuah sepeda berjari-jari ' + R + ' cm (π = ' + p.tulis + '). Jarak yang ditempuh sepeda itu ketika rodanya berputar ' + n + ' kali adalah ...',
      benar: fmt(jarak) + ' m', salah: [[fmt(bulat1(L * n / 100)) + ' m', 'keliling-luas'], [fmt(bulat1(jarak / 2)) + ' m', 'jari-diameter'], [fmt(bulat1(K * n)) + ' m', 'skala-salah']],
      bahas: 'Satu putaran = keliling roda = 2 × ' + p.tulis + ' × ' + R + ' = ' + fmt(K) + ' cm. ' + n + ' putaran = ' + fmt(bulat1(K * n)) + ' cm = ' + fmt(jarak) + ' m.' });
  }
  function ukGabungan(r, lv) {
    if (lv === 1) {
      var P = ri(r, 10, 20), L = ri(r, 6, 12), s = ri(r, 2, L - 2), luas = P * L - s * s;
      return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukGabungan', teks: 'Selembar karton berbentuk persegi panjang berukuran ' + P + ' cm × ' + L + ' cm. Pada salah satu sudutnya dipotong persegi bersisi ' + s + ' cm. Luas karton yang tersisa adalah ...',
        benar: luas + ' cm²', salah: [[P * L + ' cm²', 'bangun-gabungan'], [(P * L - 4 * s) + ' cm²', 'keliling-luas'], [(P * L + s * s) + ' cm²', 'bangun-gabungan']],
        bahas: 'Luas sisa = luas persegi panjang − luas persegi = ' + P * L + ' − ' + s * s + ' = ' + luas + ' cm².' });
    }
    var R = pick(r, [7, 14]), T = ri(r, 10, 25), w = 2 * R, Lpp = w * T, Lsl = 22 * R * R / 7 / 2;
    if (lv === 2) {
      var gbr = svgBuka(220, 40 + T * 4 + R * 4, 'Persegi panjang dengan setengah lingkaran di atas') + '<path d="M40,' + (20 + R * 4) + ' A' + R * 4 + ',' + R * 4 + ' 0 0 1 ' + (40 + 8 * R) + ',' + (20 + R * 4) + ' L' + (40 + 8 * R) + ',' + (20 + R * 4 + T * 4) + ' L40,' + (20 + R * 4 + T * 4) + ' Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
        t(40 + 4 * R, 34 + R * 4 + T * 4, w + ' cm', 'middle') + t(36 + 8 * R + 12, 20 + R * 4 + T * 2, T + ' cm', 'start') + '</svg>';
      return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukGabungan', teks: 'Sebuah jendela berbentuk gabungan persegi panjang dan setengah lingkaran seperti gambar berikut (π = ' + fr(22, 7) + ').' + gbr + 'Luas jendela itu adalah ...',
        benar: fmt(Lpp + Lsl) + ' cm²', salah: [[fmt(Lpp + 2 * Lsl) + ' cm²', 'bangun-gabungan'], [fmt(Lpp + 4 * Lsl) + ' cm²', 'jari-diameter'], [fmt(Lpp) + ' cm²', 'bangun-gabungan']],
        bahas: 'Luas persegi panjang = ' + w + ' × ' + T + ' = ' + Lpp + ' cm². Setengah lingkaran berjari-jari ' + R + ' cm (setengah dari ' + w + '): ½ × ' + fr(22, 7) + ' × ' + R + ' × ' + R + ' = ' + fmt(Lsl) + ' cm². Total ' + fmt(Lpp + Lsl) + ' cm².' });
    }
    var Ksl = 22 * R / 7, K = 2 * T + w + Ksl;
    return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukGabungan', teks: 'Sebuah kolam berbentuk persegi panjang ' + T + ' m × ' + w + ' m. Pada salah satu sisi pendeknya ditambahkan setengah lingkaran dengan diameter ' + w + ' m (π = ' + fr(22, 7) + '). Keliling kolam itu (tanpa garis sambungan) adalah ...',
      benar: fmt(K) + ' m', salah: [[fmt(2 * T + 2 * w + Ksl) + ' m', 'bangun-gabungan'], [fmt(2 * T + w + 2 * Ksl) + ' m', 'lingkaran-rumus'], [fmt(2 * T + 2 * w) + ' m', 'bangun-gabungan']],
      bahas: 'Keliling = 2 sisi panjang + 1 sisi pendek + setengah keliling lingkaran = 2 × ' + T + ' + ' + w + ' + ½ × ' + fr(22, 7) + ' × ' + w + ' = ' + fmt(K) + ' m. Sisi pendek yang tertutup setengah lingkaran tidak dihitung.' });
  }
  function ukVolume(r, lv) {
    var R = pick(r, [7, 14]), T = pick(r, [10, 12, 15, 20, 21, 24, 30]);
    var Vt = 22 / 7 * R * R * T;
    if (lv === 1) return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukVolume', teks: 'Sebuah kaleng berbentuk tabung berjari-jari ' + R + ' cm dan tinggi ' + T + ' cm (π = ' + fr(22, 7) + '). Volume kaleng itu adalah ...',
      benar: fmt(Vt) + ' cm³', salah: [[fmt(bulat1(Vt / 3)) + ' cm³', 'lupa-sepertiga'], [fmt(2 * 22 / 7 * R * T) + ' cm³', 'volume-salah'], [fmt(Vt * 4) + ' cm³', 'jari-diameter']],
      bahas: 'Volume tabung = π × r² × t = ' + fr(22, 7) + ' × ' + R + ' × ' + R + ' × ' + T + ' = ' + fmt(Vt) + ' cm³.' });
    if (lv === 2) {
      var jenis = pick(r, ['kerucut', 'limas']);
      if (jenis === 'kerucut') return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukVolume', teks: 'Sebuah topi ulang tahun berbentuk kerucut berjari-jari alas ' + R + ' cm dan tinggi ' + T + ' cm (π = ' + fr(22, 7) + '). Volume kerucut itu adalah ...',
        benar: fmt(Vt / 3) + ' cm³', salah: [[fmt(Vt) + ' cm³', 'lupa-sepertiga'], [fmt(Vt / 2) + ' cm³', 'volume-salah'], [fmt(Vt * 4 / 3) + ' cm³', 'jari-diameter']],
        bahas: 'Volume kerucut = ⅓ × π × r² × t = ⅓ × ' + fr(22, 7) + ' × ' + R + ' × ' + R + ' × ' + T + ' = ' + fmt(Vt / 3) + ' cm³. Jangan lupa dikali sepertiga.' });
      var s = pick(r, [6, 9, 10, 12, 15]), tl = pick(r, [8, 10, 12, 15, 20]), Vl = s * s * tl / 3;
      return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukVolume', teks: 'Sebuah limas beralas persegi dengan sisi alas ' + s + ' cm dan tinggi ' + tl + ' cm. Volume limas itu adalah ...',
        benar: fmt(Vl) + ' cm³', salah: [[fmt(s * s * tl) + ' cm³', 'lupa-sepertiga'], [fmt(s * s * tl / 2) + ' cm³', 'volume-salah'], [fmt(4 * s * tl / 3) + ' cm³', 'volume-salah']],
        bahas: 'Volume limas = ⅓ × luas alas × tinggi = ⅓ × ' + s * s + ' × ' + tl + ' = ' + fmt(Vl) + ' cm³.' });
    }
    var rb = pick(r, [3, 6, 7, 21]), pi = rb % 7 ? 3.14 : 22 / 7, piT = rb % 7 ? '3,14' : fr(22, 7), Vb = bulat1(4 / 3 * pi * rb * rb * rb);
    return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukVolume', teks: 'Sebuah bola berjari-jari ' + rb + ' cm (π = ' + piT + '). Volume bola itu adalah ...',
      benar: fmt(Vb) + ' cm³', salah: [[fmt(bulat1(4 * pi * rb * rb)) + ' cm³', 'volume-salah'], [fmt(bulat1(pi * rb * rb * rb)) + ' cm³', 'volume-salah'], [fmt(bulat1(4 / 3 * pi * 8 * rb * rb * rb)) + ' cm³', 'jari-diameter']],
      bahas: 'Volume bola = ' + fr(4, 3) + ' × π × r³ = ' + fr(4, 3) + ' × ' + piT + ' × ' + rb + ' × ' + rb + ' × ' + rb + ' = ' + fmt(Vb) + ' cm³.' });
  }
  function ukPermukaan(r, lv) {
    if (lv === 1) {
      var p = ri(r, 5, 15), l = ri(r, 3, 10), tg = ri(r, 2, 8), Lp = 2 * (p * l + p * tg + l * tg);
      return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukPermukaan', teks: 'Sebuah kotak kado berbentuk balok berukuran panjang ' + p + ' cm, lebar ' + l + ' cm, dan tinggi ' + tg + ' cm. Luas kertas minimal untuk membungkus seluruh permukaan kotak itu adalah ...',
        benar: Lp + ' cm²', salah: [[p * l * tg + ' cm²', 'luas-permukaan'], [(p * l + p * tg + l * tg) + ' cm²', 'luas-permukaan'], [4 * (p + l + tg) + ' cm²', 'luas-permukaan']],
        bahas: 'Luas permukaan balok = 2 × (pl + pt + lt) = 2 × (' + p * l + ' + ' + p * tg + ' + ' + l * tg + ') = ' + Lp + ' cm².' });
    }
    var R = pick(r, [7, 14]), T = pick(r, [10, 15, 20, 25]);
    if (lv === 2) {
      var tutup = r() < 0.5, alas = 22 / 7 * R * R, sel = 44 / 7 * R * T, Lt = sel + (tutup ? 2 : 1) * alas;
      return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukPermukaan', teks: 'Sebuah tabung ' + (tutup ? 'tertutup' : 'tanpa tutup') + ' berjari-jari ' + R + ' cm dan tinggi ' + T + ' cm (π = ' + fr(22, 7) + '). Luas permukaan tabung itu adalah ...',
        benar: fmt(Lt) + ' cm²', salah: [[fmt(sel + (tutup ? 1 : 2) * alas) + ' cm²', 'luas-permukaan'], [fmt(sel) + ' cm²', 'luas-permukaan'], [fmt(alas * T) + ' cm²', 'volume-salah']],
        bahas: 'Luas selimut = 2πrt = ' + fmt(sel) + ' cm². Luas satu lingkaran = πr² = ' + fmt(alas) + ' cm². ' + (tutup ? 'Tabung tertutup punya alas dan tutup: ' : 'Tanpa tutup, hanya alas: ') + fmt(Lt) + ' cm².' });
    }
    var tr = pick(r, [[7, 24, 25], [21, 20, 29], [14, 48, 50]]), rr = tr[0], tk = tr[1], s = tr[2], Lk = 22 / 7 * rr * (rr + s);
    return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukPermukaan', teks: 'Sebuah kerucut berjari-jari ' + rr + ' cm dan tinggi ' + tk + ' cm (π = ' + fr(22, 7) + '). Luas permukaan kerucut itu adalah ...',
      benar: fmt(Lk) + ' cm²', salah: [[fmt(22 / 7 * rr * (rr + tk)) + ' cm²', 'pythagoras'], [fmt(22 / 7 * rr * s) + ' cm²', 'luas-permukaan'], [fmt(22 / 7 * rr * rr * tk / 3) + ' cm²', 'volume-salah']],
      bahas: 'Cari garis pelukis dulu: s = √(' + rr + '² + ' + tk + '²) = ' + s + ' cm. Luas permukaan = πr(r + s) = ' + fr(22, 7) + ' × ' + rr + ' × (' + rr + ' + ' + s + ') = ' + fmt(Lk) + ' cm².' });
  }
  function ukTuang(r, lv) {
    var R = pick(r, [7, 14]), luasA = 22 / 7 * R * R, tinggi, V;
    var s = pick(r, [11, 22, 22, 44]); V = s * s * s; tinggi = V / luasA;
    if (!Number.isInteger(tinggi * 2)) { V = luasA * pick(r, [6, 8, 10, 12]); s = 0; tinggi = V / luasA; }
    var asal = s ? 'wadah berbentuk kubus dengan rusuk ' + s + ' cm' : 'wadah berisi ' + fmt(V) + ' cm³ air';
    return mk(r, { mapel: M, materi: 'ukur', level: lv, gen: 'ukTuang', teks: 'Air dari sebuah ' + asal + (s ? ' yang penuh air' : '') + ' dituang seluruhnya ke dalam tabung berjari-jari ' + R + ' cm (π = ' + fr(22, 7) + '). Tinggi air dalam tabung adalah ...',
      benar: fmt(tinggi) + ' cm', salah: [[fmt(bulat1(tinggi / 4)) + ' cm', 'jari-diameter'], [fmt(bulat1(V / (44 / 7 * R))) + ' cm', 'lingkaran-rumus'], [fmt(bulat1(tinggi * 3)) + ' cm', 'lupa-sepertiga']],
      bahas: 'Volume air tetap: ' + fmt(V) + ' cm³. Luas alas tabung = ' + fr(22, 7) + ' × ' + R + ' × ' + R + ' = ' + fmt(luasA) + ' cm². Tinggi = ' + fmt(V) + ' : ' + fmt(luasA) + ' = ' + fmt(tinggi) + ' cm.' });
  }
  function ukBs(r, lv) {
    var pool = [], R = pick(r, [7, 14]), s = ri(r, 2, 9);
    function add(tx, ok, lab) { pool.push({ t: tx, ok: ok, lab: lab }); }
    add('Volume kerucut sama dengan ⅓ volume tabung yang jari-jari dan tingginya sama.', true, 'lupa-sepertiga');
    add('Volume limas sama dengan volume prisma yang alas dan tingginya sama.', false, 'lupa-sepertiga');
    add('Keliling lingkaran berdiameter ' + 2 * R + ' cm adalah ' + 44 * R / 7 + ' cm (π = ' + fr(22, 7) + ').', true, 'lingkaran-rumus');
    add('Luas lingkaran berjari-jari ' + R + ' cm adalah ' + 44 * R / 7 + ' cm² (π = ' + fr(22, 7) + ').', false, 'keliling-luas');
    add('Luas permukaan kubus bersisi ' + s + ' cm adalah ' + 6 * s * s + ' cm².', true, 'luas-permukaan');
    add('Volume kubus bersisi ' + s + ' cm adalah ' + 6 * s * s + ' cm³.', s === 6, 'volume-salah');
    add('Jika jari-jari sebuah lingkaran dijadikan 2 kali, luasnya menjadi 4 kali.', true, 'jari-diameter');
    add('Satu liter sama dengan 1.000 cm³.', true, 'volume-salah');
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'ukur', level: lv, gen: 'ukBs', teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: pn.filter(function (q) { return !q.ok; }).map(function (q) { return '"' + q.t + '" salah.'; }).join(' ') + ' Bedakan rumus keliling (2πr) dan luas (πr²), juga volume dan luas permukaan.' });
  }

  // =================== DATA & PELUANG ===================
  var WARNA = ['#14b8a6', '#6366f1', '#f97316', '#eab308', '#ec4899'];
  function svgPie(label, deg, sembunyi) {
    var cx = 90, cy = 90, R = 80, a = -Math.PI / 2, s = svgBuka(340, 180, 'Diagram lingkaran');
    deg.forEach(function (p, i) {
      var b = a + p / 360 * 2 * Math.PI, x1 = cx + R * Math.cos(a), y1 = cy + R * Math.sin(a), x2 = cx + R * Math.cos(b), y2 = cy + R * Math.sin(b);
      s += '<path d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + R + ',' + R + ' 0 ' + (p > 180 ? 1 : 0) + ' 1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + WARNA[i] + '" stroke="#fff" stroke-width="2"/>';
      a = b;
    });
    label.forEach(function (l, i) { s += '<rect x="190" y="' + (30 + i * 28) + '" width="14" height="14" fill="' + WARNA[i] + '"/>' + t(210, 42 + i * 28, l + ' ' + (i === sembunyi ? '?' : deg[i] + '°')); });
    return s + '</svg>';
  }
  function svgBatang(label, val, judul) {
    var W = 320, Hh = 180, step = Math.max(2, Math.ceil(Math.max.apply(null, val) / 5 / 2) * 2), maxV = Math.ceil(Math.max.apply(null, val) / step) * step;
    var py = function (v) { return Hh - 30 - v * (Hh - 50) / maxV; }, bw = (W - 60) / label.length;
    var s = svgBuka(W, Hh, judul) + t(W / 2, 12, judul, 'middle');
    for (var v = 0; v <= maxV; v += step) s += '<line x1="40" x2="' + (W - 10) + '" y1="' + py(v) + '" y2="' + py(v) + '" class="gl"/>' + t(34, py(v) + 4, v, 'end');
    val.forEach(function (x, i) { s += '<rect x="' + (45 + i * bw + bw * 0.15) + '" y="' + py(x) + '" width="' + bw * 0.7 + '" height="' + (py(0) - py(x)) + '" fill="' + WARNA[i % 5] + '"/>' + t(45 + i * bw + bw / 2, Hh - 12, label[i], 'middle'); });
    return s + '</svg>';
  }
  function svgGaris(label, val, judul) {
    var W = 320, Hh = 180, step = Math.max(2, Math.ceil(Math.max.apply(null, val) / 5 / 2) * 2), maxV = Math.ceil(Math.max.apply(null, val) / step) * step;
    var py = function (v) { return Hh - 30 - v * (Hh - 50) / maxV; }, bw = (W - 60) / label.length, px = function (i) { return 45 + i * bw + bw / 2; };
    var s = svgBuka(W, Hh, judul) + t(W / 2, 12, judul, 'middle');
    for (var v = 0; v <= maxV; v += step) s += '<line x1="40" x2="' + (W - 10) + '" y1="' + py(v) + '" y2="' + py(v) + '" class="gl"/>' + t(34, py(v) + 4, v, 'end');
    s += '<polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="' + val.map(function (x, i) { return Math.round(px(i)) + ',' + Math.round(py(x)); }).join(' ') + '"/>';
    val.forEach(function (x, i) { s += '<circle cx="' + Math.round(px(i)) + '" cy="' + Math.round(py(x)) + '" r="4" fill="#2563eb"/>' + t(px(i), Hh - 12, label[i], 'middle'); });
    return s + '</svg>';
  }
  function datGaris(r, lv) {
    var lab = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'], judul = pick(r, ['Pengunjung perpustakaan (orang)', 'Tabungan kelas (ribu rupiah)', 'Sampah daur ulang terkumpul (kg)']), v, naik, iMax;
    if (lv === 3) {
      var v0 = pick(r, [20, 40, 50]), pct = pick(r, [10, 20, 30, 40, 50]), vN = v0 * (100 + pct) / 100;
      v = [v0]; for (var k = 1; k < 5; k++) v.push(v0 + ri(r, -6, 12) * 2); v.push(vN);
      var d = vN - v0, salahPct = Math.round(d * 100 / vN);
      return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datGaris', teks: 'Perhatikan diagram garis berikut.' + svgGaris(lab, v, judul) + 'Persentase kenaikan data dari Januari ke Juni adalah ...',
        benar: pct + '%', salah: [[(salahPct === pct ? pct + 5 : salahPct) + '%', 'persen-dasar'], [(d === pct ? pct + 10 : d) + '%', 'persen-dasar'], [(pct * 2) + '%', 'baca-data']],
        bahas: 'Januari = ' + v0 + ', Juni = ' + vN + '. Kenaikan = ' + d + '. Persentase dihitung terhadap nilai awal: ' + d + ' : ' + v0 + ' × 100% = ' + pct + '%.' });
    }
    do { v = lab.map(function () { return ri(r, 5, 20) * 2; }); naik = v.slice(1).map(function (x, i) { return x - v[i]; }); iMax = naik.indexOf(Math.max.apply(null, naik)); }
    while (naik[iMax] <= 0 || naik.filter(function (x) { return x === naik[iMax]; }).length > 1);
    if (lv === 1) {
      var pil = [iMax]; while (pil.length < 4) { var c = ri(r, 0, 4); if (pil.indexOf(c) < 0) pil.push(c); }
      var nmP = function (i) { return lab[i] + ' ke ' + lab[i + 1]; };
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datGaris', teks: 'Perhatikan diagram garis berikut.' + svgGaris(lab, v, judul) + 'Kenaikan terbesar terjadi dari bulan ...',
        benar: nmP(iMax), salah: pil.slice(1).map(function (i) { return [nmP(i), 'baca-data']; }),
        bahas: 'Bandingkan selisih tiap dua bulan berurutan: ' + naik.map(function (x, i) { return nmP(i) + ' ' + (x >= 0 ? '+' : '−') + Math.abs(x); }).join(', ') + '. Kenaikan terbesar ' + naik[iMax] + ', yaitu ' + nmP(iMax) + '. Garis yang paling curam naik menunjukkan kenaikan terbesar.' });
    }
    var tot = sum(v), mean = bulat1(tot / 6);
    return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datGaris', teks: 'Perhatikan diagram garis berikut.' + svgGaris(lab, v, judul) + 'Rata-rata data per bulan adalah ...',
      benar: fmt(mean), salah: [[fmt(median(v)) === fmt(mean) ? fmt(mean + 1) : fmt(median(v)), 'pemusatan-tertukar'], [fmt(tot), 'rata-rata'], [fmt(bulat1(tot / 5)), 'rata-rata']],
      bahas: 'Jumlah = ' + v.join(' + ') + ' = ' + tot + '. Ada 6 bulan, jadi rata-rata = ' + tot + ' : 6 = ' + fmt(mean) + '.' });
  }
  function tabelFrek(nilai, frek, judulN, judulF) {
    return '<table class="tb"><tr><th>' + (judulN || 'Nilai') + '</th>' + nilai.map(function (n) { return '<td>' + n + '</td>'; }).join('') + '</tr><tr><th>' + (judulF || 'Frekuensi') + '</th>' + frek.map(function (f) { return '<td>' + f + '</td>'; }).join('') + '</tr></table>';
  }
  function median(a) { var s = a.slice().sort(function (x, y) { return x - y; }), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function datPemusatan(r, lv) {
    if (lv === 1) {
      var n = pick(r, [5, 6, 8]), d, tot;
      do { d = []; for (var i = 0; i < n; i++) d.push(ri(r, 55, 95)); tot = sum(d); } while (tot % n);
      var mean = tot / n;
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datPemusatan', teks: 'Nilai ulangan ' + n + ' siswa adalah ' + d.join(', ') + '. Rata-rata nilai mereka adalah ...',
        benar: fmt(mean), salah: [[fmt(median(d)) === fmt(mean) ? fmt(mean + 2) : fmt(median(d)), 'pemusatan-tertukar'], [fmt(bulat1(tot / (n - 1))), 'rata-rata'], [fmt(tot), 'rata-rata']],
        bahas: 'Jumlah semua nilai = ' + tot + '. Rata-rata = ' + tot + ' : ' + n + ' = ' + fmt(mean) + '.' });
    }
    if (lv === 2) {
      var n2 = pick(r, [6, 8, 10]), d2; do { d2 = []; for (var j = 0; j < n2; j++) d2.push(ri(r, 40, 90)); } while (median(d2) === (d2[n2 / 2 - 1] + d2[n2 / 2]) / 2);
      var med = median(d2), salahUrut = (d2[n2 / 2 - 1] + d2[n2 / 2]) / 2, s2 = d2.slice().sort(function (x, y) { return x - y; });
      return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datPemusatan', teks: 'Berat badan (kg) ' + n2 + ' siswa adalah ' + d2.join(', ') + '. Median data tersebut adalah ...',
        benar: fmt(med) + ' kg', salah: [[fmt(salahUrut) + ' kg', 'median-urut'], [fmt(bulat1(sum(d2) / n2)) + ' kg', 'pemusatan-tertukar'], [fmt(s2[n2 / 2]) + ' kg', 'median-urut']],
        bahas: 'Urutkan dulu: ' + s2.join(', ') + '. Banyak data genap, jadi median = rata-rata dua data tengah: (' + s2[n2 / 2 - 1] + ' + ' + s2[n2 / 2] + ') : 2 = ' + fmt(med) + ' kg.' });
    }
    var nil = [5, 6, 7, 8, 9, 10].slice(0, pick(r, [5, 6])), f = nil.map(function () { return ri(r, 1, 8); }), mx = Math.max.apply(null, f);
    if (f.filter(function (x) { return x === mx; }).length > 1) f[f.indexOf(mx)]++;
    mx = Math.max.apply(null, f); var modus = nil[f.indexOf(mx)], N = sum(f), list = []; nil.forEach(function (v, i) { for (var k = 0; k < f[i]; k++) list.push(v); });
    var tanya = pick(r, ['modus', 'median']), med3 = median(list), mean3 = bulat1(sum(list) / N);
    var benar = tanya === 'modus' ? modus : med3;
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datPemusatan', teks: 'Tabel berikut menunjukkan nilai tugas siswa satu kelas.' + tabelFrek(nil, f) + '<b>' + (tanya === 'modus' ? 'Modus' : 'Median') + '</b> data tersebut adalah ...',
      benar: fmt(benar), salah: [[fmt(tanya === 'modus' ? mx : modus), tanya === 'modus' ? 'baca-data' : 'pemusatan-tertukar'], [fmt(tanya === 'modus' ? med3 : mean3), 'pemusatan-tertukar'], [fmt(nil[Math.floor(nil.length / 2)]), 'median-urut']],
      bahas: tanya === 'modus' ? 'Modus adalah nilai dengan frekuensi terbesar. Frekuensi terbesar ' + mx + ', yaitu nilai ' + modus + '. Jawabannya nilai, bukan frekuensinya.' : 'Banyak data ' + N + '. Median adalah data ke-' + (N % 2 ? (N + 1) / 2 : N / 2 + ' dan ke-' + (N / 2 + 1)) + ' setelah diurutkan. Dengan menjumlahkan frekuensi dari nilai terkecil, mediannya ' + fmt(med3) + '.' });
  }
  function datTambah(r, lv) {
    var n = ri(r, 20, 35), m1 = ri(r, 65, 80), x = m1 + ri(r, 5, 20) * (lv === 3 ? 1 : 1);
    // rata-rata baru harus rapi: pilih rata-rata baru m2, hitung nilai x
    var m2 = m1 + pick(r, [0.5, 1]); x = m2 * (n + 1) - m1 * n;
    if (lv <= 2) return mk(r, { mapel: M, materi: 'data', level: lv, gen: 'datTambah', teks: 'Rata-rata nilai ' + n + ' siswa adalah ' + m1 + '. Setelah nilai seorang siswa baru ditambahkan, rata-ratanya menjadi ' + fmt(m2) + '. Nilai siswa baru itu adalah ...',
      benar: fmt(x), salah: [[fmt(bulat1(m2 * 2 - m1)), 'rata-rata'], [fmt(bulat1(m2 * n - m1 * n)), 'rata-rata'], [fmt(bulat1((m1 + m2) / 2)), 'rata-rata']],
      bahas: 'Jumlah nilai awal = ' + n + ' × ' + m1 + ' = ' + fmt(n * m1) + '. Jumlah nilai baru = ' + (n + 1) + ' × ' + fmt(m2) + ' = ' + fmt(m2 * (n + 1)) + '. Nilai siswa baru = ' + fmt(m2 * (n + 1)) + ' − ' + fmt(n * m1) + ' = ' + fmt(x) + '.' });
    var na = ri(r, 12, 20), nb = ri(r, 12, 20), ma = ri(r, 70, 85), mb = ri(r, 60, 80), gab = bulat1((na * ma + nb * mb) / (na + nb));
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datTambah', teks: 'Rata-rata nilai ' + na + ' siswa kelas 9A adalah ' + ma + ', sedangkan rata-rata ' + nb + ' siswa kelas 9B adalah ' + mb + '. Rata-rata nilai gabungan kedua kelas adalah ... (dibulatkan satu angka di belakang koma)',
      benar: fmt(gab), salah: [[fmt(bulat1((ma + mb) / 2)) === fmt(gab) ? fmt(gab + 1) : fmt(bulat1((ma + mb) / 2)), 'rata-rata'], [fmt(bulat1((na * ma + nb * mb) / 2)), 'rata-rata'], [fmt(bulat1(gab + 2.5)), 'salah-hitung']],
      bahas: 'Jumlah nilai 9A = ' + na + ' × ' + ma + ' = ' + fmt(na * ma) + ', jumlah nilai 9B = ' + nb + ' × ' + mb + ' = ' + fmt(nb * mb) + '. Rata-rata gabungan = ' + fmt(na * ma + nb * mb) + ' : ' + (na + nb) + ' ≈ ' + fmt(gab) + '. Tidak cukup merata-ratakan ' + ma + ' dan ' + mb + ' karena banyak siswanya berbeda.' });
  }
  var KEGIATAN = [['Basket', 'Futsal', 'Pramuka', 'Tari', 'Musik'], ['Bus', 'Motor', 'Sepeda', 'Jalan kaki', 'Mobil'], ['Matematika', 'IPA', 'Bahasa', 'IPS', 'Seni']];
  function datDiagram(r, lv) {
    var lab = pick(r, KEGIATAN).slice(0, 4), N = pick(r, [36, 72, 108, 144, 180]), unit = 360 / N, cnt;
    do { cnt = [ri(r, 2, 8), ri(r, 2, 8), ri(r, 2, 8)].map(function (x) { return x * N / 36; }); } while (sum(cnt) >= N - N / 18);
    cnt.push(N - sum(cnt)); var deg = cnt.map(function (c) { return Math.round(c * unit * 100) / 100; }); var i = ri(r, 0, 3);
    if (lv === 1) return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datDiagram', teks: 'Diagram lingkaran berikut menunjukkan pilihan ekstrakurikuler ' + N + ' siswa.' + svgPie(lab, deg, -1) + 'Banyak siswa yang memilih ' + lab[i] + ' adalah ...',
      benar: cnt[i] + ' siswa', salah: [[deg[i] + ' siswa', 'skala-data'], [fmt(bulat1(deg[i] / 100 * N)) + ' siswa', 'skala-data'], [cnt[(i + 1) % 4] + ' siswa', 'baca-data']],
      bahas: 'Banyak siswa = ' + deg[i] + '° : 360° × ' + N + ' = ' + cnt[i] + ' siswa.' });
    if (lv === 2) return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datDiagram', teks: 'Diagram lingkaran berikut menunjukkan pilihan ' + N + ' siswa. Besar sudut untuk ' + lab[i] + ' tidak ditulis.' + svgPie(lab, deg, i) + 'Banyak siswa yang memilih ' + lab[i] + ' adalah ...',
      benar: cnt[i] + ' siswa', salah: [[deg[i] + ' siswa', 'skala-data'], [(N - deg[i]) > 0 ? (N - deg[i]) + ' siswa' : null, 'skala-data'], [fmt(bulat1((360 - sum(deg) + deg[i]) / 100 * N)) + ' siswa', 'skala-data'], [cnt[(i + 2) % 4] + ' siswa', 'baca-data']],
      bahas: 'Sudut ' + lab[i] + ' = 360° − ' + deg.filter(function (x, j) { return j !== i; }).join('° − ') + '° = ' + deg[i] + '°. Banyak siswa = ' + deg[i] + ' : 360 × ' + N + ' = ' + cnt[i] + ' siswa.' });
    var j = (i + 1) % 4, k = (i + 2) % 4, dc = cnt[j] - cnt[k];
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datDiagram', teks: 'Diagram lingkaran berikut menunjukkan pilihan sejumlah siswa.' + svgPie(lab, deg, -1) + 'Jika banyak siswa yang memilih ' + lab[i] + ' ada ' + cnt[i] + ' orang, selisih banyak siswa yang memilih ' + lab[j] + ' dan ' + lab[k] + ' adalah ...',
      benar: Math.abs(dc) + ' siswa', salah: [[Math.abs(deg[j] - deg[k]) + ' siswa', 'skala-data'], [(cnt[j] + cnt[k]) + ' siswa', 'baca-data'], [N + ' siswa', 'skala-data']],
      bahas: deg[i] + '° mewakili ' + cnt[i] + ' siswa, jadi 1° mewakili ' + fmt(cnt[i] / deg[i]) + ' siswa dan seluruhnya ' + N + ' siswa. ' + lab[j] + ' = ' + cnt[j] + ', ' + lab[k] + ' = ' + cnt[k] + '. Selisih ' + Math.abs(dc) + ' siswa.' });
  }
  function datBatang(r, lv) {
    var lab = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'], v = lab.map(function () { return ri(r, 4, 24); });
    var maxI = v.indexOf(Math.max.apply(null, v)), minI = v.indexOf(Math.min.apply(null, v)), barang = pick(r, ['Buku yang dipinjam', 'Pengunjung kantin (puluhan)', 'Sampah plastik terkumpul (kg)']);
    if (lv === 1) {
      var a = ri(r, 0, 4), b = (a + ri(r, 1, 4)) % 5;
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datBatang', teks: 'Perhatikan diagram batang berikut.' + svgBatang(lab, v, barang) + 'Selisih data hari ' + lab[a] + ' dan ' + lab[b] + ' adalah ...',
        benar: String(Math.abs(v[a] - v[b])), salah: [[String(v[a] + v[b]), 'baca-data'], [String(Math.abs(v[a] - v[b]) + 2), 'baca-data'], [String(v[a]), 'baca-data']],
        bahas: 'Baca tinggi batang: ' + lab[a] + ' = ' + v[a] + ', ' + lab[b] + ' = ' + v[b] + '. Selisih ' + Math.abs(v[a] - v[b]) + '.' });
    }
    var jang = v[maxI] - v[minI], mean = bulat1(sum(v) / 5);
    var tanya = lv === 2 ? 'jangkauan' : 'rata-rata';
    return mk(r, { mapel: M, materi: 'data', level: lv, gen: 'datBatang', teks: 'Perhatikan diagram batang berikut.' + svgBatang(lab, v, barang) + (tanya === 'jangkauan' ? 'Jangkauan data tersebut adalah ...' : 'Rata-rata data per hari adalah ...'),
      benar: fmt(tanya === 'jangkauan' ? jang : mean), salah: tanya === 'jangkauan' ? [[String(v[maxI]), 'pemusatan-tertukar'], [fmt(median(v)), 'pemusatan-tertukar'], [String(v[4] - v[0] > 0 ? v[4] - v[0] : v[0] - v[4] + 1), 'baca-data']] : [[fmt(median(v)), 'pemusatan-tertukar'], [fmt(sum(v)), 'rata-rata'], [fmt(bulat1(sum(v) / 4)), 'rata-rata']],
      bahas: tanya === 'jangkauan' ? 'Jangkauan = data terbesar − data terkecil = ' + v[maxI] + ' − ' + v[minI] + ' = ' + jang + '.' : 'Jumlah = ' + v.join(' + ') + ' = ' + sum(v) + '. Rata-rata = ' + sum(v) + ' : 5 = ' + fmt(mean) + '.' });
  }
  function datPeluang(r, lv) {
    if (lv === 1) {
      var w = [['merah', ri(r, 2, 8)], ['biru', ri(r, 2, 8)], ['hijau', ri(r, 1, 6)]], tot = w[0][1] + w[1][1] + w[2][1], i = ri(r, 0, 2);
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datPeluang', teks: 'Dalam sebuah kantong terdapat ' + w.map(function (x) { return x[1] + ' kelereng ' + x[0]; }).join(', ') + '. Sebuah kelereng diambil secara acak. Peluang terambil kelereng ' + w[i][0] + ' adalah ...',
        benar: frac(w[i][1], tot), salah: [[frac(w[i][1], tot - w[i][1]), 'peluang-salah'], [frac(1, 3), 'peluang-salah'], [frac(tot - w[i][1], tot), 'peluang-salah']],
        bahas: 'Peluang = banyak kejadian : banyak semua kemungkinan = ' + w[i][1] + ' : ' + tot + ' = ' + frac(w[i][1], tot) + '.' });
    }
    if (lv === 2) {
      var s = ri(r, 4, 10), cara = 6 - Math.abs(s - 7);
      return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datPeluang', teks: 'Dua dadu dilempar bersamaan satu kali. Peluang muncul mata dadu berjumlah ' + s + ' adalah ...',
        benar: frac(cara, 36), salah: [[frac(cara, 12), 'peluang-salah'], [frac(1, 11), 'peluang-salah'], [frac(cara + 1, 36), 'peluang-salah']],
        bahas: 'Banyak semua kemungkinan 6 × 6 = 36. Pasangan berjumlah ' + s + ' ada ' + cara + ' (misalnya (' + Math.max(1, s - 6) + ', ' + Math.min(6, s - Math.max(1, s - 6)) + ')). Peluang = ' + fr(cara, 36) + (gcd(cara, 36) > 1 ? ' = ' + frac(cara, 36) : '') + '.' });
    }
    var N = pick(r, [20, 25, 30]), syarat = pick(r, ['prima', 'kelipatan 3', 'kelipatan 4']);
    var ok = []; for (var k = 1; k <= N; k++) { var p = true; if (syarat === 'prima') { if (k < 2) p = false; for (var d = 2; d * d <= k; d++) if (k % d === 0) p = false; } else p = k % (syarat === 'kelipatan 3' ? 3 : 4) === 0; if (p) ok.push(k); }
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datPeluang', teks: 'Terdapat ' + N + ' kartu bernomor 1 sampai ' + N + '. Sebuah kartu diambil secara acak. Peluang terambil kartu bernomor ' + (syarat === 'prima' ? 'bilangan prima' : syarat) + ' adalah ...',
      benar: frac(ok.length, N), salah: [[frac(ok.length + 1, N), 'peluang-salah'], [frac(N - ok.length, N), 'peluang-salah'], [frac(ok.length, N - ok.length), 'peluang-salah']],
      bahas: 'Nomor yang memenuhi: ' + ok.join(', ') + ' (' + ok.length + ' kartu).' + (syarat === 'prima' ? ' Ingat, 1 bukan bilangan prima.' : '') + ' Peluang = ' + fr(ok.length, N) + (gcd(ok.length, N) > 1 ? ' = ' + frac(ok.length, N) : '') + '.' });
  }
  function datFrekRel(r, lv) {
    if (lv === 1) {
      var n = pick(r, [40, 50, 60, 80, 100]), m = ri(r, Math.round(n * 0.35), Math.round(n * 0.65));
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datFrekRel', teks: 'Sebuah koin dilempar ' + n + ' kali. Sisi angka muncul ' + m + ' kali. Frekuensi relatif muncul sisi <b>gambar</b> adalah ...',
        benar: frac(n - m, n), salah: [[frac(m, n), 'frek-relatif'], [frac(1, 2), 'frek-relatif'], [frac(n - m, m), 'frek-relatif']],
        bahas: 'Sisi gambar muncul ' + n + ' − ' + m + ' = ' + (n - m) + ' kali. Frekuensi relatif = ' + fr(n - m, n) + (gcd(n - m, n) > 1 ? ' = ' + frac(n - m, n) : '') + '. Frekuensi relatif dihitung dari hasil percobaan, bukan dari peluang teoretis ½.' });
    }
    if (lv === 2) {
      var n2 = pick(r, [60, 120, 180, 300]), s = ri(r, 1, 6);
      return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datFrekRel', teks: 'Sebuah dadu dilempar ' + n2 + ' kali. Frekuensi harapan muncul mata dadu ' + s + ' adalah ...',
        benar: n2 / 6 + ' kali', salah: [[n2 / 2 + ' kali', 'frek-relatif'], [(n2 - n2 / 6) + ' kali', 'frek-relatif'], [s * n2 / 6 === n2 / 6 ? n2 / 3 + ' kali' : fmt(s * n2 / 6) + ' kali', 'frek-relatif']],
        bahas: 'Peluang muncul mata ' + s + ' = ⅙. Frekuensi harapan = ⅙ × ' + n2 + ' = ' + n2 / 6 + ' kali.' });
    }
    var hari = pick(r, [20, 25, 30]), hujan = ri(r, 6, hari - 6), rencana = pick(r, [60, 90, 120]);
    var fh = rencana * hujan / hari;
    if (!Number.isInteger(fh)) { hari = 30; rencana = 90; fh = 3 * hujan; }
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datFrekRel', teks: 'Catatan cuaca selama ' + hari + ' hari menunjukkan hujan turun pada ' + hujan + ' hari. Berdasarkan catatan itu, perkiraan banyak hari hujan dalam ' + rencana + ' hari ke depan adalah ...',
      benar: fh + ' hari', salah: [[rencana / 2 + ' hari', 'frek-relatif'], [(rencana - fh) + ' hari', 'frek-relatif'], [(hujan + rencana - hari) + ' hari', 'frek-relatif']],
      bahas: 'Frekuensi relatif hujan = ' + hujan + '/' + hari + '. Perkiraan = ' + hujan + '/' + hari + ' × ' + rencana + ' = ' + fh + ' hari.' });
  }
  function datBs(r, lv) {
    var d = [], n = 5; for (var i = 0; i < n; i++) d.push(ri(r, 4, 10));
    d[1] = d[0]; var s = d.slice().sort(function (a, b) { return a - b; }), mean = sum(d) / n, med = median(d), jang = s[4] - s[0];
    var pool = [{ t: 'Median data tersebut adalah ' + med + '.', ok: true, lab: 'median-urut' }, { t: 'Median data tersebut adalah ' + d[2] + '.', ok: d[2] === med, lab: 'median-urut' },
      { t: 'Jangkauan data tersebut adalah ' + jang + '.', ok: true, lab: 'baca-data' }, { t: 'Rata-rata data tersebut adalah ' + fmt(mean) + '.', ok: true, lab: 'rata-rata' },
      { t: 'Rata-rata data tersebut adalah ' + fmt(mean + 1) + '.', ok: false, lab: 'rata-rata' }, { t: 'Peluang muncul mata dadu genap pada satu kali pelemparan adalah ½.', ok: true, lab: 'peluang-salah' },
      { t: 'Peluang suatu kejadian bisa lebih dari 1.', ok: false, lab: 'peluang-salah' }];
    var lihat = {}; pool = pool.filter(function (q) { if (lihat[q.t]) return false; lihat[q.t] = 1; return true; });
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'data', level: lv, gen: 'datBs', teks: 'Diketahui data: ' + d.join(', ') + '. Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: 'Data terurut: ' + s.join(', ') + '. Rata-rata ' + fmt(mean) + ', median ' + med + ', jangkauan ' + jang + '. Peluang selalu bernilai 0 sampai 1.' });
  }
  function datPgk(r, lv) {
    var d, n = 7, md;
    do { d = []; for (var i = 0; i < n; i++) d.push(ri(r, 3, 12)); md = d[ri(r, 0, 6)]; d[ri(r, 0, 6)] = md; d.push(md); } while (sum(d) % 4); // rata-rata pas satu angka desimal
    var s = d.slice().sort(function (a, b) { return a - b; }); var s = d.slice().sort(function (a, b) { return a - b; });
    var f = {}; d.forEach(function (x) { f[x] = (f[x] || 0) + 1; }); var mx = Math.max.apply(null, Object.keys(f).map(function (k) { return f[k]; }));
    var modus = Object.keys(f).filter(function (k) { return f[k] === mx; }).map(Number);
    var mean = bulat1(sum(d) / d.length), med = median(d), jang = s[s.length - 1] - s[0];
    var opsi = [{ t: 'Median = ' + fmt(med), ok: true }, { t: 'Jangkauan = ' + jang, ok: true }, { t: 'Rata-rata = ' + fmt(mean), ok: true },
      { t: 'Median = ' + fmt((d[3] + d[4]) / 2), ok: fmt((d[3] + d[4]) / 2) === fmt(med), lab: 'median-urut' }, { t: 'Jangkauan = ' + s[s.length - 1], ok: false, lab: 'baca-data' },
      { t: 'Modus = ' + (modus.length === 1 ? mx : modus[0] + 1), ok: modus.length === 1 ? mx === modus[0] : false, lab: 'pemusatan-tertukar' }];
    opsi = shuffle(r, opsi).slice(0, 5); if (!opsi.some(function (o) { return o.ok; })) opsi[0] = { t: 'Jangkauan = ' + jang, ok: true };
    return mkPgk(r, { mapel: M, materi: 'data', level: lv, gen: 'datPgk', teks: 'Diketahui data: ' + d.join(', ') + '. Pilih <b>semua</b> pernyataan yang benar. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Data terurut: ' + s.join(', ') + '. Median ' + fmt(med) + ' (rata-rata dua data tengah), rata-rata ' + fmt(mean) + ', jangkauan ' + s[s.length - 1] + ' − ' + s[0] + ' = ' + jang + ', modus ' + modus.join(' dan ') + '.' });
  }

  var BARU = {
    geometri: [[geoSudut, [1, 2, 3]], [geoPythagoras, [1, 2, 3]], [geoSebangun, [1, 2, 3]], [geoTransformasi, [1, 2, 3]], [geoJaring, [1, 2, 3]], [geoBs, [2, 3]], [geoPgk, [2, 3]]],
    ukur: [[ukLingkaran, [1, 2, 3]], [ukGabungan, [1, 2, 3]], [ukVolume, [1, 2, 3]], [ukPermukaan, [1, 2, 3]], [ukTuang, [2, 3]], [ukBs, [2, 3]]],
    data: [[datPemusatan, [1, 2, 3]], [datTambah, [2, 3]], [datDiagram, [1, 2, 3]], [datBatang, [1, 2, 3]], [datGaris, [1, 2, 3]], [datPeluang, [1, 2, 3]], [datFrekRel, [1, 2, 3]], [datBs, [2, 3]], [datPgk, [2, 3]]]
  };
  for (var m in BARU) TKA.GEN_MAT[m] = (TKA.GEN_MAT[m] || []).concat(BARU[m]);
})(typeof window !== 'undefined' ? window : globalThis);
