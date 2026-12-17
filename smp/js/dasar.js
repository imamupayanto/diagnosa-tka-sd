/* Dokter TKA SMP - fungsi dasar (angka acak, format angka, pembuat soal) */
(function (G) {
  var TKA = G.TKA = G.TKA || {};

  // Angka acak yang bisa diulang dari seed (mulberry32)
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function shuffle(r, arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }

  // Format angka gaya Indonesia: 1.250 dan 2,5
  function fmt(n) {
    var neg = n < 0; n = Math.abs(n);
    var r = Math.round(n * 1000) / 1000;
    var s = String(r).split('.');
    var ip = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (neg ? '-' : '') + ip + (s[1] ? ',' + s[1] : '');
  }
  // Pecahan dalam bentuk HTML bertumpuk
  function fr(n, d) { return '<span class="fr"><span>' + n + '</span><span>' + d + '</span></span>'; }
  // Pecahan disederhanakan, dengan bilangan campuran bila lebih dari 1
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d) || 1; n /= g; d /= g;
    if (d === 1) return String(n);
    if (Math.abs(n) > d) { var w = Math.trunc(n / d), s = Math.abs(n % d); return w + '&nbsp;' + fr(s, d); }
    return fr(n, d);
  }
  function key(html) { return String(html).replace(/<[^>]+>/g, '|').replace(/&nbsp;/g, ' ').replace(/\s+/g, '').replace(/-/g, '−'); }

  var nid = 0;
  // Membuat soal pilihan ganda: 1 jawaban benar + 3 pengecoh berlabel pola kesalahan
  function mk(r, o) {
    var seen = {}; seen[key(o.benar)] = 1;
    var opsi = [{ t: String(o.benar), ok: true }];
    (o.salah || []).forEach(function (s) {
      if (opsi.length >= 4 || s == null || s[0] == null) return;
      var k = key(s[0]);
      if (seen[k] || s[0] === '' || String(s[0]).indexOf('NaN') >= 0) return;
      seen[k] = 1; opsi.push({ t: String(s[0]), ok: false, lab: s[1] });
    });
    var guard = 0;
    while (opsi.length < 4 && o.isi && guard++ < 40) {
      var f = o.isi(r);
      var k2 = key(f[0]);
      if (!seen[k2]) { seen[k2] = 1; opsi.push({ t: String(f[0]), ok: false, lab: f[1] }); }
    }
    // Cadangan: ubah angka pertama dari jawaban benar sampai pilihan berjumlah 4
    guard = 0;
    while (opsi.length < 4 && guard++ < 60) {
      var v = geser(r, String(o.benar), guard);
      var k3 = key(v);
      if (v && !seen[k3]) { seen[k3] = 1; opsi.push({ t: v, ok: false, lab: 'salah-hitung' }); }
    }
    return base(o, { tipe: 'pg', opsi: shuffle(r, opsi) });
  }
  function geser(r, html, n) {
    var parts = html.split(/(<[^>]+>)/), done = false;
    for (var i = 0; i < parts.length && !done; i++) {
      if (parts[i].charAt(0) === '<') continue;
      parts[i] = parts[i].replace(/\d[\d.]*(,\d+)?/, function (m) {
        done = true;
        var v = parseFloat(m.replace(/\./g, '').replace(',', '.'));
        var dec = m.indexOf(',') >= 0, step = dec ? 0.5 : v >= 1000 ? Math.pow(10, String(Math.round(v)).length - 2) : v >= 100 ? 10 : 1;
        var d = (1 + (n % 4)) * step * (r() < 0.5 ? -1 : 1), w = v + d;
        if (w <= 0) w = v + Math.abs(d);
        return fmt(w);
      });
    }
    return done ? parts.join('') : null;
  }
  // Pilihan ganda kompleks: pilih semua yang benar
  function mkPgk(r, o) {
    var seen = {}, ops = [];
    o.opsi.slice().sort(function (a, b) { return (b.ok ? 1 : 0) - (a.ok ? 1 : 0); }).forEach(function (x) {
      var k = key(x.t); if (!seen[k]) { seen[k] = 1; ops.push(x); }
    });
    return base(o, { tipe: 'pgk', opsi: shuffle(r, ops) });
  }
  // Benar/salah per pernyataan
  function mkBs(r, o) {
    return base(o, { tipe: 'bs', pernyataan: o.pernyataan });
  }
  function base(o, extra) {
    var it = {
      id: o.id || ('g' + (++nid)), mapel: o.mapel, materi: o.materi, level: o.level || 2,
      gen: o.gen || null, teks: o.teks, bahas: o.bahas || '', bacaan: o.bacaan || null
    };
    for (var k in extra) it[k] = extra[k];
    return it;
  }

  TKA.util = { rng: rng, ri: ri, pick: pick, shuffle: shuffle, gcd: gcd, lcm: lcm, fmt: fmt, fr: fr, frac: frac, mk: mk, mkPgk: mkPgk, mkBs: mkBs, key: key };
})(typeof window !== 'undefined' ? window : globalThis);
