/* Dokter TKA SD - pembuat soal Matematika tambahan (30 pola baru: soal cerita dan penalaran).
   Ditambahkan ke TKA.GEN_MAT setelah soal-mat.js dimuat. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var U = TKA.util, ri = U.ri, pick = U.pick, shuffle = U.shuffle, gcd = U.gcd, lcm = U.lcm,
    fmt = U.fmt, fr = U.fr, frac = U.frac, mk = U.mk, mkPgk = U.mkPgk, mkBs = U.mkBs;
  var M = 'mat';
  var NAMA = ['Dina', 'Raka', 'Sari', 'Bima', 'Ayu', 'Fajar', 'Nisa', 'Tono', 'Lala', 'Rudi', 'Mira', 'Andi'];
  var NAMA_LK = ['Raka', 'Bima', 'Fajar', 'Tono', 'Rudi', 'Andi'], NAMA_PR = ['Dina', 'Sari', 'Ayu', 'Nisa', 'Lala', 'Mira'];
  function duaNama(r) { var g = pick(r, [NAMA_LK, NAMA_PR]), a = pick(r, g), b; do { b = pick(r, g); } while (b === a); return [a, b]; }
  function near(r, v, step) { var d = ri(r, 1, 3) * (step || 1) * (r() < 0.5 ? -1 : 1); return v + d > 0 ? v + d : v + Math.abs(d) + (step || 1); }
  function fill(v, step, satuan, lab) { return function (r) { return [fmt(near(r, v, step)) + (satuan || ''), lab || 'salah-hitung']; }; }
  function rp(n) { return 'Rp' + fmt(n); }
  function bil(n) { return n < 0 ? '−' + fmt(-n) : fmt(n); }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function pad(n) { return ('0' + n).slice(-2); }
  function jamStr(menit) { menit = ((menit % 1440) + 1440) % 1440; return pad(Math.floor(menit / 60)) + '.' + pad(menit % 60); }
  function lama(menit) { var j = Math.floor(menit / 60), m = menit % 60; return (j ? j + ' jam' : '') + (j && m ? ' ' : '') + (m ? m + ' menit' : ''); }

  // ================= PECAHAN =================
  function pecCampuran(r, lv) {
    var d = pick(r, [3, 4, 5, 6, 7, 8]), n, w = ri(r, 1, 4);
    do { n = ri(r, 1, d - 1); } while (gcd(n, d) !== 1);
    if (lv === 1) {
      var N = w * d + n;
      return mk(r, { mapel: M, materi: 'pecahan', level: 1, gen: 'pecCampuran',
        teks: 'Bentuk pecahan biasa dari ' + w + '&nbsp;' + fr(n, d) + ' adalah ...', benar: fr(N, d),
        salah: [[fr(w + n, d), 'salah-hitung'], [fr(w * n + d, d), 'salah-hitung'], [fr(w * d + n, d * w), 'salah-hitung'], [fr(w * d - n, d), 'salah-hitung']],
        bahas: 'Kalikan bilangan bulat dengan penyebut, lalu tambahkan pembilang: ' + w + ' × ' + d + ' + ' + n + ' = ' + N + '. Penyebut tetap ' + d + ', jadi ' + fr(N, d) + '.' });
    }
    if (lv === 2) {
      var N2 = w * d + n;
      return mk(r, { mapel: M, materi: 'pecahan', level: 2, gen: 'pecCampuran',
        teks: 'Bentuk pecahan campuran dari ' + fr(N2, d) + ' adalah ...', benar: w + '&nbsp;' + fr(n, d),
        salah: [[(w + 1) + '&nbsp;' + fr(n, d), 'salah-hitung'], [n < d && w < d ? n + '&nbsp;' + fr(w, d) : null, 'salah-hitung'], [w + '&nbsp;' + fr(d - n, d), 'salah-hitung'], [(w - 1 || w + 2) + '&nbsp;' + fr(n, d), 'salah-hitung']],
        bahas: N2 + ' : ' + d + ' = ' + w + ' sisa ' + n + '. Jadi ' + fr(N2, d) + ' = ' + w + '&nbsp;' + fr(n, d) + '.' });
    }
    // level 3: soal cerita pengurangan pecahan campuran (perlu meminjam)
    var b = pick(r, [2, 3, 4, 5]), dd = pick(r, [2, 3, 4, 6, 8]), a1, a2, w1 = ri(r, 3, 6), w2, g = 0;
    do { a1 = ri(r, 1, b - 1); a2 = ri(r, 1, dd - 1); g++; } while (g < 50 && (a1 / b >= a2 / dd || gcd(a1, b) !== 1 || gcd(a2, dd) !== 1));
    w2 = ri(r, 1, w1 - 1);
    var L = lcm(b, dd), x = (w1 * b + a1) * L / b, y = (w2 * dd + a2) * L / dd, nm = pick(r, NAMA);
    var pinjam = (w1 - w2) + '&nbsp;' + fr(Math.abs(a1 * L / b - a2 * L / dd), L);
    return mk(r, { mapel: M, materi: 'pecahan', level: 3, gen: 'pecCampuran',
      teks: 'Ibu ' + nm + ' mempunyai ' + w1 + '&nbsp;' + fr(a1, b) + ' kg tepung. Sebanyak ' + w2 + '&nbsp;' + fr(a2, dd) + ' kg dipakai untuk membuat kue. Sisa tepung adalah ... kg.',
      benar: frac(x - y, L), salah: [[pinjam, 'salah-hitung'], [frac(x + y, L), 'salah-operasi-cerita'], [frac(x - y + L, L), 'salah-hitung']],
      isi: function (r2) { return [frac(x - y + ri(r2, 1, 3), L), 'salah-hitung']; },
      bahas: 'Ubah ke pecahan biasa dengan penyebut ' + L + ': ' + fr(x, L) + ' − ' + fr(y, L) + ' = ' + fr(x - y, L) + ' = ' + frac(x - y, L) + ' kg. Hati-hati: ' + fr(a1, b) + ' lebih kecil dari ' + fr(a2, dd) + ', jadi harus meminjam 1 dari bilangan bulat.' });
  }

  function pecSisa(r, lv) {
    var b, d, c, g = 0;
    do { b = pick(r, [2, 3, 4, 5, 6]); d = pick(r, [3, 4, 5, 6, 8, 10]); c = ri(r, 1, d - 1); g++; } while (g < 80 && (b === d || 1 / b + c / d >= 1 || gcd(c, d) !== 1));
    var L = lcm(b, d), sisaN = L - L / b - c * L / d, nm = pick(r, NAMA);
    if (lv === 3) {
      return mk(r, { mapel: M, materi: 'pecahan', level: 3, gen: 'pecSisa',
        teks: 'Sebidang kebun ditanami jagung ' + fr(1, b) + ' bagian dan cabai ' + fr(c, d) + ' bagian. Sisanya ditanami kacang. Bagian kebun yang ditanami kacang adalah ...',
        benar: frac(sisaN, L), salah: [[frac(L / b + c * L / d, L), 'salah-operasi-cerita'], [fr(b + d - 1 - c > 0 ? b + d - 1 - c : 1, b + d), 'jumlah-penyebut'], [frac(L - c * L / d, L), 'salah-operasi-cerita']],
        isi: function (r2) { return [frac(sisaN + ri(r2, 1, 3), L), 'salah-hitung']; },
        bahas: 'Seluruh kebun = 1 = ' + fr(L, L) + '. Jagung ' + fr(L / b, L) + ' dan cabai ' + fr(c * L / d, L) + '. Sisa = ' + fr(L, L) + ' − ' + fr(L / b, L) + ' − ' + fr(c * L / d, L) + ' = ' + frac(sisaN, L) + '.' });
    }
    var X = L * pick(r, [1000, 2000, 2500, 5000]) * ri(r, 1, 3);
    var sisa = X * sisaN / L, a = X / b, bb = X * c / d;
    return mk(r, { mapel: M, materi: 'pecahan', level: lv, gen: 'pecSisa',
      teks: nm + ' mempunyai uang ' + rp(X) + '. Sebanyak ' + fr(1, b) + ' bagian dibelikan buku dan ' + fr(c, d) + ' bagian ditabung. Sisa uang ' + nm + ' adalah ...',
      benar: rp(sisa), salah: [[rp(X - a), 'salah-operasi-cerita'], [rp(a + bb), 'salah-operasi-cerita'], [rp(X - bb), 'salah-operasi-cerita']],
      isi: function (r2) { return [rp(near(r2, sisa, 1000)), 'salah-hitung']; },
      bahas: 'Untuk buku: ' + fr(1, b) + ' × ' + fmt(X) + ' = ' + fmt(a) + '. Ditabung: ' + fr(c, d) + ' × ' + fmt(X) + ' = ' + fmt(bb) + '. Sisa = ' + fmt(X) + ' − ' + fmt(a) + ' − ' + fmt(bb) + ' = ' + rp(sisa) + '.' });
  }

  function pecBagiCerita(r, lv) {
    var b = pick(r, [2, 3, 4, 5]), k = pick(r, [2, 3, 4]), d = b * k, a, w = lv === 3 ? ri(r, 1, 3) : 0;
    do { a = ri(r, 1, b - 1); } while (gcd(a, b) !== 1);
    var N = w * b + a, n = N * k, isi = (w ? w + '&nbsp;' : '') + fr(a, b);
    return mk(r, { mapel: M, materi: 'pecahan', level: lv, gen: 'pecBagiCerita',
      teks: 'Ibu membuat ' + isi + ' liter jus jeruk. Jus itu dituang ke dalam gelas yang masing-masing berisi ' + fr(1, d) + ' liter. Banyak gelas yang dapat diisi penuh adalah ...',
      benar: n + ' gelas', salah: [[d + ' gelas', 'salah-kali-pecahan'], [(N * d) + ' gelas', 'salah-kali-pecahan'], [k + ' gelas', 'lupa-kali-pembilang'], [(n + k) + ' gelas', 'salah-hitung']],
      bahas: isi + ' : ' + fr(1, d) + ' = ' + fr(N, b) + ' × ' + fr(d, 1) + ' = ' + fr(N * d, b) + ' = ' + n + '. Jadi ada ' + n + ' gelas.' });
  }

  function pecDesimal(r, lv) {
    if (lv === 1) {
      var a = ri(r, 11, 89), b = ri(r, 101, 899); // a/10, b/100
      if (b % 10 === 0) b++;
      var hasil = a * 10 + b, salahW = Math.floor(a / 10) + Math.floor(b / 100), salahD = a % 10 + b % 100;
      return mk(r, { mapel: M, materi: 'pecahan', level: 1, gen: 'pecDesimal', teks: 'Hasil dari ' + fmt(a / 10) + ' + ' + fmt(b / 100) + ' adalah ...',
        benar: fmt(hasil / 100), salah: [[fmt(salahW + salahD / 100), 'salah-hitung'], [fmt((a + b) / 100), 'salah-hitung'], [fmt((a + b) / 10), 'salah-hitung']],
        isi: function (r2) { return [fmt((hasil + ri(r2, 1, 9) * 10) / 100), 'salah-hitung']; },
        bahas: 'Luruskan komanya: ' + fmt(a / 10) + ' = ' + (a / 10).toFixed(2).replace('.', ',') + '. Lalu jumlahkan: ' + (a / 10).toFixed(2).replace('.', ',') + ' + ' + fmt(b / 100) + ' = ' + fmt(hasil / 100) + '.' });
    }
    if (lv === 2) {
      var x = ri(r, 3, 9), y = ri(r, 101, 299); if (y % 10 === 0) y++;
      var h = x * 100 - y;
      return mk(r, { mapel: M, materi: 'pecahan', level: 2, gen: 'pecDesimal', teks: 'Hasil dari ' + x + ' − ' + fmt(y / 100) + ' adalah ...',
        benar: fmt(h / 100), salah: [[fmt(x - Math.floor(y / 100) + (y % 100) / 100), 'salah-hitung'], [fmt((h + 100) / 100), 'salah-hitung'], [fmt((x * 10 - y) / 100 > 0 ? (x * 10 - y) / 100 : (h - 10) / 100), 'salah-hitung']],
        isi: function (r2) { return [fmt((h + ri(r2, 1, 9)) / 100), 'salah-hitung']; },
        bahas: 'Tulis ' + x + ' sebagai ' + x + ',00 agar komanya lurus. ' + x + ',00 − ' + fmt(y / 100) + ' = ' + fmt(h / 100) + '.' });
    }
    var n = pick(r, [2, 3, 4, 5, 6, 8]), q = ri(r, 12, 48) * 5, X = n * q; // dalam cm (q/100 m)
    return mk(r, { mapel: M, materi: 'pecahan', level: 3, gen: 'pecDesimal',
      teks: 'Pita sepanjang ' + fmt(X / 100) + ' m dipotong menjadi ' + n + ' bagian sama panjang. Panjang setiap potong adalah ...',
      benar: fmt(q / 100) + ' m', salah: [[fmt(q / 10) + ' m', 'salah-hitung'], [fmt(q / 1000) + ' m', 'salah-hitung'], [fmt(X * n / 100) + ' m', 'salah-operasi-cerita']],
      isi: function (r2) { return [fmt((q + ri(r2, 1, 4) * 5) / 100) + ' m', 'salah-hitung']; },
      bahas: fmt(X / 100) + ' m = ' + X + ' cm. ' + X + ' : ' + n + ' = ' + q + ' cm = ' + fmt(q / 100) + ' m.' });
  }

  function pecPersenCerita(r, lv) {
    var nm = pick(r, NAMA), N, p, g = 0;
    if (lv === 1) {
      do { N = pick(r, [20, 25, 30, 40, 50, 60, 80]); p = pick(r, [10, 20, 25, 30, 40, 60, 75]); g++; } while (N * p % 100 !== 0 && g < 50);
      var ans = N * p / 100;
      return mk(r, { mapel: M, materi: 'pecahan', level: 1, gen: 'pecPersenCerita',
        teks: 'Di kelas 6 ada ' + N + ' murid. Sebanyak ' + p + '% murid ikut ekstrakurikuler pramuka. Banyak murid yang ikut pramuka adalah ...',
        benar: ans + ' murid', salah: [[p + ' murid', 'persen-salah'], [(N - ans) + ' murid', 'salah-operasi-cerita'], [(N * p / 10 <= 2 * N ? N * p / 10 : ans + 2) + ' murid', 'persen-salah']],
        isi: fill(ans, 1, ' murid'),
        bahas: p + '% dari ' + N + ' = ' + fr(p, 100) + ' × ' + N + ' = ' + ans + ' murid.' });
    }
    if (lv === 2) {
      var H = ri(r, 4, 30) * 10000; p = pick(r, [10, 15, 20, 25, 30, 40, 50]);
      var pot = H * p / 100;
      return mk(r, { mapel: M, materi: 'pecahan', level: 2, gen: 'pecPersenCerita',
        teks: 'Harga sepasang sepatu ' + rp(H) + '. Toko memberi diskon ' + p + '%. Harga sepatu setelah diskon adalah ...',
        benar: rp(H - pot), salah: [[rp(pot), 'salah-operasi-cerita'], [rp(H - p * 1000), 'persen-salah'], [rp(H + pot), 'salah-operasi-cerita']],
        isi: function (r2) { return [rp(near(r2, H - pot, 5000)), 'salah-hitung']; },
        bahas: 'Potongan = ' + p + '% × ' + fmt(H) + ' = ' + fmt(pot) + '. Harga setelah diskon = ' + fmt(H) + ' − ' + fmt(pot) + ' = ' + rp(H - pot) + '.' });
    }
    var b, a;
    do { b = pick(r, [20, 25, 40, 50]); a = ri(r, Math.ceil(b / 2), b - 1); g++; } while (a * 100 % b !== 0 && g < 80);
    var pc = a * 100 / b;
    return mk(r, { mapel: M, materi: 'pecahan', level: 3, gen: 'pecPersenCerita',
      teks: 'Dari ' + b + ' soal ulangan, ' + nm + ' menjawab benar ' + a + ' soal. Persentase jawaban benar ' + nm + ' adalah ...',
      benar: fmt(pc) + '%', salah: [[fmt(100 - pc) + '%', 'salah-operasi-cerita'], [a + '%', 'persen-salah'], [fmt(pc / 10) + '%', 'persen-salah']],
      isi: fill(pc, 5, '%'),
      bahas: fr(a, b) + ' × 100% = ' + fmt(pc) + '%.' });
  }

  // ================= OPERASI HITUNG =================
  function opNegatif(r, lv) {
    if (lv === 1) {
      var t0 = -ri(r, 2, 9), n = ri(r, 3, 15), t = t0 + n;
      return mk(r, { mapel: M, materi: 'operasi', level: 1, gen: 'opNegatif',
        teks: 'Suhu di puncak gunung pada pagi hari ' + bil(t0) + ' °C. Siang harinya suhu naik ' + n + ' °C. Suhu pada siang hari adalah ...',
        benar: bil(t) + ' °C', salah: [[bil(t0 - n) + ' °C', 'salah-hitung'], [bil(-t0 + n) + ' °C', 'salah-hitung'], [bil(-t) + ' °C', 'salah-hitung']],
        isi: function (r2) { return [bil(t + ri(r2, 1, 3) * (r2() < 0.5 ? 1 : -1)) + ' °C', 'salah-hitung']; },
        bahas: bil(t0) + ' + ' + n + ' = ' + bil(t) + '. Bayangkan garis bilangan: dari ' + bil(t0) + ' bergerak ' + n + ' langkah ke kanan.' });
    }
    if (lv === 2) {
      var a = ri(r, 3, 12), b = ri(r, 5, 20), c = ri(r, 2, 9), h = -a + b + c;
      return mk(r, { mapel: M, materi: 'operasi', level: 2, gen: 'opNegatif',
        teks: 'Hasil dari ' + bil(-a) + ' + ' + b + ' − (' + bil(-c) + ') adalah ...',
        benar: bil(h), salah: [[bil(-a + b - c), 'salah-hitung'], [bil(a + b + c), 'salah-hitung'], [bil(-a - b + c), 'salah-hitung']],
        isi: function (r2) { return [bil(h + ri(r2, 1, 4)), 'salah-hitung']; },
        bahas: 'Mengurangi bilangan negatif sama dengan menambah: − (' + bil(-c) + ') = + ' + c + '. Jadi ' + bil(-a) + ' + ' + b + ' + ' + c + ' = ' + bil(h) + '.' });
    }
    var dalam = ri(r, 8, 20) * 10, naik = ri(r, 3, 7) * 10, turun = ri(r, 2, 6) * 5, akhir = -dalam + naik - turun;
    return mk(r, { mapel: M, materi: 'operasi', level: 3, gen: 'opNegatif',
      teks: 'Sebuah kapal selam berada ' + dalam + ' m di bawah permukaan laut. Kapal itu naik ' + naik + ' m, lalu turun lagi ' + turun + ' m. Posisi kapal sekarang adalah ...',
      benar: bil(akhir) + ' m', salah: [[bil(-dalam - naik + turun) + ' m', 'salah-hitung'], [bil(-dalam + naik + turun) + ' m', 'salah-hitung'], [bil(dalam - naik + turun) + ' m', 'salah-hitung']],
      isi: function (r2) { return [bil(akhir - ri(r2, 1, 3) * 5) + ' m', 'salah-hitung']; },
      bahas: 'Di bawah permukaan laut ditulis negatif: ' + bil(-dalam) + ' + ' + naik + ' − ' + turun + ' = ' + bil(akhir) + '. Artinya ' + (-akhir) + ' m di bawah permukaan laut.' });
  }

  function opPola(r, lv) {
    if (lv === 3) {
      var awal = pick(r, [4, 5, 6]), tam = awal - 2, n = ri(r, 8, 15); // meja persegi panjang disusun memanjang
      var f = function (k) { return tam * k + 2; };
      if (awal === 4) f = function (k) { return 2 * k + 2; };
      var kursi = [f(1), f(2), f(3)], ans = f(n), selisih = kursi[1] - kursi[0];
      return mk(r, { mapel: M, materi: 'operasi', level: 3, gen: 'opPola',
        teks: 'Meja-meja disusun memanjang dan kursi diletakkan di sekelilingnya. 1 meja: ' + kursi[0] + ' kursi, 2 meja: ' + kursi[1] + ' kursi, 3 meja: ' + kursi[2] + ' kursi. Jika polanya tetap, banyak kursi untuk ' + n + ' meja adalah ...',
        benar: ans + ' kursi', salah: [[(kursi[0] * n) + ' kursi', 'salah-hitung'], [(selisih * n) + ' kursi', 'salah-hitung'], [(ans + selisih) + ' kursi', 'salah-hitung']],
        isi: fill(ans, 1, ' kursi'),
        bahas: 'Setiap tambah 1 meja, kursi bertambah ' + selisih + '. Dari 1 meja (' + kursi[0] + ' kursi) ke ' + n + ' meja ada ' + (n - 1) + ' kali tambah: ' + kursi[0] + ' + ' + (n - 1) + ' × ' + selisih + ' = ' + ans + '.' });
    }
    var a = ri(r, 2, 15), d = ri(r, 3, 9), deret = [a, a + d, a + 2 * d, a + 3 * d];
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'operasi', level: 1, gen: 'opPola', teks: 'Bilangan berikutnya dari pola ' + deret.join(', ') + ', ... adalah ...',
        benar: String(a + 4 * d), salah: [[String(a + 4 * d + 1), 'salah-hitung'], [String(a + 3 * d + d - 1), 'salah-hitung'], [String((a + 3 * d) * 2), 'salah-hitung']],
        isi: fill(a + 4 * d, 1), bahas: 'Setiap bilangan bertambah ' + d + '. ' + (a + 3 * d) + ' + ' + d + ' = ' + (a + 4 * d) + '.' });
    }
    var n2 = ri(r, 10, 25), t = a + (n2 - 1) * d;
    return mk(r, { mapel: M, materi: 'operasi', level: 2, gen: 'opPola', teks: 'Diketahui pola bilangan ' + deret.join(', ') + ', ... Bilangan ke-' + n2 + ' adalah ...',
      benar: fmt(t), salah: [[fmt(a + n2 * d), 'salah-hitung'], [fmt(n2 * d), 'salah-hitung'], [fmt(a * n2), 'salah-hitung']],
      isi: fill(t, d), bahas: 'Bilangan ke-' + n2 + ' = bilangan pertama + (' + n2 + ' − 1) × ' + d + ' = ' + a + ' + ' + (n2 - 1) + ' × ' + d + ' = ' + fmt(t) + '.' });
  }

  function opUang(r, lv) {
    var nm = pick(r, NAMA), barang = shuffle(r, [['buku tulis', 'buah'], ['pensil', 'batang'], ['penghapus', 'buah'], ['spidol', 'batang'], ['map plastik', 'lembar']]).slice(0, 2);
    var q1 = ri(r, 2, 6), p1 = ri(r, 4, 19) * 500, q2 = ri(r, 2, 5), p2 = ri(r, 3, 12) * 500, tot = q1 * p1 + q2 * p2;
    var bayar = tot < 50000 ? 50000 : 100000;
    var teksBeli = nm + ' membeli ' + q1 + ' ' + barang[0][1] + ' ' + barang[0][0] + ' seharga ' + rp(p1) + ' per ' + barang[0][1] + ' dan ' + q2 + ' ' + barang[1][1] + ' ' + barang[1][0] + ' seharga ' + rp(p2) + ' per ' + barang[1][1] + '.';
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'operasi', level: 1, gen: 'opUang', teks: teksBeli + ' Jumlah uang yang harus dibayar ' + nm + ' adalah ...',
        benar: rp(tot), salah: [[rp(p1 + p2), 'salah-operasi-cerita'], [rp((q1 + q2) * p1), 'salah-operasi-cerita'], [rp(q1 * p1 + p2), 'salah-operasi-cerita']],
        isi: function (r2) { return [rp(near(r2, tot, 500)), 'salah-hitung']; },
        bahas: q1 + ' × ' + fmt(p1) + ' = ' + fmt(q1 * p1) + ' dan ' + q2 + ' × ' + fmt(p2) + ' = ' + fmt(q2 * p2) + '. Jumlah = ' + rp(tot) + '.' });
    }
    return mk(r, { mapel: M, materi: 'operasi', level: lv, gen: 'opUang', teks: teksBeli + ' Ia membayar dengan uang ' + rp(bayar) + '. Uang kembalian yang diterima ' + nm + ' adalah ...',
      benar: rp(bayar - tot), salah: [[rp(bayar - p1 - p2), 'salah-operasi-cerita'], [rp(tot), 'salah-operasi-cerita'], [rp(bayar - q1 * p1), 'salah-operasi-cerita']],
      isi: function (r2) { return [rp(near(r2, bayar - tot, 500)), 'salah-hitung']; },
      bahas: 'Total belanja = ' + q1 + ' × ' + fmt(p1) + ' + ' + q2 + ' × ' + fmt(p2) + ' = ' + fmt(tot) + '. Kembalian = ' + fmt(bayar) + ' − ' + fmt(tot) + ' = ' + rp(bayar - tot) + '.' });
  }

  function opKuadrat(r, lv) {
    var a = ri(r, 11, 25);
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'operasi', level: 1, gen: 'opKuadrat', teks: 'Hasil dari ' + a + '<sup>2</sup> adalah ...',
        benar: fmt(a * a), salah: [[String(a * 2), 'salah-hitung'], [fmt(a * a + a), 'salah-hitung'], [fmt(a * 10 + 2), 'salah-hitung']],
        isi: fill(a * a, 10), bahas: a + '<sup>2</sup> = ' + a + ' × ' + a + ' = ' + fmt(a * a) + '. Pangkat dua bukan dikali 2.' });
    }
    if (lv === 2) {
      var b = ri(r, 12, 30), c = ri(r, 2, 9);
      return mk(r, { mapel: M, materi: 'operasi', level: 2, gen: 'opKuadrat', teks: 'Hasil dari √' + fmt(b * b) + ' + ' + c + '<sup>2</sup> adalah ...',
        benar: fmt(b + c * c), salah: [[fmt(b * b / 2 + c * 2), 'salah-hitung'], [fmt(b + c * 2), 'salah-hitung'], [fmt(b * b + c * c), 'salah-hitung']],
        isi: fill(b + c * c, 2), bahas: '√' + fmt(b * b) + ' = ' + b + ' karena ' + b + ' × ' + b + ' = ' + fmt(b * b) + '. ' + c + '<sup>2</sup> = ' + (c * c) + '. Jadi ' + b + ' + ' + (c * c) + ' = ' + fmt(b + c * c) + '.' });
    }
    if (r() < 0.5) {
      var s = ri(r, 9, 25);
      return mk(r, { mapel: M, materi: 'operasi', level: 3, gen: 'opKuadrat', teks: 'Lantai sebuah kamar berbentuk persegi dengan luas ' + fmt(s * s) + ' m². Panjang sisi lantai kamar itu adalah ...',
        benar: s + ' m', salah: [[fmt(s * s / 4) + ' m', 'keliling-luas'], [fmt(s * s / 2) + ' m', 'salah-hitung'], [(s + 1) + ' m', 'salah-hitung']],
        isi: fill(s, 2, ' m'), bahas: 'Luas persegi = sisi × sisi. Cari bilangan yang dikali dirinya sendiri hasilnya ' + fmt(s * s) + ': ' + s + ' × ' + s + ' = ' + fmt(s * s) + '. Jadi sisinya ' + s + ' m.' });
    }
    var k = ri(r, 3, 12);
    return mk(r, { mapel: M, materi: 'operasi', level: 3, gen: 'opKuadrat', teks: 'Sebuah kotak berbentuk kubus mempunyai volume ' + fmt(k * k * k) + ' cm³. Panjang rusuk kotak itu adalah ...',
      benar: k + ' cm', salah: [[fmt(Math.round(k * k * k / 3)) + ' cm', 'volume-salah'], [(k * k) + ' cm', 'volume-salah'], [(k + 1) + ' cm', 'salah-hitung']],
      isi: fill(k, 1, ' cm'), bahas: 'Volume kubus = rusuk × rusuk × rusuk. ' + k + ' × ' + k + ' × ' + k + ' = ' + fmt(k * k * k) + ', jadi rusuknya ' + k + ' cm.' });
  }

  function opPerbandingan(r, lv) {
    var p, q;
    do { p = ri(r, 1, 6); q = ri(r, 2, 8); } while (p >= q || gcd(p, q) !== 1);
    var k = lv === 2 ? ri(r, 2, 4) : ri(r, 3, 12), A = p * k, B = q * k, dn = duaNama(r), n1 = dn[0], n2 = dn[1];
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'operasi', level: 1, gen: 'opPerbandingan',
        teks: 'Perbandingan kelereng ' + n1 + ' dan ' + n2 + ' adalah ' + p + ' : ' + q + '. Jumlah kelereng mereka ' + (A + B) + ' butir. Banyak kelereng ' + n2 + ' adalah ...',
        benar: B + ' butir', salah: [[A + ' butir', 'salah-operasi-cerita'], [k + ' butir', 'salah-hitung'], [(B - A) + ' butir', 'salah-operasi-cerita']],
        isi: fill(B, 1, ' butir'), bahas: 'Jumlah bagian = ' + p + ' + ' + q + ' = ' + (p + q) + '. Satu bagian = ' + (A + B) + ' : ' + (p + q) + ' = ' + k + '. Kelereng ' + n2 + ' = ' + q + ' × ' + k + ' = ' + B + ' butir.' });
    }
    if (lv === 2) {
      return mk(r, { mapel: M, materi: 'operasi', level: 2, gen: 'opPerbandingan',
        teks: 'Perbandingan umur ' + n1 + ' dan kakaknya adalah ' + p + ' : ' + q + '. Selisih umur mereka ' + (B - A) + ' tahun. Umur kakak ' + n1 + ' adalah ...',
        benar: B + ' tahun', salah: [[A + ' tahun', 'salah-operasi-cerita'], [(A + B) + ' tahun', 'salah-operasi-cerita'], [((B - A) * q) + ' tahun', 'salah-hitung']],
        isi: fill(B, 1, ' tahun'), bahas: 'Selisih bagian = ' + q + ' − ' + p + ' = ' + (q - p) + '. Satu bagian = ' + (B - A) + ' : ' + (q - p) + ' = ' + k + '. Umur kakak = ' + q + ' × ' + k + ' = ' + B + ' tahun.' });
    }
    return mk(r, { mapel: M, materi: 'operasi', level: 3, gen: 'opPerbandingan',
      teks: 'Perbandingan buku cerita dan buku pelajaran di rak kelas adalah ' + q + ' : ' + p + '. Banyak buku cerita ' + B + ' buah. Jumlah semua buku di rak itu adalah ...',
      benar: (A + B) + ' buah', salah: [[A + ' buah', 'salah-operasi-cerita'], [(B + p + q) + ' buah', 'salah-hitung'], [(B * p) + ' buah', 'salah-hitung']],
      isi: fill(A + B, 1, ' buah'), bahas: 'Satu bagian = ' + B + ' : ' + q + ' = ' + k + '. Buku pelajaran = ' + p + ' × ' + k + ' = ' + A + '. Jumlah = ' + B + ' + ' + A + ' = ' + (A + B) + ' buah.' });
  }

  // ================= KPK DAN FPB =================
  function gcd3(a, b, c) { return gcd(gcd(a, b), c); }
  function lcm3(a, b, c) { return lcm(lcm(a, b), c); }
  function kpkTiga(r, lv) {
    var a, b, c, L, g = 0;
    do { var s = shuffle(r, [2, 3, 4, 5, 6, 8, 9, 10, 12, 15]); a = s[0]; b = s[1]; c = s[2]; L = lcm3(a, b, c); g++; } while (g < 80 && (L > 120 || L === a * b * c || L === Math.max(a, b, c)));
    var benda = pick(r, [['lampu merah, kuning, dan hijau', 'berkedip', 'detik'], ['tiga alarm', 'berbunyi', 'menit'], ['tiga bus', 'berangkat dari terminal', 'menit']]);
    return mk(r, { mapel: M, materi: 'kpk', level: lv, gen: 'kpkTiga',
      teks: 'Ada ' + benda[0] + '. Masing-masing ' + benda[1] + ' setiap ' + a + ', ' + b + ', dan ' + c + ' ' + benda[2] + '. Jika ketiganya ' + benda[1] + ' bersamaan sekarang, ketiganya akan ' + benda[1] + ' bersamaan lagi setelah ... ' + benda[2] + '.',
      benar: String(L), salah: [[String(a * b * c), 'kali-langsung'], [String(gcd3(a, b, c)), 'kpk-fpb-tertukar'], [String(lcm(a, b)), 'salah-hitung'], [String(a + b + c), 'salah-hitung']],
      isi: fill(L, 6), bahas: '"Bersamaan lagi" berarti mencari KPK dari ' + a + ', ' + b + ', dan ' + c + '. Kelipatan persekutuan terkecilnya adalah ' + L + '.' });
  }
  function fpbTiga(r, lv) {
    var gg = pick(r, [4, 6, 8, 12]), m, g = 0;
    do { m = shuffle(r, [2, 3, 4, 5, 6, 7]).slice(0, 3).sort(function (x, y) { return x - y; }); g++; } while (g < 50 && (gcd3(m[0], m[1], m[2]) !== 1 || gg * m[2] > 96));
    var A = gg * m[0], B = gg * m[1], C = gg * m[2];
    if (lv === 3) {
      return mk(r, { mapel: M, materi: 'kpk', level: 3, gen: 'fpbTiga',
        teks: 'Panitia mempunyai ' + A + ' botol air, ' + B + ' roti, dan ' + C + ' pisang. Semua dimasukkan ke kantong dengan isi yang sama banyak untuk setiap jenis, dan dibuat kantong sebanyak-banyaknya. Setiap kantong berisi ... roti.',
        benar: String(m[1]), salah: [[String(gg), 'salah-operasi-cerita'], [String(m[0]), 'salah-hitung'], [String(B / 2), 'salah-hitung'], [String(lcm3(A, B, C) / B), 'kpk-fpb-tertukar']],
        isi: fill(m[1], 1), bahas: 'Banyak kantong terbanyak = FPB dari ' + A + ', ' + B + ', ' + C + ' = ' + gg + '. Setiap kantong berisi ' + B + ' : ' + gg + ' = ' + m[1] + ' roti.' });
    }
    return mk(r, { mapel: M, materi: 'kpk', level: lv, gen: 'fpbTiga',
      teks: 'Bu guru mempunyai ' + A + ' pensil, ' + B + ' buku, dan ' + C + ' penghapus. Semua akan dibagikan kepada beberapa kelompok dengan jumlah tiap jenis sama banyak. Banyak kelompok paling banyak adalah ...',
      benar: gg + ' kelompok', salah: [[lcm3(A, B, C) + ' kelompok', 'kpk-fpb-tertukar'], [(gg / 2) + ' kelompok', 'salah-hitung'], [gcd(A, B) === gg ? (gg * 2) + ' kelompok' : gcd(A, B) + ' kelompok', 'salah-hitung']],
      isi: fill(gg, 1, ' kelompok'), bahas: '"Dibagi sama banyak" dan "paling banyak" berarti FPB. FPB dari ' + A + ', ' + B + ', dan ' + C + ' adalah ' + gg + '.' });
  }
  function kpkTanggal(r, lv) {
    var a, b, L, g = 0;
    do { a = pick(r, [3, 4, 5, 6, 8, 10]); b = pick(r, [4, 6, 9, 10, 12, 15]); L = lcm(a, b); g++; } while (g < 80 && (a === b || L > 24 || L === Math.max(a, b)));
    var s = ri(r, 1, 31 - L), bln = pick(r, ['Januari', 'Maret', 'Mei', 'Juli', 'Agustus', 'Oktober', 'Desember']), dn = duaNama(r), n1 = dn[0], n2 = dn[1];
    var tgl = function (d) { return d <= 31 ? 'tanggal ' + d + ' ' + bln : null; };
    return mk(r, { mapel: M, materi: 'kpk', level: lv, gen: 'kpkTanggal',
      teks: n1 + ' berenang setiap ' + a + ' hari sekali, sedangkan ' + n2 + ' setiap ' + b + ' hari sekali. Mereka berenang bersama pada tanggal ' + s + ' ' + bln + '. Mereka akan berenang bersama lagi pada ...',
      benar: tgl(s + L), salah: [[tgl(s + a * b), 'kali-langsung'], [tgl(s + gcd(a, b)), 'kpk-fpb-tertukar'], [tgl(L), 'salah-hitung'], [tgl(s + L + 1), 'salah-hitung']],
      isi: function (r2) { var d = s + L + ri(r2, -3, 3); return [d >= 1 && d <= 31 && d !== s + L ? tgl(d) : tgl(s + L - 2), 'salah-hitung']; },
      bahas: 'KPK dari ' + a + ' dan ' + b + ' adalah ' + L + '. Bersama lagi ' + L + ' hari setelah tanggal ' + s + ', yaitu tanggal ' + s + ' + ' + L + ' = ' + (s + L) + ' ' + bln + '.' });
  }
  var PRIMA = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61];
  var KOMPOSIT = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 57, 63, 91];
  function kpkBs(r, lv) {
    var pool = [], x, y, L, F;
    do { x = pick(r, [4, 6, 8, 9, 10, 12, 15, 18]); y = pick(r, [6, 8, 10, 12, 14, 16, 20, 24]); } while (x === y);
    L = lcm(x, y); F = gcd(x, y);
    var benarK = r() < 0.5; pool.push({ t: 'KPK dari ' + x + ' dan ' + y + ' adalah ' + (benarK ? L : x * y === L ? L + F : x * y) + '.', ok: benarK, lab: 'kali-langsung' });
    var benarF = r() < 0.5; pool.push({ t: 'FPB dari ' + x + ' dan ' + y + ' adalah ' + (benarF ? F : L) + '.', ok: benarF, lab: 'kpk-fpb-tertukar' });
    var pr = r() < 0.5, nb = pr ? pick(r, PRIMA) : pick(r, KOMPOSIT);
    pool.push({ t: nb + ' adalah bilangan prima.', ok: pr, lab: 'faktor-kelipatan' });
    var kk = pick(r, [3, 4, 6, 7, 8]), kel = r() < 0.5, nn = kel ? kk * ri(r, 4, 12) : kk * ri(r, 4, 12) + ri(r, 1, kk - 1);
    pool.push({ t: nn + ' adalah kelipatan ' + kk + '.', ok: kel, lab: 'faktor-kelipatan' });
    var fk = pick(r, [24, 36, 40, 48, 60]), ff = pick(r, [5, 7, 9, 12, 16]);
    pool.push({ t: ff + ' adalah faktor dari ' + fk + '.', ok: fk % ff === 0, lab: 'faktor-kelipatan' });
    var pn = shuffle(r, pool).slice(0, 4);
    return mkBs(r, { mapel: M, materi: 'kpk', level: lv, gen: 'kpkBs', teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: 'KPK ' + x + ' dan ' + y + ' = ' + L + ', FPB = ' + F + '. Bilangan prima hanya punya 2 faktor: 1 dan dirinya sendiri. ' + pn.filter(function (s) { return !s.ok; }).map(function (s) { return '"' + s.t + '" salah.'; }).join(' ') });
  }
  function primaPgk(r, lv) {
    var pr = shuffle(r, PRIMA).slice(0, ri(r, 2, 3)), ko = shuffle(r, KOMPOSIT).slice(0, lv >= 2 ? 3 : 2);
    var opsi = pr.map(function (p) { return { t: String(p), ok: true }; }).concat(ko.map(function (k) { return { t: String(k), ok: false, lab: 'faktor-kelipatan' }; }));
    var urai = ko.map(function (k) { for (var i = 3; i < k; i++) if (k % i === 0) return k + ' = ' + i + ' × ' + (k / i); return ''; }).join(', ');
    return mkPgk(r, { mapel: M, materi: 'kpk', level: lv, gen: 'primaPgk', teks: 'Pilih <b>semua</b> bilangan prima di bawah ini. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Bilangan prima: ' + pr.sort(function (a, b) { return a - b; }).join(', ') + '. Yang lain bukan prima karena bisa dibagi bilangan lain: ' + urai + '.' });
  }

  // ================= GEOMETRI =================
  function svgL(W, H, w, h) {
    var s = 180 / Math.max(W, H), X = function (v) { return 30 + v * s; }, Y = function (v) { return 15 + v * s; };
    var pts = [[0, 0], [W - w, 0], [W - w, h], [W, h], [W, H], [0, H]].map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ');
    return '<svg viewBox="0 0 ' + (X(W) + 40) + ' ' + (Y(H) + 30) + '" class="grafik" role="img" aria-label="Bangun huruf L"><polygon points="' + pts + '" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' +
      '<text x="' + X(W / 2) + '" y="' + (Y(H) + 18) + '" text-anchor="middle" class="gt">' + W + ' m</text>' +
      '<text x="' + (X(0) - 6) + '" y="' + Y(H / 2) + '" text-anchor="end" class="gt">' + H + ' m</text>' +
      '<text x="' + X((W - w) / 2) + '" y="' + (Y(0) - 3) + '" text-anchor="middle" class="gt">' + (W - w) + ' m</text>' +
      '<text x="' + (X(W) + 6) + '" y="' + Y((H + h) / 2) + '" class="gt">' + (H - h) + ' m</text></svg>';
  }
  function geoGabungan(r, lv) {
    var W = ri(r, 8, 16), H = ri(r, 6, 12), w = ri(r, 2, W - 4), h = ri(r, 2, H - 3), luas = W * H - w * h, kel = 2 * (W + H);
    var gb = svgL(W, H, w, h);
    if (lv === 3) {
      return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoGabungan', teks: gb + '<br>Gambar di atas adalah denah taman berbentuk huruf L. Taman itu akan dipagari di sekelilingnya. Panjang pagar yang diperlukan adalah ...',
        benar: kel + ' m', salah: [[luas + ' m', 'keliling-luas'], [(kel - 2 * w) + ' m', 'bangun-gabungan'], [(W + H + (W - w) + (H - h)) + ' m', 'bangun-gabungan']],
        isi: fill(kel, 2, ' m', 'bangun-gabungan'),
        bahas: 'Sisi yang tidak ditulis: ' + W + ' − ' + (W - w) + ' = ' + w + ' m dan ' + H + ' − ' + (H - h) + ' = ' + h + ' m. Keliling = ' + W + ' + ' + H + ' + ' + (W - w) + ' + ' + h + ' + ' + w + ' + ' + (H - h) + ' = ' + kel + ' m.' });
    }
    return mk(r, { mapel: M, materi: 'geometri', level: lv, gen: 'geoGabungan', teks: gb + '<br>Gambar di atas adalah denah lantai berbentuk huruf L. Luas lantai tersebut adalah ...',
      benar: luas + ' m²', salah: [[(W * H) + ' m²', 'bangun-gabungan'], [(W * H + w * h) + ' m²', 'bangun-gabungan'], [kel + ' m²', 'keliling-luas'], [((W - w) * H) + ' m²', 'bangun-gabungan']],
      isi: fill(luas, 2, ' m²', 'bangun-gabungan'),
      bahas: 'Bayangkan persegi panjang utuh ' + W + ' × ' + H + ' = ' + (W * H) + ' m². Bagian pojok yang terpotong berukuran ' + w + ' × ' + h + ' = ' + (w * h) + ' m² (' + w + ' = ' + W + ' − ' + (W - w) + ', ' + h + ' = ' + H + ' − ' + (H - h) + '). Luas = ' + (W * H) + ' − ' + (w * h) + ' = ' + luas + ' m².' });
  }
  function geoTrapesium(r, lv) {
    if (lv === 1) {
      var a = ri(r, 6, 20), t = ri(r, 4, 12), sm = t + ri(r, 1, 4);
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoTrapesium', teks: 'Sebuah jajargenjang mempunyai alas ' + a + ' cm, tinggi ' + t + ' cm, dan sisi miring ' + sm + ' cm. Luas jajargenjang itu adalah ...' + TKA.gb.jajargenjang(a, t, 'cm'),
        benar: (a * t) + ' cm²', salah: [[(a * t / 2) + ' cm²', 'lupa-setengah'], [(a * sm) + ' cm²', 'salah-hitung'], [(2 * (a + sm)) + ' cm²', 'keliling-luas']],
        isi: fill(a * t, 4, ' cm²'), bahas: 'Luas jajargenjang = alas × tinggi = ' + a + ' × ' + t + ' = ' + (a * t) + ' cm². Sisi miring tidak dipakai karena bukan tinggi.' });
    }
    if (lv === 2) {
      var A, B, T;
      do { A = ri(r, 6, 20); B = ri(r, 4, A - 2); T = ri(r, 4, 12); } while ((A + B) * T % 2);
      var L = (A + B) * T / 2;
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoTrapesium', teks: 'Sebuah trapesium mempunyai sisi sejajar ' + A + ' cm dan ' + B + ' cm, serta tinggi ' + T + ' cm. Luas trapesium itu adalah ...' + TKA.gb.trapesium(A, B, T, 'cm'),
        benar: L + ' cm²', salah: [[((A + B) * T) + ' cm²', 'lupa-setengah'], [(A * B * T / 2) + ' cm²', 'salah-hitung'], [(A * T) + ' cm²', 'salah-hitung']],
        isi: fill(L, 4, ' cm²'), bahas: 'Luas trapesium = (jumlah sisi sejajar) × tinggi : 2 = (' + A + ' + ' + B + ') × ' + T + ' : 2 = ' + L + ' cm².' });
    }
    var d1, d2;
    do { d1 = ri(r, 6, 24); d2 = ri(r, 6, 30); } while (d1 * d2 % 2 || d1 === d2);
    var nama = pick(r, ['layang-layang', 'belah ketupat']);
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoTrapesium', teks: 'Sebuah ' + nama + ' mempunyai diagonal ' + d1 + ' cm dan ' + d2 + ' cm. Luasnya adalah ...',
      benar: (d1 * d2 / 2) + ' cm²', salah: [[(d1 * d2) + ' cm²', 'lupa-setengah'], [(2 * (d1 + d2)) + ' cm²', 'keliling-luas'], [((d1 + d2) / 2 * 2) + ' cm²', 'salah-hitung']],
      isi: fill(d1 * d2 / 2, 4, ' cm²'), bahas: 'Luas ' + nama + ' = diagonal 1 × diagonal 2 : 2 = ' + d1 + ' × ' + d2 + ' : 2 = ' + (d1 * d2 / 2) + ' cm².' });
  }
  function geoRoda(r, lv) {
    var d = pick(r, [14, 21, 28, 35, 42, 49, 56, 63, 70]), kel = 22 * d / 7;
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoRoda', teks: 'Sebuah roda sepeda berdiameter ' + d + ' cm. Keliling roda itu adalah ... (gunakan π = ' + fr(22, 7) + ')',
        benar: fmt(kel) + ' cm', salah: [[fmt(kel / 2) + ' cm', 'lingkaran-rumus'], [fmt(22 * d * d / 28) + ' cm', 'lingkaran-rumus'], [fmt(kel * 2) + ' cm', 'lingkaran-rumus']],
        isi: fill(kel, 11, ' cm'), bahas: 'Keliling = π × d = ' + fr(22, 7) + ' × ' + d + ' = ' + fmt(kel) + ' cm.' });
    }
    var n = pick(r, [10, 20, 25, 50, 100, 200]), jarakCm = kel * n;
    if (lv === 2) {
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoRoda', teks: 'Roda sepeda berdiameter ' + d + ' cm berputar sebanyak ' + n + ' kali. Jarak yang ditempuh sepeda adalah ... (gunakan π = ' + fr(22, 7) + ')',
        benar: fmt(jarakCm / 100) + ' m', salah: [[fmt(jarakCm / 200) + ' m', 'lingkaran-rumus'], [fmt(jarakCm / 10) + ' m', 'konversi-satuan'], [fmt(jarakCm) + ' m', 'konversi-satuan']],
        isi: fill(jarakCm / 100, 2, ' m'), bahas: 'Satu putaran = keliling = ' + fr(22, 7) + ' × ' + d + ' = ' + fmt(kel) + ' cm. ' + n + ' putaran = ' + fmt(jarakCm) + ' cm = ' + fmt(jarakCm / 100) + ' m.' });
    }
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoRoda', teks: 'Sebuah roda berdiameter ' + d + ' cm menggelinding sejauh ' + fmt(jarakCm / 100) + ' m. Banyak putaran roda itu adalah ... (gunakan π = ' + fr(22, 7) + ')',
      benar: n + ' kali', salah: [[(n * 2) + ' kali', 'lingkaran-rumus'], [fmt(n / 10) + ' kali', 'konversi-satuan'], [fmt(n * 10) + ' kali', 'konversi-satuan']],
      isi: fill(n, 5, ' kali'), bahas: 'Keliling roda = ' + fmt(kel) + ' cm. Jarak = ' + fmt(jarakCm / 100) + ' m = ' + fmt(jarakCm) + ' cm. Banyak putaran = ' + fmt(jarakCm) + ' : ' + fmt(kel) + ' = ' + n + ' kali.' });
  }
  function geoKubusSatuan(r, lv) {
    if (lv === 1) {
      var p = ri(r, 3, 6), l = ri(r, 2, 5), t = ri(r, 2, 4), V = p * l * t;
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoKubusSatuan', teks: 'Sebuah balok disusun dari kubus-kubus kecil. Panjangnya ' + p + ' kubus, lebarnya ' + l + ' kubus, dan tingginya ' + t + ' kubus. Banyak kubus kecil yang diperlukan adalah ...',
        benar: V + ' kubus', salah: [[(p + l + t) + ' kubus', 'volume-salah'], [(p * l) + ' kubus', 'volume-salah'], [(2 * (p * l + p * t + l * t)) + ' kubus', 'volume-salah']],
        isi: fill(V, 2, ' kubus'), bahas: 'Banyak kubus = panjang × lebar × tinggi = ' + p + ' × ' + l + ' × ' + t + ' = ' + V + ' kubus.' });
    }
    if (lv === 2) {
      var s = ri(r, 3, 6), tb = ri(r, 1, s - 1), ada = s * s * tb;
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoKubusSatuan', teks: 'Dina sudah menyusun ' + ada + ' kubus kecil menjadi balok berukuran ' + s + ' × ' + s + ' × ' + tb + '. Ia ingin membuat kubus besar dengan rusuk ' + s + ' kubus kecil. Banyak kubus kecil yang masih diperlukan adalah ...',
        benar: (s * s * s - ada) + ' kubus', salah: [[(s * s * s) + ' kubus', 'volume-salah'], [(s * s * (s - tb) + s) + ' kubus', 'salah-hitung'], [((s - tb) * s) + ' kubus', 'volume-salah']],
        isi: fill(s * s * s - ada, 3, ' kubus'), bahas: 'Kubus besar perlu ' + s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' kubus kecil. Sudah ada ' + ada + ', jadi kurang ' + (s * s * s) + ' − ' + ada + ' = ' + (s * s * s - ada) + '.' });
    }
    var k = pick(r, [5, 10]), a = ri(r, 2, 6) * k, b = ri(r, 2, 5) * k, c = ri(r, 1, 4) * k, n = (a / k) * (b / k) * (c / k);
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoKubusSatuan', teks: 'Sebuah kardus berukuran ' + a + ' cm × ' + b + ' cm × ' + c + ' cm akan diisi penuh dengan kotak kubus berusuk ' + k + ' cm. Banyak kotak kubus yang dapat dimasukkan adalah ...',
      benar: n + ' kotak', salah: [[fmt(a * b * c / k) + ' kotak', 'volume-salah'], [((a + b + c) / k) + ' kotak', 'volume-salah'], [(n * 2) + ' kotak', 'salah-hitung']],
      isi: fill(n, 2, ' kotak'), bahas: 'Sepanjang ' + a + ' cm muat ' + (a / k) + ' kotak, lebar ' + b + ' cm muat ' + (b / k) + ', tinggi ' + c + ' cm muat ' + (c / k) + '. Banyak kotak = ' + (a / k) + ' × ' + (b / k) + ' × ' + (c / k) + ' = ' + n + '.' });
  }
  function geoPermukaan(r, lv) {
    if (lv === 1) {
      var s = ri(r, 3, 15);
      return mk(r, { mapel: M, materi: 'geometri', level: 1, gen: 'geoPermukaan', teks: 'Luas permukaan kubus dengan panjang rusuk ' + s + ' cm adalah ...' + TKA.gb.kubus(s, 'cm'),
        benar: fmt(6 * s * s) + ' cm²', salah: [[fmt(s * s * s) + ' cm²', 'volume-salah'], [fmt(4 * s * s) + ' cm²', 'salah-hitung'], [(6 * s) + ' cm²', 'salah-hitung']],
        isi: fill(6 * s * s, 6, ' cm²'), bahas: 'Kubus punya 6 sisi berbentuk persegi. Luas permukaan = 6 × ' + s + ' × ' + s + ' = ' + fmt(6 * s * s) + ' cm².' });
    }
    var p = ri(r, 6, 20), l = ri(r, 3, p - 1), t = ri(r, 2, 12), full = 2 * (p * l + p * t + l * t);
    if (lv === 2) {
      return mk(r, { mapel: M, materi: 'geometri', level: 2, gen: 'geoPermukaan', teks: 'Luas permukaan balok berukuran ' + p + ' cm × ' + l + ' cm × ' + t + ' cm adalah ...' + TKA.gb.balok(p, l, t, 'cm'),
        benar: fmt(full) + ' cm²', salah: [[fmt(p * l * t) + ' cm²', 'volume-salah'], [fmt(full / 2) + ' cm²', 'salah-hitung'], [fmt(2 * p * l + p * t + l * t) + ' cm²', 'salah-hitung']],
        isi: fill(full, 4, ' cm²'), bahas: 'Luas permukaan balok = 2 × (p×l + p×t + l×t) = 2 × (' + (p * l) + ' + ' + (p * t) + ' + ' + (l * t) + ') = ' + fmt(full) + ' cm².' });
    }
    var tanpa = p * l + 2 * p * t + 2 * l * t;
    return mk(r, { mapel: M, materi: 'geometri', level: 3, gen: 'geoPermukaan', teks: 'Sebuah kotak pensil berbentuk balok <b>tanpa tutup</b> berukuran panjang ' + p + ' cm, lebar ' + l + ' cm, dan tinggi ' + t + ' cm. Luas karton yang diperlukan untuk membuatnya adalah ...',
      benar: fmt(tanpa) + ' cm²', salah: [[fmt(full) + ' cm²', 'salah-hitung'], [fmt(p * l * t) + ' cm²', 'volume-salah'], [fmt(full - 2 * p * l) + ' cm²', 'salah-hitung']],
      isi: fill(tanpa, 4, ' cm²'), bahas: 'Tanpa tutup berarti hanya ada 1 sisi alas. Alas ' + p + '×' + l + ' = ' + (p * l) + ', 2 sisi depan-belakang = 2 × ' + (p * t) + ' = ' + (2 * p * t) + ', 2 sisi kiri-kanan = 2 × ' + (l * t) + ' = ' + (2 * l * t) + '. Jumlah = ' + fmt(tanpa) + ' cm².' });
  }

  // ================= PENGUKURAN =================
  function ukDebit(r, lv) {
    var debit = ri(r, 3, 15), t = ri(r, 4, 20), V = debit * t;
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukDebit', teks: 'Sebuah keran mengalirkan ' + V + ' liter air dalam waktu ' + t + ' menit. Debit air keran itu adalah ...',
        benar: debit + ' liter/menit', salah: [[(V * t) + ' liter/menit', 'kecepatan-rumus'], [(V - t) + ' liter/menit', 'kecepatan-rumus'], [(debit + 2) + ' liter/menit', 'salah-hitung']],
        isi: fill(debit, 1, ' liter/menit'), bahas: 'Debit = volume : waktu = ' + V + ' : ' + t + ' = ' + debit + ' liter/menit.' });
    }
    if (lv === 2) {
      return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukDebit', teks: 'Bak mandi berisi ' + V + ' liter air jika penuh. Bak itu diisi dengan keran yang debitnya ' + debit + ' liter/menit. Waktu untuk mengisi bak sampai penuh adalah ...',
        benar: t + ' menit', salah: [[(V * debit) + ' menit', 'kecepatan-rumus'], [(V - debit) + ' menit', 'kecepatan-rumus'], [(t + 2) + ' menit', 'salah-hitung']],
        isi: fill(t, 1, ' menit'), bahas: 'Waktu = volume : debit = ' + V + ' : ' + debit + ' = ' + t + ' menit.' });
    }
    var dd = ri(r, 2, 6), mnt = ri(r, 2, 10), tot = dd * 60 * mnt;
    return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukDebit', teks: 'Pompa air mengalirkan air dengan debit ' + dd + ' liter/detik. Banyak air yang dialirkan selama ' + mnt + ' menit adalah ...',
      benar: fmt(tot) + ' liter', salah: [[(dd * mnt) + ' liter', 'konversi-satuan'], [fmt(dd * 100 * mnt) + ' liter', 'konversi-satuan'], [fmt(tot / 60) + ' liter', 'konversi-satuan']],
      isi: fill(tot, 60, ' liter'), bahas: mnt + ' menit = ' + mnt + ' × 60 = ' + (mnt * 60) + ' detik. Volume = debit × waktu = ' + dd + ' × ' + (mnt * 60) + ' = ' + fmt(tot) + ' liter.' });
  }
  function ukBerat(r, lv) {
    if (lv === 1) {
      var kg = ri(r, 1, 6), ons = ri(r, 2, 9), gr = kg * 1000 + ons * 100;
      return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukBerat', teks: kg + ' kg + ' + ons + ' ons = ... gram',
        benar: fmt(gr), salah: [[fmt(kg * 1000 + ons * 10), 'konversi-satuan'], [fmt(kg * 100 + ons * 100), 'konversi-satuan'], [fmt(kg * 1000 + ons), 'konversi-satuan']],
        isi: fill(gr, 100), bahas: kg + ' kg = ' + fmt(kg * 1000) + ' gram dan 1 ons = 100 gram, jadi ' + ons + ' ons = ' + (ons * 100) + ' gram. Jumlah = ' + fmt(gr) + ' gram.' });
    }
    if (lv === 2) {
      var kw = ri(r, 2, 9), k = ri(r, 11, 95);
      return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukBerat', teks: kw + ' kuintal + ' + k + ' kg = ... kg',
        benar: fmt(kw * 100 + k), salah: [[fmt(kw * 1000 + k), 'konversi-satuan'], [fmt(kw * 10 + k), 'konversi-satuan'], [fmt(kw + k), 'konversi-satuan']],
        isi: fill(kw * 100 + k, 10), bahas: '1 kuintal = 100 kg, jadi ' + kw + ' kuintal = ' + (kw * 100) + ' kg. ' + (kw * 100) + ' + ' + k + ' = ' + (kw * 100 + k) + ' kg.' });
    }
    var tonX10 = ri(r, 12, 40), kwJual = ri(r, 3, Math.floor(tonX10 * 10 / 10) - 1), sisa = tonX10 * 100 - kwJual * 100;
    if (sisa <= 0) { kwJual = 3; sisa = tonX10 * 100 - 300; }
    return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukBerat', teks: 'Pak Tani memanen ' + fmt(tonX10 / 10) + ' ton gabah. Sebanyak ' + kwJual + ' kuintal dijual ke pasar. Sisa gabah Pak Tani adalah ...',
      benar: fmt(sisa) + ' kg', salah: [[fmt(tonX10 * 100 - kwJual) + ' kg', 'konversi-satuan'], [fmt(sisa / 10) + ' kg', 'konversi-satuan'], [fmt(tonX10 * 100 - kwJual * 10) + ' kg', 'konversi-satuan']],
      isi: fill(sisa, 100, ' kg'), bahas: '1 ton = 1.000 kg, jadi ' + fmt(tonX10 / 10) + ' ton = ' + fmt(tonX10 * 100) + ' kg. ' + kwJual + ' kuintal = ' + fmt(kwJual * 100) + ' kg. Sisa = ' + fmt(tonX10 * 100) + ' − ' + fmt(kwJual * 100) + ' = ' + fmt(sisa) + ' kg.' });
  }
  var HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  var BULAN = [['Januari', 31], ['Maret', 31], ['April', 30], ['Mei', 31], ['Juni', 30], ['Juli', 31], ['Agustus', 31], ['September', 30], ['Oktober', 31], ['November', 30]];
  function ukHari(r, lv) {
    var h0 = ri(r, 0, 6), n, teks, bahas;
    if (lv === 3) {
      var bi = ri(r, 0, BULAN.length - 2), b1 = BULAN[bi], b2 = BULAN[bi + 1];
      if (b1[0] === 'Januari') { b2 = ['Februari', 28]; }
      var t1 = ri(r, b1[1] - 9, b1[1] - 1), t2 = ri(r, 2, 12);
      n = b1[1] - t1 + t2;
      teks = 'Tanggal ' + t1 + ' ' + b1[0] + ' jatuh pada hari ' + HARI[h0] + '. Tanggal ' + t2 + ' ' + b2[0] + ' pada tahun yang sama jatuh pada hari ...';
      bahas = b1[0] + ' ada ' + b1[1] + ' hari. Dari tanggal ' + t1 + ' ' + b1[0] + ' ke ' + t2 + ' ' + b2[0] + ' = (' + b1[1] + ' − ' + t1 + ') + ' + t2 + ' = ' + n + ' hari. ' + n + ' : 7 = ' + Math.floor(n / 7) + ' sisa ' + (n % 7) + '. Maju ' + (n % 7) + ' hari dari ' + HARI[h0] + ' adalah ' + HARI[(h0 + n) % 7] + '.';
      var salah30 = b1[1] === 31 ? HARI[(h0 + n - 1) % 7] : HARI[(h0 + n + 1) % 7];
      return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukHari', teks: teks, benar: HARI[(h0 + n) % 7],
        salah: [[salah30, 'salah-hitung'], [HARI[(h0 + n + 1) % 7], 'salah-hitung'], [HARI[(h0 + t2 - t1 + 70) % 7], 'salah-hitung']],
        isi: function (r2) { return [HARI[(h0 + n + ri(r2, 2, 5)) % 7], 'salah-hitung']; }, bahas: bahas });
    }
    n = lv === 1 ? ri(r, 8, 20) : ri(r, 30, 100);
    if (n % 7 === 0) n++;
    return mk(r, { mapel: M, materi: 'ukur', level: lv, gen: 'ukHari', teks: 'Hari ini hari ' + HARI[h0] + '. ' + n + ' hari lagi adalah hari ...',
      benar: HARI[(h0 + n) % 7], salah: [[HARI[(h0 + n - 1) % 7], 'salah-hitung'], [HARI[(h0 + n + 1) % 7], 'salah-hitung'], [HARI[(h0 + n % 10) % 7], 'salah-hitung']],
      isi: function (r2) { return [HARI[(h0 + n + ri(r2, 2, 5)) % 7], 'salah-hitung']; },
      bahas: 'Setiap 7 hari, harinya berulang. ' + n + ' : 7 = ' + Math.floor(n / 7) + ' sisa ' + (n % 7) + '. Maju ' + (n % 7) + ' hari dari ' + HARI[h0] + ' adalah ' + HARI[(h0 + n) % 7] + '.' });
  }
  function ukSkala(r, lv) {
    var S = pick(r, [100000, 200000, 250000, 300000, 400000, 500000, 1000000]), cm = ri(r, 2, 12), km = cm * S / 100000;
    var sk = '1 : ' + fmt(S);
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukSkala', teks: 'Jarak kota A ke kota B pada peta dengan skala ' + sk + ' adalah ' + cm + ' cm. Jarak sebenarnya adalah ...',
        benar: fmt(km) + ' km', salah: [[fmt(km * 10) + ' km', 'konversi-satuan'], [fmt(km / 10) + ' km', 'konversi-satuan'], [fmt(km * 100) + ' km', 'konversi-satuan']],
        isi: fill(km, 1, ' km'), bahas: 'Jarak sebenarnya = ' + cm + ' × ' + fmt(S) + ' = ' + fmt(cm * S) + ' cm. 1 km = 100.000 cm, jadi ' + fmt(cm * S) + ' cm = ' + fmt(km) + ' km.' });
    }
    if (lv === 2) {
      return mk(r, { mapel: M, materi: 'ukur', level: 2, gen: 'ukSkala', teks: 'Jarak sebenarnya dua desa adalah ' + fmt(km) + ' km. Jika digambar pada peta berskala ' + sk + ', jaraknya pada peta adalah ...',
        benar: cm + ' cm', salah: [[fmt(cm * 10) + ' cm', 'konversi-satuan'], [fmt(cm / 10) + ' cm', 'konversi-satuan'], [fmt(km * S / 100000 === cm ? cm + 2 : cm + 1) + ' cm', 'salah-hitung']],
        isi: fill(cm, 1, ' cm'), bahas: fmt(km) + ' km = ' + fmt(km * 100000) + ' cm. Jarak pada peta = ' + fmt(km * 100000) + ' : ' + fmt(S) + ' = ' + cm + ' cm.' });
    }
    return mk(r, { mapel: M, materi: 'ukur', level: 3, gen: 'ukSkala', teks: 'Jarak sebenarnya ' + fmt(km) + ' km digambar pada peta sepanjang ' + cm + ' cm. Skala peta tersebut adalah ...',
      benar: sk, salah: [['1 : ' + fmt(S / 10), 'konversi-satuan'], ['1 : ' + fmt(S * 10), 'konversi-satuan'], ['1 : ' + fmt(S / 100), 'konversi-satuan']],
      bahas: fmt(km) + ' km = ' + fmt(km * 100000) + ' cm. Skala = jarak peta : jarak sebenarnya = ' + cm + ' : ' + fmt(km * 100000) + ' = ' + sk + '.' });
  }
  function ukTiba(r, lv) {
    var v = pick(r, [40, 50, 60, 80]), tj = pick(r, [1.5, 2, 2.5, 1.25, 0.75, 3, 1.75]), D = v * tj;
    if (D % 1) { tj = 2.5; D = v * tj; }
    var menit = tj * 60, dep = ri(r, 6, 14) * 60 + pick(r, [0, 10, 15, 20, 30, 40, 45]);
    var salahMenit = Math.floor(tj) * 60 + Math.round((tj % 1) * 100);
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'ukur', level: 1, gen: 'ukTiba', teks: 'Sebuah bus menempuh jarak ' + D + ' km dengan kecepatan rata-rata ' + v + ' km/jam. Lama perjalanan bus adalah ...',
        benar: lama(menit), salah: [[lama(salahMenit), 'waktu-desimal'], [lama(D * v > 600 ? menit + 30 : D * v), 'kecepatan-rumus'], [lama(menit + 15), 'salah-hitung']],
        isi: function (r2) { return [lama(menit + ri(r2, 1, 4) * 10), 'salah-hitung']; },
        bahas: 'Waktu = jarak : kecepatan = ' + D + ' : ' + v + ' = ' + fmt(tj) + ' jam = ' + lama(menit) + '.' });
    }
    return mk(r, { mapel: M, materi: 'ukur', level: lv, gen: 'ukTiba', teks: 'Ayah berangkat dari rumah pukul ' + jamStr(dep) + ' dengan mobil. Jarak ke kota tujuan ' + D + ' km dan kecepatan rata-rata mobil ' + v + ' km/jam. Ayah tiba di kota tujuan pukul ...',
      benar: jamStr(dep + menit), salah: [[jamStr(dep + salahMenit), 'waktu-desimal'], [jamStr(dep + menit + 60), 'salah-hitung'], [jamStr(dep + menit - 30), 'salah-hitung']],
      isi: function (r2) { return [jamStr(dep + menit + ri(r2, 1, 5) * 10), 'salah-hitung']; },
      bahas: 'Lama perjalanan = ' + D + ' : ' + v + ' = ' + fmt(tj) + ' jam' + (tj % 1 ? ' = ' + lama(menit) : '') + '. ' + jamStr(dep) + ' + ' + lama(menit) + ' = ' + jamStr(dep + menit) + '.' });
  }

  // ================= DATA =================
  function datMedian(r, lv) {
    var nm = pick(r, NAMA), xs = [], n = lv === 3 ? 8 : 7;
    if (lv === 1) {
      var vals = shuffle(r, [5, 6, 7, 8, 9, 10]).slice(0, 4), mo = vals[0], data = [mo, mo, mo, vals[1], vals[1], vals[2], vals[3], vals[2] === mo ? vals[3] : vals[3]];
      data = shuffle(r, data.slice(0, 7));
      var cnt = {}; data.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; });
      var modus = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; })[0];
      var ties = Object.keys(cnt).filter(function (k) { return cnt[k] === cnt[modus]; }).length;
      if (ties > 1) { data[0] = +modus; data[1] = +modus; cnt = {}; data.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; }); modus = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; })[0]; }
      var maxV = Math.max.apply(null, data), mean = sum(data) / data.length;
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datMedian', teks: 'Data nilai ulangan beberapa murid: ' + data.join(', ') + '. Modus data tersebut adalah ...',
        benar: String(modus), salah: [[String(maxV), 'baca-data'], [String(cnt[modus]), 'baca-data'], [fmt(Math.round(mean * 10) / 10), 'rata-rata']],
        isi: function (r2) { return [String(pick(r2, data)), 'baca-data']; },
        bahas: 'Modus adalah data yang paling sering muncul. Nilai ' + modus + ' muncul ' + cnt[modus] + ' kali, paling banyak.' });
    }
    while (xs.length < n) { var v = ri(r, 128, 158); if (xs.indexOf(v) < 0) xs.push(v); }
    var s = xs.slice().sort(function (a, b) { return a - b; });
    var med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
    var tengahAcak = n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2;
    return mk(r, { mapel: M, materi: 'data', level: lv, gen: 'datMedian', teks: 'Tinggi badan (cm) ' + n + ' murid: ' + xs.join(', ') + '. Median data tersebut adalah ...',
      benar: fmt(med), salah: [[fmt(tengahAcak), 'baca-data'], [fmt(Math.round(sum(xs) / n * 10) / 10), 'rata-rata'], [fmt(n % 2 ? s[(n + 1) / 2] : s[n / 2]), 'salah-hitung']],
      isi: function (r2) { return [fmt(pick(r2, s)), 'baca-data']; },
      bahas: 'Urutkan dulu: ' + s.join(', ') + '. ' + (n % 2 ? 'Data di tengah (ke-' + ((n + 1) / 2) + ') adalah ' + med + '.' : 'Jumlah data genap, jadi median = (' + s[n / 2 - 1] + ' + ' + s[n / 2] + ') : 2 = ' + fmt(med) + '.') });
  }
  var WARNA_DIAGRAM = ['#14b8a6', '#6366f1', '#f97316', '#eab308', '#ec4899'];
  function svgPie(label, pct, sembunyi) {
    var cx = 90, cy = 90, R = 80, a = -Math.PI / 2, s = '<svg viewBox="0 0 330 180" class="grafik" role="img" aria-label="Diagram lingkaran">';
    pct.forEach(function (p, i) {
      var b = a + p / 100 * 2 * Math.PI, x1 = cx + R * Math.cos(a), y1 = cy + R * Math.sin(a), x2 = cx + R * Math.cos(b), y2 = cy + R * Math.sin(b);
      s += '<path d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + R + ',' + R + ' 0 ' + (p > 50 ? 1 : 0) + ' 1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + WARNA_DIAGRAM[i] + '" stroke="#fff" stroke-width="2"/>';
      a = b;
    });
    label.forEach(function (l, i) { s += '<rect x="190" y="' + (30 + i * 28) + '" width="14" height="14" fill="' + WARNA_DIAGRAM[i] + '"/><text x="210" y="' + (42 + i * 28) + '" class="gt">' + l + ' ' + (i === sembunyi ? '?' : pct[i] + '%') + '</text>'; });
    return s + '</svg>';
  }
  function datLingkaran(r, lv) {
    var kat = shuffle(r, ['Sepak bola', 'Bulu tangkis', 'Renang', 'Basket', 'Voli']).slice(0, 4);
    var pct = pick(r, [[40, 25, 20, 15], [35, 30, 20, 15], [30, 25, 25, 20], [45, 20, 20, 15], [50, 20, 15, 15], [40, 30, 20, 10]]).slice();
    pct = shuffle(r, pct);
    var N = pick(r, [40, 60, 80, 120, 200]), g = 0;
    while (pct.some(function (p) { return N * p % 100; }) && g++ < 10) N = pick(r, [20, 40, 60, 80, 100, 120, 200]);
    if (pct.some(function (p) { return N * p % 100; })) N = 200;
    var i = ri(r, 0, 3), j; do { j = ri(r, 0, 3); } while (j === i);
    var jml = function (k) { return N * pct[k] / 100; };
    var judul = 'Diagram lingkaran berikut menunjukkan olahraga kesukaan ' + N + ' murid.<br>';
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datLingkaran', teks: judul + svgPie(kat, pct) + '<br>Banyak murid yang menyukai <b>' + kat[i] + '</b> adalah ...',
        benar: jml(i) + ' murid', salah: [[pct[i] + ' murid', 'skala-data'], [jml(j) + ' murid', 'baca-data'], [(N - jml(i)) + ' murid', 'baca-data']],
        isi: fill(jml(i), 2, ' murid'), bahas: kat[i] + ' = ' + pct[i] + '% dari ' + N + ' = ' + fr(pct[i], 100) + ' × ' + N + ' = ' + jml(i) + ' murid.' });
    }
    if (lv === 2) {
      var hi = jml(i) >= jml(j) ? i : j, lo = hi === i ? j : i;
      if (jml(hi) === jml(lo)) { j = (i + 1) % 4; if (pct[j] === pct[i]) j = (i + 2) % 4; hi = jml(i) >= jml(j) ? i : j; lo = hi === i ? j : i; }
      var sel = jml(hi) - jml(lo);
      return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datLingkaran', teks: judul + svgPie(kat, pct) + '<br>Selisih banyak murid yang menyukai <b>' + kat[hi] + '</b> dan <b>' + kat[lo] + '</b> adalah ...',
        benar: sel + ' murid', salah: [[(pct[hi] - pct[lo]) + ' murid', 'skala-data'], [(jml(hi) + jml(lo)) + ' murid', 'baca-data'], [jml(hi) + ' murid', 'baca-data']],
        isi: fill(sel || 2, 2, ' murid'), bahas: kat[hi] + ' = ' + jml(hi) + ' murid, ' + kat[lo] + ' = ' + jml(lo) + ' murid. Selisih = ' + sel + ' murid. Atau: (' + pct[hi] + '% − ' + pct[lo] + '%) × ' + N + ' = ' + sel + '.' });
    }
    var lain = 100 - pct[i];
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datLingkaran', teks: judul + svgPie(kat, pct, i) + '<br>Persentase <b>' + kat[i] + '</b> tidak tertulis. Banyak murid yang menyukai ' + kat[i] + ' adalah ...',
      benar: jml(i) + ' murid', salah: [[pct[i] + ' murid', 'skala-data'], [(N * lain / 100) + ' murid', 'baca-data'], [(jml(i) + N / 20) + ' murid', 'salah-hitung']],
      isi: fill(jml(i), 2, ' murid'), bahas: 'Seluruh lingkaran = 100%. ' + kat[i] + ' = 100% − ' + lain + '% = ' + pct[i] + '%. Banyak murid = ' + pct[i] + '% × ' + N + ' = ' + jml(i) + ' murid.' });
  }
  function svgGaris(label, val, step, judul, satuan) {
    var W = 320, H = 170, maxV = Math.ceil(Math.max.apply(null, val) / step) * step + step, minV = 0;
    var px = function (i) { return 40 + i * (W - 60) / (label.length - 1); }, py = function (v) { return H - 30 - (v - minV) * (H - 50) / (maxV - minV); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="grafik" role="img" aria-label="' + judul + '"><text x="' + (W / 2) + '" y="12" text-anchor="middle" class="gt">' + judul + ' (' + satuan + ')</text>';
    for (var v = minV; v <= maxV; v += step) s += '<line x1="40" x2="' + (W - 15) + '" y1="' + py(v) + '" y2="' + py(v) + '" class="gl"/><text x="34" y="' + (py(v) + 4) + '" text-anchor="end" class="gt">' + v + '</text>';
    s += '<polyline points="' + val.map(function (x, i) { return px(i) + ',' + py(x); }).join(' ') + '" fill="none" stroke="#6366f1" stroke-width="3"/>';
    val.forEach(function (x, i) { s += '<circle cx="' + px(i) + '" cy="' + py(x) + '" r="4" fill="#6366f1"/><text x="' + px(i) + '" y="' + (H - 12) + '" text-anchor="middle" class="gt">' + label[i] + '</text>'; });
    return s + '</svg>';
  }
  function datGaris(r, lv) {
    var label = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'], nama = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], step = pick(r, [5, 10]), val = [], g = 0;
    do { val = label.map(function () { return step * ri(r, 1, 9); }); g++; } while (g < 60 && (new Set(val).size < 5 || naikTerbesar(val).dupe));
    var gb = svgGaris(label, val, step, 'Penjualan roti di kantin', 'bungkus');
    if (lv === 1) {
      var i = ri(r, 0, 5);
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datGaris', teks: gb + '<br>Banyak roti yang terjual pada hari <b>' + nama[i] + '</b> adalah ...',
        benar: val[i] + ' bungkus', salah: [[(val[i] / step) + ' bungkus', 'skala-data'], [val[(i + 1) % 6] + ' bungkus', 'baca-data'], [(val[i] + step) + ' bungkus', 'skala-data']],
        isi: fill(val[i], step, ' bungkus'), bahas: 'Cari titik di atas ' + nama[i] + ', lalu ikuti garis mendatar ke kiri. Setiap garis bernilai ' + step + ', jadi nilainya ' + val[i] + '.' });
    }
    if (lv === 2) {
      var nt = naikTerbesar(val), k = nt.i;
      var opsiSalah = []; for (var q = 0; q < 5; q++) if (q !== k) opsiSalah.push([nama[q] + ' ke ' + nama[q + 1], 'baca-data']);
      return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datGaris', teks: gb + '<br>Kenaikan penjualan roti paling besar terjadi dari hari ...',
        benar: nama[k] + ' ke ' + nama[k + 1], salah: shuffle(r, opsiSalah),
        bahas: 'Cari garis yang naik paling curam. Dari ' + nama[k] + ' (' + val[k] + ') ke ' + nama[k + 1] + ' (' + val[k + 1] + ') naik ' + (val[k + 1] - val[k]) + ' bungkus, paling besar.' });
    }
    var tot = sum(val), mx = Math.max.apply(null, val), mn = Math.min.apply(null, val);
    if (r() < 0.5) return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datGaris', teks: gb + '<br>Jumlah roti yang terjual selama 6 hari adalah ...',
      benar: tot + ' bungkus', salah: [[(tot / step) + ' bungkus', 'skala-data'], [(tot - val[5]) + ' bungkus', 'baca-data'], [(mx * 6) + ' bungkus', 'baca-data']],
      isi: fill(tot, step, ' bungkus'), bahas: 'Jumlahkan semua titik: ' + val.join(' + ') + ' = ' + tot + ' bungkus.' });
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datGaris', teks: gb + '<br>Selisih penjualan tertinggi dan terendah adalah ...',
      benar: (mx - mn) + ' bungkus', salah: [[((mx - mn) / step) + ' bungkus', 'skala-data'], [(mx + mn) + ' bungkus', 'baca-data'], [mx + ' bungkus', 'baca-data']],
      isi: fill(mx - mn, step, ' bungkus'), bahas: 'Tertinggi ' + mx + ', terendah ' + mn + '. Selisih = ' + mx + ' − ' + mn + ' = ' + (mx - mn) + ' bungkus.' });
  }
  function naikTerbesar(val) {
    var best = -1, bi = 0, dupe = false;
    for (var i = 0; i < val.length - 1; i++) { var d = val[i + 1] - val[i]; if (d > best) { best = d; bi = i; dupe = false; } else if (d === best) dupe = true; }
    return { i: bi, dupe: dupe || best <= 0 };
  }
  function datTabelDua(r, lv) {
    var kls = ['Kelas 4', 'Kelas 5', 'Kelas 6'], data = kls.map(function () { return [ri(r, 10, 20), ri(r, 10, 20)]; });
    var tbl = '<table class="tb"><tr><th>Kelas</th><th>Laki-laki</th><th>Perempuan</th></tr>' + data.map(function (d, i) { return '<tr><td>' + kls[i] + '</td><td>' + d[0] + '</td><td>' + d[1] + '</td></tr>'; }).join('') + '</table>';
    var judul = 'Tabel banyak murid di SD Harapan:<br>' + tbl;
    var i = ri(r, 0, 2);
    if (lv === 1) {
      return mk(r, { mapel: M, materi: 'data', level: 1, gen: 'datTabelDua', teks: judul + 'Banyak murid perempuan di ' + kls[i] + ' adalah ...',
        benar: data[i][1] + ' murid', salah: [[data[i][0] + ' murid', 'baca-data'], [(data[i][0] + data[i][1]) + ' murid', 'baca-data'], [data[(i + 1) % 3][1] + ' murid', 'baca-data']],
        isi: fill(data[i][1], 1, ' murid'), bahas: 'Cari baris ' + kls[i] + ' dan kolom Perempuan: ' + data[i][1] + ' murid.' });
    }
    var L = sum(data.map(function (d) { return d[0]; })), P = sum(data.map(function (d) { return d[1]; }));
    if (lv === 2) {
      return mk(r, { mapel: M, materi: 'data', level: 2, gen: 'datTabelDua', teks: judul + 'Jumlah seluruh murid ' + kls[i] + ' adalah ...',
        benar: (data[i][0] + data[i][1]) + ' murid', salah: [[Math.abs(data[i][0] - data[i][1]) + ' murid', 'baca-data'], [(L + P) + ' murid', 'baca-data'], [(data[i][0] + data[(i + 1) % 3][1]) + ' murid', 'baca-data']],
        isi: fill(data[i][0] + data[i][1], 1, ' murid'), bahas: kls[i] + ': ' + data[i][0] + ' laki-laki + ' + data[i][1] + ' perempuan = ' + (data[i][0] + data[i][1]) + ' murid.' });
    }
    if (L === P) { data[0][0]++; L++; }
    var lebih = L > P ? 'laki-laki' : 'perempuan';
    return mk(r, { mapel: M, materi: 'data', level: 3, gen: 'datTabelDua', teks: judul.replace('</table>', '</table>') + 'Di ketiga kelas, murid ' + lebih + ' lebih banyak daripada murid ' + (lebih === 'laki-laki' ? 'perempuan' : 'laki-laki') + '. Selisihnya adalah ...',
      benar: Math.abs(L - P) + ' murid', salah: [[(L + P) + ' murid', 'baca-data'], [Math.abs(data[i][0] - data[i][1]) + ' murid', 'baca-data'], [(Math.abs(L - P) + 2) + ' murid', 'salah-hitung']],
      isi: fill(Math.abs(L - P), 1, ' murid'), bahas: 'Jumlah laki-laki = ' + data.map(function (d) { return d[0]; }).join(' + ') + ' = ' + L + '. Jumlah perempuan = ' + data.map(function (d) { return d[1]; }).join(' + ') + ' = ' + P + '. Selisih = ' + Math.abs(L - P) + ' murid.' });
  }
  function datBs(r, lv) {
    var hewan = shuffle(r, ['Kucing', 'Ikan', 'Burung', 'Kelinci', 'Ayam']).slice(0, 4), val = [], g = 0;
    do { val = hewan.map(function () { return ri(r, 3, 15); }); g++; } while (g < 50 && new Set(val).size < 4);
    var tbl = '<table class="tb"><tr><th>Hewan peliharaan</th><th>Banyak murid</th></tr>' + hewan.map(function (h, i) { return '<tr><td>' + h + '</td><td>' + val[i] + '</td></tr>'; }).join('') + '</table>';
    var mx = val.indexOf(Math.max.apply(null, val)), mn = val.indexOf(Math.min.apply(null, val)), tot = sum(val), pool = [];
    var t1 = r() < 0.5; pool.push({ t: 'Hewan yang paling banyak dipelihara adalah ' + (t1 ? hewan[mx] : hewan[mn]) + '.', ok: t1, lab: 'baca-data' });
    var t2 = r() < 0.5; pool.push({ t: 'Jumlah seluruh murid yang memelihara hewan adalah ' + (t2 ? tot : tot + pick(r, [-2, 2, 3])) + ' orang.', ok: t2, lab: 'salah-hitung' });
    var a = ri(r, 0, 3), b = (a + 1 + ri(r, 0, 2)) % 4, t3 = r() < 0.5, sel = Math.abs(val[a] - val[b]);
    pool.push({ t: 'Selisih murid yang memelihara ' + hewan[a] + ' dan ' + hewan[b] + ' adalah ' + (t3 ? sel : sel + 2) + ' orang.', ok: t3, lab: 'baca-data' });
    var c = ri(r, 0, 3), t4 = r() < 0.5; pool.push({ t: 'Murid yang memelihara ' + hewan[c] + ' ada ' + (t4 ? val[c] : val[(c + 1) % 4]) + ' orang.', ok: t4, lab: 'baca-data' });
    return mkBs(r, { mapel: M, materi: 'data', level: lv, gen: 'datBs', teks: 'Perhatikan tabel berikut.<br>' + tbl + 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan.', pernyataan: shuffle(r, pool),
      bahas: 'Terbanyak: ' + hewan[mx] + ' (' + val[mx] + '). Jumlah seluruhnya ' + val.join(' + ') + ' = ' + tot + '. Selisih ' + hewan[a] + ' dan ' + hewan[b] + ' = ' + sel + '.' });
  }

  // ---------- VISUALISASI SPASIAL: tampak depan, atas, dan samping ----------
  function pandOk(h) {
    var W = h.length, tot = 0, x, y;
    for (x = 0; x < W; x++) { if (Math.max.apply(null, h[x]) === 0) return false; if (h[x][1] > 0 && h[x][1] < h[x][0]) return false; tot += h[x][0] + h[x][1]; }
    for (y = 0; y < 2; y++) if (!h.some(function (c) { return c[y] > 0; })) return false;
    var v = pandView(h);
    if (tot < 4 || tot > 12) return false;
    var s = [sig(v.depan), sig(v.atas), sig(v.samping), sig(cermin(v.depan))];
    return new Set(s).size === 4;
  }
  function pandView(h) {
    var W = h.length, x, y, k;
    var tD = h.map(function (c) { return Math.max(c[0], c[1]); }), mD = Math.max.apply(null, tD), depan = [];
    for (k = mD; k >= 1; k--) depan.push(tD.map(function (t) { return t >= k; }));
    var tS = [0, 1].map(function (yy) { return Math.max.apply(null, h.map(function (c) { return c[yy]; })); }), mS = Math.max.apply(null, tS), samping = [];
    for (k = mS; k >= 1; k--) samping.push(tS.map(function (t) { return t >= k; }));
    var atas = [1, 0].map(function (yy) { return h.map(function (c) { return c[yy] > 0; }); });
    return { depan: depan, samping: samping, atas: atas, tD: tD, tS: tS };
  }
  function cermin(g) { return g.map(function (row) { return row.slice().reverse(); }); }
  function balikAtas(g) { return g.slice().reverse(); }
  function sig(g) { return g.map(function (row) { return row.map(function (b) { return b ? 1 : 0; }).join(''); }).join('/'); }
  function kisi(g) {
    var s = 18, w = g[0].length * s + 4, hh = g.length * s + 4, o = '<svg viewBox="0 0 ' + w + ' ' + hh + '" width="' + w * 2 + '" height="' + hh * 2 + '" class="grafik pandang" role="img" aria-label="gambar persegi">';
    g.forEach(function (row, i) { row.forEach(function (b, j) { if (b) o += '<rect x="' + (2 + j * s) + '" y="' + (2 + i * s) + '" width="' + s + '" height="' + s + '" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.5"/>'; }); });
    return o + '</svg><i hidden>' + sig(g) + '</i>';
  }
  function tumpukan(h) {
    var s = 26, W = h.length, D = 2, mx = 0, x, y, z;
    h.forEach(function (c) { mx = Math.max(mx, c[0], c[1]); });
    var lebar = W * s + D * s / 2 + 8, tinggi = mx * s + D * s / 2 + 8, alas = tinggi - 4;
    var o = '<svg viewBox="0 0 ' + lebar + ' ' + tinggi + '" class="grafik" style="max-width:' + Math.round(lebar * 2.2) + 'px" role="img" aria-label="Susunan kubus">';
    function p(a) { return a.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '); }
    for (y = D - 1; y >= 0; y--) for (x = 0; x < W; x++) for (z = 0; z < h[x][y]; z++) {
      var X = 4 + x * s + y * s / 2, Y = alas - z * s - y * s / 2;
      o += '<rect x="' + X + '" y="' + (Y - s) + '" width="' + s + '" height="' + s + '" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.2"/>';
      o += '<polygon points="' + p([[X, Y - s], [X + s, Y - s], [X + 1.5 * s, Y - 1.5 * s], [X + 0.5 * s, Y - 1.5 * s]]) + '" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.2"/>';
      o += '<polygon points="' + p([[X + s, Y], [X + 1.5 * s, Y - 0.5 * s], [X + 1.5 * s, Y - 1.5 * s], [X + s, Y - s]]) + '" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.2"/>';
    }
    return o + '</svg><div class="ket">Depan = sisi yang menghadap kita. Kanan = sisi kanan gambar.</div>';
  }
  function geoPandangan(r, lv) {
    var h, g = 0;
    do { var W = ri(r, 2, 3); h = []; for (var x = 0; x < W; x++) h.push([ri(r, 0, 3), ri(r, 0, 3)]); g++; } while (g < 400 && !pandOk(h));
    if (!pandOk(h)) h = [[1, 2], [0, 3], [2, 2]];
    var v = pandView(h), arah = lv === 1 ? 'depan' : lv === 2 ? 'atas' : 'samping', benar = v[arah], salah = [];
    var lab = 'pandangan-tertukar';
    if (arah === 'depan') salah = [[kisi(v.samping), lab], [kisi(v.atas), lab], [kisi(cermin(v.depan)), lab]];
    if (arah === 'atas') salah = [[kisi(v.depan), lab], [kisi(balikAtas(v.atas)), lab], [kisi(v.samping), lab], [kisi(cermin(v.atas)), lab]];
    if (arah === 'samping') salah = [[kisi(cermin(v.samping)), lab], [kisi(v.depan), lab], [kisi(v.atas), lab]];
    var nama = { depan: 'tampak depan', atas: 'tampak atas', samping: 'tampak samping kanan' }[arah];
    var bahas = arah === 'depan' ? 'Dari depan, yang terlihat adalah kolom tertinggi di setiap lajur. Tinggi dari kiri ke kanan: ' + v.tD.join(', ') + ' kubus.'
      : arah === 'atas' ? 'Dari atas, setiap petak yang berisi kubus terlihat sebagai satu persegi, tidak peduli tingginya. Baris belakang digambar di atas, baris depan di bawah.'
      : 'Dari kanan, kita melihat dua lajur: depan (di kiri gambar) dan belakang (di kanan gambar). Tingginya ' + v.tS.join(' dan ') + ' kubus.';
    return mk(r, { mapel: M, materi: 'geometri', level: lv, gen: 'geoPandangan', teks: 'Perhatikan susunan kubus berikut.' + tumpukan(h) + 'Gambar <b>' + nama + '</b> susunan kubus tersebut adalah ...',
      benar: kisi(benar), salah: salah, bahas: bahas });
  }

  // Generator lama di luar kisi-kisi TKA SD (lingkaran, bilangan negatif, kuadrat, perbandingan, skala, debit,
  // luas permukaan, rata-rata/median/modus, diagram garis dan lingkaran) sengaja tidak didaftarkan.
  // ================= PG KOMPLEKS TAMBAHAN (format resmi: benar-salah dan pilih-banyak) =================
  function campur(r, pool) {
    // ambil 4 pernyataan, pastikan ada yang benar dan ada yang salah
    for (var t = 0; t < 30; t++) {
      var pn = shuffle(r, pool).slice(0, 4);
      if (pn.some(function (s) { return s.ok; }) && pn.some(function (s) { return !s.ok; })) return pn;
    }
    return pool.slice(0, 4);
  }
  function pecBs(r, lv) {
    var pool = [];
    var A = [[1, 2], [2, 3], [3, 4], [3, 5], [2, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10]];
    var a = pick(r, A), b = pick(r, A);
    while (a[0] * b[1] === b[0] * a[1]) b = pick(r, A);
    var besar = a[0] * b[1] > b[0] * a[1];
    pool.push({ t: fr(a[0], a[1]) + ' lebih besar daripada ' + fr(b[0], b[1]) + '.', ok: besar, lab: 'penyebut-besar' });
    var D = [[1, 4, '0,25', '25%'], [1, 2, '0,5', '50%'], [3, 4, '0,75', '75%'], [1, 5, '0,2', '20%'], [2, 5, '0,4', '40%'], [3, 10, '0,3', '30%'], [4, 5, '0,8', '80%']];
    var d = pick(r, D), e = pick(r, D);
    while (e === d) e = pick(r, D);
    pool.push({ t: fr(d[0], d[1]) + ' = ' + d[2] + ' = ' + d[3] + '.', ok: true, lab: 'persen-salah' });
    pool.push({ t: fr(e[0], e[1]) + ' = ' + d[3] + '.', ok: false, lab: 'persen-salah' });
    var p = pick(r, [[1, 2, 1, 3], [1, 4, 1, 2], [2, 3, 1, 6], [1, 3, 1, 6], [3, 4, 1, 8], [2, 5, 1, 10]]);
    var n = p[0] * p[3] + p[2] * p[1], dd = p[1] * p[3], g = gcd(n, dd);
    if (r() < 0.5) pool.push({ t: fr(p[0], p[1]) + ' + ' + fr(p[2], p[3]) + ' = ' + fr(n / g, dd / g) + '.', ok: true, lab: 'jumlah-penyebut' });
    else pool.push({ t: fr(p[0], p[1]) + ' + ' + fr(p[2], p[3]) + ' = ' + fr(p[0] + p[2], p[1] + p[3]) + '.', ok: false, lab: 'jumlah-penyebut' });
    var q = pick(r, [[2, 3], [3, 4], [2, 5], [3, 8], [5, 6]]), k = ri(r, 2, 4);
    if (r() < 0.5) pool.push({ t: fr(q[0], q[1]) + ' × ' + k + ' = ' + fr(q[0] * k, q[1]) + '.', ok: true, lab: 'salah-kali-pecahan' });
    else pool.push({ t: fr(q[0], q[1]) + ' × ' + k + ' = ' + fr(q[0] * k, q[1] * k) + '.', ok: false, lab: 'salah-kali-pecahan' });
    if (lv >= 3) {
      var u = shuffle(r, A).slice(0, 3), urut = u.slice().sort(function (x, y) { return x[0] / x[1] - y[0] / y[1]; });
      var ok = r() < 0.5, tampil = ok ? urut : [urut[1], urut[0], urut[2]];
      pool.push({ t: 'Urutan dari yang terkecil: ' + tampil.map(function (x) { return fr(x[0], x[1]); }).join(', ') + '.', ok: ok, lab: 'penyebut-besar' });
    }
    var pn = campur(r, pool);
    return mkBs(r, {
      mapel: M, materi: 'pecahan', level: lv, gen: 'pecBs',
      teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: 'Bandingkan pecahan dengan menyamakan penyebut. Menjumlah pecahan juga harus menyamakan penyebut dulu, bukan menjumlah penyebutnya. Pecahan dikali bilangan asli: yang dikali hanya pembilangnya. ' +
        pn.filter(function (s) { return !s.ok; }).map(function (s) { return '"' + s.t + '" salah.'; }).join(' ')
    });
  }
  var SAT = [['km', 'm', 1000], ['kg', 'g', 1000], ['liter', 'ml', 1000], ['m', 'cm', 100], ['g', 'mg', 1000], ['kl', 'liter', 1000], ['jam', 'menit', 60], ['menit', 'detik', 60]];
  function ukBs(r, lv) {
    var oks = shuffle(r, [true, false, r() < 0.5, r() < 0.5]);
    var pool = shuffle(r, SAT).slice(0, 4).map(function (s, ix) {
      var v = ri(r, 2, 9) + (lv >= 2 && r() < 0.5 ? 0.5 : 0), ok = oks[ix];
      var salah = s[2] === 60 ? v * 100 : v * s[2] / 10;
      return { t: fmt(v) + ' ' + s[0] + ' = ' + fmt(ok ? v * s[2] : salah) + ' ' + s[1] + '.', ok: ok, lab: s[2] === 60 ? 'waktu-desimal' : 'konversi-satuan' };
    });
    if (lv >= 2) {
      var jam = ri(r, 2, 4), kec = pick(r, [40, 45, 50, 60, 70]), okK = oks[3];
      pool[3] = { t: 'Mobil menempuh ' + fmt(jam * kec) + ' km dalam ' + jam + ' jam. Kecepatannya ' + (okK ? kec : jam * kec * jam) + ' km/jam.', ok: okK, lab: 'kecepatan-rumus' };
    }
    var pn = campur(r, pool);
    return mkBs(r, {
      mapel: M, materi: 'ukur', level: lv, gen: 'ukBs',
      teks: 'Tentukan <b>Benar</b> atau <b>Salah</b> untuk setiap pernyataan berikut.', pernyataan: pn,
      bahas: 'Ingat: 1 km = 1.000 m, 1 kg = 1.000 g, 1 liter = 1.000 ml, 1 m = 100 cm, 1 jam = 60 menit. Kecepatan = jarak : waktu. ' + pn.filter(function (s) { return !s.ok; }).map(function (s) { return '"' + s.t + '" salah.'; }).join(' ')
    });
  }
  var TANGGA = [['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], ['kl', 'hl', 'dal', 'liter', 'dl', 'cl', 'ml']];
  function ukPgk(r, lv) {
    var tg = pick(r, TANGGA), i = lv >= 3 ? ri(r, 0, 2) : 0, v = ri(r, 2, 9) + (lv >= 2 ? 0.5 : 0);
    var js = shuffle(r, [i + 1, i + 2, i + 3, i + 4].filter(function (j) { return j < 7; })).slice(0, 3);
    var opsi = [], dipakai = {};
    js.slice(0, 2).forEach(function (j) { var x = v * Math.pow(10, j - i); dipakai[x + tg[j]] = 1; opsi.push({ t: fmt(x) + ' ' + tg[j], ok: true }); });
    [[js[2], 1], [js[0], -1], [js[1], 1]].forEach(function (w) {
      var x = v * Math.pow(10, w[0] - i + w[1]);
      if (!dipakai[x + tg[w[0]]]) { dipakai[x + tg[w[0]]] = 1; opsi.push({ t: fmt(x) + ' ' + tg[w[0]], ok: false, lab: 'konversi-satuan' }); }
    });
    return mkPgk(r, {
      mapel: M, materi: 'ukur', level: lv, gen: 'ukPgk',
      teks: 'Pilih <b>semua</b> yang sama dengan ' + fmt(v) + ' ' + tg[i] + '. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Tangga satuan: ' + tg.join(' – ') + '. Turun satu anak tangga dikali 10. Jadi ' + js.slice(0, 2).map(function (j) { return fmt(v) + ' ' + tg[i] + ' = ' + fmt(v * Math.pow(10, j - i)) + ' ' + tg[j]; }).join(' dan ') + '.'
    });
  }
  var BANGUN = ['Persegi', 'Persegi panjang', 'Belah ketupat', 'Jajargenjang', 'Trapesium', 'Layang-layang', 'Segitiga sama sisi'];
  var CIRI = [
    ['memiliki 4 sudut siku-siku', [0, 1], [1, 2]],
    ['memiliki 4 sisi yang sama panjang', [0, 2], [1, 2]],
    ['memiliki 2 pasang sisi sejajar', [0, 1, 2, 3], [2, 3]],
    ['diagonalnya saling tegak lurus', [0, 2, 5], [3]],
    ['semua sisinya sama panjang', [0, 2, 6], [2, 3]]
  ];
  function geoPgk(r, lv) {
    var c = pick(r, CIRI.filter(function (x) { return x[2].indexOf(lv) >= 0; }));
    var salah = shuffle(r, BANGUN.map(function (b, i) { return i; }).filter(function (i) { return c[1].indexOf(i) < 0; })).slice(0, 5 - c[1].length);
    var opsi = c[1].map(function (i) { return { t: BANGUN[i], ok: true }; }).concat(salah.map(function (i) { return { t: BANGUN[i], ok: false, lab: 'sifat-bangun' }; }));
    return mkPgk(r, {
      mapel: M, materi: 'geometri', level: lv, gen: 'geoPgk',
      teks: 'Pilih <b>semua</b> bangun datar yang ' + c[0] + '. (Jawaban bisa lebih dari satu)', opsi: opsi,
      bahas: 'Bangun yang ' + c[0] + ': ' + c[1].map(function (i) { return BANGUN[i].toLowerCase(); }).join(', ') + '. Gambar bangunnya lalu periksa sisi dan sudutnya satu per satu.'
    });
  }

  var BARU = {
    pecahan: [[pecBs, [2, 3]], [pecCampuran, [1, 2, 3]], [pecSisa, [1, 2, 3]], [pecBagiCerita, [2, 3]], [pecDesimal, [1, 2, 3]], [pecPersenCerita, [1, 2, 3]]],
    operasi: [[opPola, [1, 2, 3]], [opUang, [1, 2, 3]]],
    kpk: [[kpkTiga, [2, 3]], [fpbTiga, [2, 3]], [kpkTanggal, [2, 3]], [kpkBs, [2, 3]], [primaPgk, [1, 2]]],
    geometri: [[geoPgk, [1, 2, 3]], [geoGabungan, [2, 3]], [geoTrapesium, [1, 2, 3]], [geoKubusSatuan, [1, 2, 3]], [geoPandangan, [1, 2, 3]], [geoPandangan, [1, 2, 3]]],
    ukur: [[ukBs, [1, 2, 3]], [ukPgk, [2, 3]], [ukBerat, [1, 2, 3]], [ukHari, [1, 2, 3]], [ukTiba, [1, 2, 3]]],
    data: [[datTabelDua, [1, 2, 3]], [datBs, [2, 3]]]
  };
  for (var m in BARU) TKA.GEN_MAT[m] = TKA.GEN_MAT[m].concat(BARU[m]);
})(typeof window !== 'undefined' ? window : globalThis);
