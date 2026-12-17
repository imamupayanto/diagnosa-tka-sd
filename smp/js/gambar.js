/* Dokter TKA SMP - ilustrasi SVG untuk soal dan pelajaran (digambar dengan kode, tanpa file gambar). */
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

  // ---------- ilustrasi untuk Ruang Belajar (SMP) ----------
  var P = TKA.GAMBAR_PELAJARAN = {};
  P['geo-pythagoras'] = svg(260, 150, poli([[40, 120], [200, 120], [40, 20]]) +
    '<rect x="40" y="111" width="9" height="9" class="gs siku"/>' +
    teks(120, 140, 'a = 12', 'gt-l') + teks(22, 74, 'b = 5', 'gt-l') + teks(140, 62, 'c = 13', 'gt-b') +
    teks(205, 30, 'c² = a² + b²', 'gt-b kecil') + teks(205, 50, '169 = 144 + 25', 'gt-l kecil'), 'Segitiga siku-siku dengan sisi 5, 12, dan 13');
  P['geo-sudut'] = svg(260, 150, garis(10, 45, 250, 45) + garis(10, 110, 250, 110) + garis(70, 140, 190, 10) +
    teks(150, 38, '1', 'gt-b') + teks(115, 102, '2', 'gt-b') + teks(110, 128, '3', 'gt-b') +
    teks(60, 20, 'sudut 1 = sudut 2 (sehadap)', 'gt-l kecil') + teks(205, 135, '2 + 3 = 180°', 'gt-l kecil'), 'Dua garis sejajar dipotong garis lain');
  P['dat-pemusatan'] = svg(260, 110, [3, 4, 5, 7, 8, 9].map(function (v, i) { return '<rect x="' + (20 + i * 38) + '" y="20" width="30" height="30" class="' + (i === 2 || i === 3 ? 'gw' : 'gi') + '"/>' + teks(35 + i * 38, 41, v, 'gt-b'); }).join('') +
    teks(130, 76, 'data sudah diurutkan, dua nilai tengah: 5 dan 7', 'gt-l kecil') + teks(130, 98, 'median = (5 + 7) : 2 = 6', 'gt-b kecil'), 'Median data genap');
})(typeof window !== 'undefined' ? window : globalThis);
