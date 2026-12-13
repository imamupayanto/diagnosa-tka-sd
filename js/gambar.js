/* Diagnosa TKA SD - ilustrasi SVG untuk soal dan pelajaran (digambar dengan kode, tanpa file gambar). */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var GB = TKA.gb = {};
  function bulat(v) { return Math.round(v * 10) / 10; }
  function svg(w, h, isi, ket) { return '<div class="gbr"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (ket || 'Gambar') + '">' + isi + '</svg></div>'; }
  function teks(x, y, t, cls) { return '<text x="' + bulat(x) + '" y="' + bulat(y) + '" class="' + (cls || 'gt-l') + '" text-anchor="middle">' + t + '</text>'; }
  function garis(x1, y1, x2, y2, cls) { return '<line x1="' + bulat(x1) + '" y1="' + bulat(y1) + '" x2="' + bulat(x2) + '" y2="' + bulat(y2) + '" class="' + (cls || 'gs') + '"/>'; }
  function poli(t, cls) { return '<polygon points="' + t.map(function (p) { return bulat(p[0]) + ',' + bulat(p[1]); }).join(' ') + '" class="' + (cls || 'gi') + '"/>'; }
  // ukuran gambar dibatasi supaya tetap terbaca walau perbandingan angkanya ekstrem
  function skala(v, maks, k) { return Math.max(maks * 0.3, Math.min(maks, v * k)); }

  GB.persegiPanjang = function (p, l, sat) {
    var k = 170 / Math.max(p, l), W = skala(p, 170, k), H = skala(l, 110, k), x = 30, y = 14;
    return svg(240, H + 50, poli([[x, y], [x + W, y], [x + W, y + H], [x, y + H]]) +
      teks(x + W / 2, y + H + 22, p + ' ' + sat) + teks(x + W + 22, y + H / 2 + 5, l + ' ' + sat), 'Persegi panjang ' + p + ' kali ' + l);
  };
  GB.segitiga = function (a, t, sat) {
    var k = 160 / Math.max(a, t), W = skala(a, 160, k), H = skala(t, 110, k), x = 30, y = 12, px = x + W * 0.35;
    return svg(230, H + 46, poli([[x, y + H], [x + W, y + H], [px, y]]) + garis(px, y, px, y + H, 'gs putus') +
      '<rect x="' + bulat(px) + '" y="' + bulat(y + H - 9) + '" width="9" height="9" class="gs siku"/>' +
      teks(x + W / 2, y + H + 22, 'alas ' + a + ' ' + sat) + '<text x="' + bulat(px + 6) + '" y="' + bulat(y + H / 2) + '" class="gt-l">tinggi ' + t + ' ' + sat + '</text>', 'Segitiga');
  };
  // balok digambar miring: sisi depan, sisi belakang bergeser ke kanan atas
  GB.balok = function (p, l, t, sat, judul) {
    var k = 130 / Math.max(p, t, l), W = skala(p, 130, k), H = skala(t, 100, k), D = skala(l, 70, k) * 0.6, x = 20, y = 14 + D;
    var A = [x, y], B = [x + W, y], C = [x + W, y + H], E = [x, y + H], o = function (q) { return [q[0] + D, q[1] - D]; };
    var isi = poli([A, B, o(B), o(A)], 'gi atas') + poli([B, C, o(C), o(B)], 'gi samping') + poli([A, B, C, E]) +
      garis(o(E)[0], o(E)[1], o(A)[0], o(A)[1], 'gs putus') + garis(o(E)[0], o(E)[1], o(C)[0], o(C)[1], 'gs putus') + garis(E[0], E[1], o(E)[0], o(E)[1], 'gs putus');
    if (p === l && l === t) isi += teks(x + W / 2, y + H + 22, 'rusuk ' + p + ' ' + sat);
    else isi += teks(x + W / 2, y + H + 22, p + ' ' + sat) + '<text x="' + bulat(x + W + D / 2 + 8) + '" y="' + bulat(y + H - D / 2 + 4) + '" class="gt-l">' + l + ' ' + sat + '</text>' +
      '<text x="' + bulat(x - 6) + '" y="' + bulat(y + H / 2 + 4) + '" class="gt-l" text-anchor="end">' + t + ' ' + sat + '</text>';
    return svg(W + D + 90, H + D + 50, '<g transform="translate(' + (p === l && l === t ? 10 : 40) + ',0)">' + isi + '</g>', judul || 'Balok');
  };
  GB.kubus = function (s, sat) { return GB.balok(s, s, s, sat, 'Kubus'); };
  GB.lingkaran = function (n, jenis, sat) {
    var c = 80, r = 60, isi = '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" class="gi"/><circle cx="' + c + '" cy="' + c + '" r="3" class="gtitik"/>';
    isi += jenis === 'd' ? garis(c - r, c, c + r, c) + teks(c, c - 8, 'd = ' + n + ' ' + sat) : garis(c, c, c + r, c) + teks(c + r / 2, c - 8, 'r = ' + n + ' ' + sat);
    return svg(160, 160, isi, 'Lingkaran');
  };
  GB.jajargenjang = function (a, t, sat) {
    var x = 20, y = 12, W = 150, H = 80, g = 40;
    return svg(230, 130, poli([[x + g, y], [x + g + W, y], [x + W, y + H], [x, y + H]]) + garis(x + g, y, x + g, y + H, 'gs putus') +
      teks(x + W / 2, y + H + 22, 'alas ' + a + ' ' + sat) + '<text x="' + (x + g + 6) + '" y="' + (y + H / 2 + 4) + '" class="gt-l">t = ' + t + ' ' + sat + '</text>', 'Jajargenjang');
  };
  GB.trapesium = function (A, B, T, sat) {
    var x = 20, y = 14, H = 80, W = 180, w = W * Math.max(0.35, Math.min(0.85, Math.min(A, B) / Math.max(A, B))), g = (W - w) / 2;
    return svg(230, 140, poli([[x + g, y], [x + g + w, y], [x + W, y + H], [x, y + H]]) + garis(x + g, y, x + g, y + H, 'gs putus') +
      teks(x + W / 2, y + 16, Math.min(A, B) + ' ' + sat, 'gt-l kecil') + teks(x + W / 2, y + H + 22, Math.max(A, B) + ' ' + sat) +
      '<text x="' + bulat(x + g + 6) + '" y="' + (y + H / 2 + 10) + '" class="gt-l">t = ' + T + ' ' + sat + '</text>', 'Trapesium');
  };
  // pecahan: lingkaran dipotong b bagian, a bagian diwarnai
  GB.pizza = function (a, b, cx, cy, r) {
    cx = cx || 60; cy = cy || 60; r = r || 50;
    var s = '';
    for (var i = 0; i < b; i++) {
      var a1 = -Math.PI / 2 + 2 * Math.PI * i / b, a2 = a1 + 2 * Math.PI / b;
      s += '<path d="M' + cx + ' ' + cy + 'L' + bulat(cx + r * Math.cos(a1)) + ' ' + bulat(cy + r * Math.sin(a1)) + 'A' + r + ' ' + r + ' 0 0 1 ' + bulat(cx + r * Math.cos(a2)) + ' ' + bulat(cy + r * Math.sin(a2)) + 'Z" class="' + (i < a ? 'gw' : 'gi') + '"/>';
    }
    return s;
  };
  GB.batang = function (a, b, x, y, w, h) {
    var s = '';
    for (var i = 0; i < b; i++) s += '<rect x="' + bulat(x + w * i / b) + '" y="' + y + '" width="' + bulat(w / b) + '" height="' + h + '" class="' + (i < a ? 'gw' : 'gi') + '"/>';
    return s;
  };
  function lbl(x, y, a, b) { return teks(x, y, a + '/' + b, 'gt-b'); }

  // ---------- ilustrasi untuk Ruang Belajar ----------
  var P = TKA.GAMBAR_PELAJARAN = {};
  P['pec-banding'] = svg(260, 150, GB.pizza(1, 4, 65, 62, 50) + GB.pizza(1, 8, 195, 62, 50) + lbl(65, 140, 1, 4) + lbl(195, 140, 1, 8) + teks(130, 68, '&gt;', 'gt-b'), 'Seperempat lebih besar dari seperdelapan');
  P['pec-senilai'] = svg(260, 130, GB.batang(1, 2, 20, 10, 180, 26) + GB.batang(2, 4, 20, 50, 180, 26) + GB.batang(3, 6, 20, 90, 180, 26) +
    lbl(230, 29, 1, 2) + lbl(230, 69, 2, 4) + lbl(230, 109, 3, 6), 'Setengah sama dengan dua perempat dan tiga perenam');
  P['pec-jumlah'] = svg(260, 120, GB.batang(1, 4, 20, 10, 168, 26) + GB.batang(3, 12, 20, 56, 168, 26) + lbl(225, 29, 1, 4) + teks(225, 75, '= 3/12', 'gt-b') +
    teks(130, 112, 'Samakan penyebut dulu, baru dijumlah'), 'Seperempat sama dengan tiga per dua belas');
  P['pec-kali'] = svg(260, 104, GB.batang(2, 3, 20, 14, 180, 30) + teks(110, 70, 'setengah dari bagian berwarna', 'gt-l') + teks(110, 94, '½ × ⅔ = ⅓', 'gt-b') + lbl(230, 34, 2, 3), 'Setengah kali dua pertiga');
  P['pec-dari'] = svg(260, 110, GB.batang(3, 4, 20, 14, 200, 34) + teks(45, 36, '6', 'gt-p') + teks(95, 36, '6', 'gt-p') + teks(145, 36, '6', 'gt-p') + teks(195, 36, '6', 'gt-p') +
    teks(120, 80, '3/4 dari 24 = 3 × 6 = 18', 'gt-b'), 'Tiga perempat dari dua puluh empat');
  (function () {
    var s = ''; for (var i = 0; i < 100; i++) s += '<rect x="' + (20 + (i % 10) * 11) + '" y="' + (10 + Math.floor(i / 10) * 11) + '" width="10" height="10" class="' + (i < 25 ? 'gw' : 'gi') + '"/>';
    P['pec-persen'] = svg(260, 130, s + teks(195, 50, '25 dari 100', 'gt-b') + teks(195, 74, '= 1/4 = 0,25', 'gt-l') + teks(195, 96, '= 25%', 'gt-b'), 'Dua puluh lima persen');
  })();
  P['geo-luas'] = (function () {
    var s = ''; for (var i = 0; i < 15; i++) s += '<rect x="' + (30 + (i % 5) * 28) + '" y="' + (12 + Math.floor(i / 5) * 28) + '" width="28" height="28" class="gi"/>';
    return svg(260, 162, s + teks(100, 114, 'p = 5') + teks(190, 58, 'l = 3') + teks(130, 138, 'Luas = 5 × 3 = 15 kotak', 'gt-l') + teks(130, 156, 'Keliling = 5 + 3 + 5 + 3 = 16', 'gt-l'), 'Persegi panjang lima kali tiga');
  })();
  P['geo-segitiga'] = svg(240, 140, '<rect x="30" y="12" width="160" height="90" class="gi putus"/>' + poli([[30, 102], [190, 102], [90, 12]], 'gw') + garis(90, 12, 90, 102, 'gs putus') +
    teks(120, 124, 'Segitiga = setengah persegi panjang') , 'Segitiga setengah persegi panjang');
  P['geo-lingkaran'] = svg(260, 160, '<circle cx="80" cy="80" r="60" class="gi"/>' + garis(20, 80, 140, 80) + garis(80, 80, 122, 38) + '<circle cx="80" cy="80" r="3" class="gtitik"/>' +
    teks(80, 96, 'diameter (d)', 'gt-l kecil') + teks(118, 54, 'r', 'gt-b') + teks(205, 70, 'd = 2 × r', 'gt-b') + teks(205, 96, 'r = d : 2', 'gt-b'), 'Jari-jari dan diameter');
  P['geo-ruang'] = GB.balok(6, 4, 3, 'cm', 'Balok');
  P['geo-sifat'] = svg(280, 110, poli([[10, 20], [60, 20], [60, 70], [10, 70]]) + poli([[80, 30], [150, 30], [150, 70], [80, 70]]) + poli([[180, 30], [260, 30], [240, 70], [160, 70]]) +
    teks(35, 92, 'persegi', 'gt-l kecil') + teks(115, 92, 'persegi panjang', 'gt-l kecil') + teks(210, 92, 'jajargenjang', 'gt-l kecil'), 'Macam bangun datar');
  P['uk-satuan'] = (function () {
    var T = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], s = '';
    T.forEach(function (t, i) { s += '<rect x="' + (10 + i * 36) + '" y="' + (10 + i * 16) + '" width="36" height="22" rx="4" class="' + (t === 'm' ? 'gw' : 'gi') + '"/>' + teks(28 + i * 36, 26 + i * 16, t, 'gt-b kecil'); });
    return svg(280, 150, s + teks(90, 142, 'turun 1 anak tangga = dikali 10', 'gt-l kecil') + teks(205, 22, 'naik 1 = dibagi 10', 'gt-l kecil'), 'Tangga satuan panjang');
  })();
  P['uk-waktu'] = (function () {
    var s = '<circle cx="70" cy="70" r="58" class="gi"/>';
    for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += garis(70 + 50 * Math.sin(a), 70 - 50 * Math.cos(a), 70 + 56 * Math.sin(a), 70 - 56 * Math.cos(a)); }
    s += garis(70, 70, 70 + 30 * Math.sin(Math.PI / 6 * 3.5), 70 - 30 * Math.cos(Math.PI / 6 * 3.5), 'gs tebal') + garis(70, 70, 70, 22, 'gs tebal') + '<circle cx="70" cy="70" r="3" class="gtitik"/>';
    return svg(260, 140, s + teks(195, 60, '1 jam = 60 menit', 'gt-b') + teks(195, 86, '1 menit = 60 detik', 'gt-l'), 'Jam dinding');
  })();
  P['uk-kecepatan'] = svg(260, 140, poli([[130, 12], [210, 120], [50, 120]]) + garis(80, 80, 180, 80) + garis(130, 80, 130, 120) +
    teks(130, 62, 'J', 'gt-b') + teks(100, 106, 'K', 'gt-b') + teks(160, 106, 'W', 'gt-b') + teks(130, 138, 'J = K × W   K = J : W   W = J : K', 'gt-l kecil'), 'Segitiga jarak kecepatan waktu');
  P['uk-sudut'] = (function () {
    function sudut(x, d, nama) {
      var a = d * Math.PI / 180;
      return garis(x, 80, x + 60, 80) + garis(x, 80, x + 60 * Math.cos(a), 80 - 60 * Math.sin(a)) +
        '<path d="M' + (x + 18) + ' 80A18 18 0 0 0 ' + bulat(x + 18 * Math.cos(a)) + ' ' + bulat(80 - 18 * Math.sin(a)) + '" class="gs"/>' + teks(x + 30, 104, nama, 'gt-l kecil') + teks(x + 30, 120, d + '°', 'gt-b kecil');
    }
    return svg(290, 130, sudut(15, 45, 'lancip') + sudut(110, 90, 'siku-siku') + sudut(205, 130, 'tumpul'), 'Sudut lancip, siku-siku, tumpul');
  })();
  P['dat-rata'] = svg(260, 130, [6, 8, 7, 9, 5].map(function (v, i) { return '<rect x="' + (20 + i * 34) + '" y="' + (110 - v * 10) + '" width="24" height="' + (v * 10) + '" class="gw"/>' + teks(32 + i * 34, 104 - v * 10, v, 'gt-l kecil'); }).join('') +
    garis(14, 40, 190, 40, 'gs putus') + teks(222, 44, 'rata-rata 7', 'gt-b kecil') + teks(100, 126, '(6+8+7+9+5) : 5 = 7', 'gt-l kecil'), 'Rata-rata');
})(typeof window !== 'undefined' ? window : globalThis);
