/* Dokter TKA SMP - tampilan aplikasi */
(function (G) {
  var TKA = G.TKA, E = TKA.engine, U = TKA.util;
  var APP = TKA.app = {};
  var el = function (id) { return document.getElementById(id); };
  var isiPar = function (p) { return /^</.test(p) ? '<div class="isi-html">' + p + '</div>' : '<p>' + p + '</p>'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var PEMBUAT = {
    nama: 'Imam Upayanto',
    ket: 'Guru inovatif · Peraih penghargaan aplikasi edukasi tingkat nasional dan internasional · CEO PT Metaverse Global Inovasi',
    foto: 'img/foto-imam.jpg', inisial: 'IU'
  };
  var WARNA = { hijau: 'var(--hijau)', kuning: 'var(--kuning)', merah: 'var(--merah)', abu: 'var(--abu)' };
  var S, timer = null, layar = 'beranda';

  // ---------- kerangka ----------
  function tampil(html, nav) {
    var isi = el('isi'); isi.innerHTML = html;
    isi.classList.remove('masuk'); void isi.offsetWidth; isi.classList.add('masuk');
    el('nav').style.display = nav === false ? 'none' : '';
    hitungNaik();
    document.querySelectorAll('#nav button').forEach(function (b) { b.classList.toggle('aktif', b.dataset.go === (layar === 'pelajaran' ? 'belajar' : layar)); });
    window.scrollTo(0, 0);
  }
  function toast(t) {
    var d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; document.body.appendChild(d);
    setTimeout(function () { d.classList.add('hilang'); }, 2600); setTimeout(function () { d.remove(); }, 3200);
  }
  // Suara dibuat langsung (tanpa file), getar halus kalau perangkat mendukung.
  var AC = null, NADA = { benar: [[660, 0, .12], [880, .1, .2]], salah: [[330, 0, .16], [262, .13, .24]], selesai: [[523, 0, .13], [659, .12, .13], [784, .24, .13], [1047, .36, .32]] };
  function bunyi(j) {
    if (!S || S.bisu) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
      NADA[j].forEach(function (n) {
        var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + n[1];
        o.type = j === 'salah' ? 'triangle' : 'sine'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[2]);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + n[2] + 0.05);
      });
    } catch (e) { /* tanpa suara */ }
    try { if (navigator.vibrate) navigator.vibrate(j === 'benar' ? 25 : j === 'salah' ? [40, 60, 40] : [30, 50, 30, 50, 60]); } catch (e) {}
  }
  // Pengganti confirm(): kotak tanya di dalam aplikasi.
  function tanya(pesan, ya, lblYa, bahaya) {
    var w = document.createElement('div'); w.className = 'modal';
    w.innerHTML = '<div class="m-kotak" role="dialog" aria-modal="true"><p>' + pesan + '</p><div class="m-tombol"><button class="tipis" data-m="0">Tidak</button><button class="' + (bahaya ? 'bahaya' : 'utama') + '" data-m="1">' + (lblYa || 'Ya, lanjut') + '</button></div></div>';
    document.body.appendChild(w);
    w.addEventListener('click', function (e) {
      var b = e.target.closest('[data-m]'); if (!b && e.target !== w) return;
      e.stopPropagation(); w.remove(); if (b && b.dataset.m === '1') ya();
    });
  }
  function nDijawab(B) { return B.tes.items.filter(function (it, i) { return B.tes.latihan ? B.cek[i] : lengkap(it, B.jawab[i]); }).length; }
  var gulirUmpan = false;
  // ---------- bintang, level, Kelas Kilat Berhitung ----------
  function barLevel() {
    var L = E.level();
    return '<div class="h-level"><span>⭐ Level ' + L.no + ' · ' + L.nama + '</span><div class="h-lbar"><i style="width:' + Math.round(L.pct * 100) + '%"></i></div><small>' + L.bintang + (L.ke ? '/' + L.ke : '') + '</small></div>';
  }
  function bannerLevel(L) { return L ? '<div class="naik-level">🏅 Naik level! <b>Level ' + L.no + ': ' + L.nama + '</b></div>' : ''; }
  var KK_PENDEK = ['× : campuran', '+ − negatif', '× : negatif', 'pecahan %', 'x = ?'];
  function angKK(n) { return n < 0 ? '−' + (-n) : '' + n; }
  function tahapKK(t) {
    return '<div class="kk-tahap">' + E.KK_TAHAP.map(function (x, i) { return '<span class="' + (i < t ? 'lewat' : i === t ? 'kini' : '') + '"><b>' + (i < t ? '✓' : i + 1) + '</b><small>' + KK_PENDEK[i] + '</small></span>'; }).join('') + '</div>';
  }
  function kartuKK() {
    var k = S.kk, n = E.kkPutaranHariIni(), cukup = n >= E.KK_PUTARAN;
    return '<div class="kartu misi kk' + (cukup ? ' tuntas' : '') + '"><div class="baris-misi">' + cincin(Math.min(1, n / E.KK_PUTARAN), cukup ? '✓' : n + '/' + E.KK_PUTARAN, cukup ? 'var(--hijau)' : 'var(--oranye)') + '<div>' +
      '<div class="m-label">⚡ Kelas Kilat Berhitung</div>' +
      (cukup ? '<h2>Latihan hari ini selesai! 🎉</h2><p>Hitunganmu makin kilat. Sampai besok!</p>'
        : '<h2>' + (n ? 'Putaran ' + (n + 1) + ' dari ' + E.KK_PUTARAN : E.KK_PUTARAN + ' putaran kilat, ±2 menit') + '</h2><p>Tahap ' + (k.tahap + 1) + ': <b>' + E.KK_TAHAP[k.tahap] + '</b></p>') + '</div></div>' +
      tahapKK(k.tahap) +
      (!k.putaran ? '<p class="kecil">Asah kecepatan berhitungmu dulu, biar soal TKA nanti terasa ringan!</p>' : '') +
      (cukup ? '<button class="tipis" data-act="kkMulai">Main satu putaran lagi</button>' : '<button class="utama besar" data-act="kkMulai">' + (n ? 'Lanjut putaran ' + (n + 1) : 'Mulai putaran 1') + '</button>') + '</div>';
  }
  function kartuKKOrtu() {
    var k = S.kk, nama = esc(S.profil.nama); if (!k || !(k.aktif || k.lulus)) return '';
    if (!k.aktif) return '<div class="kartu"><h2>⚡ Kelas Kilat Berhitung</h2><p>Lulus pada ' + E.tglIndo(k.lulus) + '. ' + nama + ' sudah kembali ke misi TKA.</p></div>';
    return '<div class="kartu"><h2>⚡ Kelas Kilat Berhitung</h2><p>' + nama + ' sedang di <b>tahap ' + (k.tahap + 1) + ' dari ' + E.KK_TAHAP.length + '</b>: ' + E.KK_TAHAP[k.tahap].toLowerCase() + '.</p>' +
      '<p class="kecil">' + (k.sebab === 'awal' ? 'Nilai matematika di pemeriksaan awal di bawah 30. Artinya dasar hitung (perkalian dan pembagian, bilangan negatif, pecahan dan persen, persamaan sederhana) belum lancar.' + (k.tahap === 0 && k.putaran === 0 ? ' Karena nilainya sangat rendah, latihan dimulai dari tahap paling dasar: perkalian, pembagian, dan operasi hitung campuran.' : '') : 'Dua latihan terakhir menunjukkan matematika masih terasa berat, jadi dasar berhitung diperkuat dulu.') +
      ' Soal TKA dibangun di atas dasar ini. Karena itu misi TKA dan tes kemajuan ditahan sampai tahap terakhir lulus. Ini bagian dari program, tanpa biaya tambahan. Di layar anak, kami menyebutnya kelas kilat supaya anak tetap semangat.</p>' +
      '<p class="kecil">Sudah ' + (k.putaran || 0) + ' putaran dikerjakan. Naik tahap setelah 2 putaran berturut-turut dengan minimal 9 dari 10 benar.</p></div>';
  }
  var KR = null;
  function tampilLencanaBaru() {
    E.ambilLencanaBaru().forEach(function (k, i) {
      var L = E.LENCANA.filter(function (x) { return x[0] === k; })[0];
      if (L) setTimeout(function () { toast(L[1] + ' Lencana baru: <b>' + L[2] + '</b>'); }, i * 900);
    });
  }
  // Akses: diagnosa gratis untuk semua, program 100 hari untuk yang punya kode.
  var PRATINJAU = /pembeli/.test(location.search);
  var LANGSUNG = /langsung/.test(location.search);
  try { if (PRATINJAU) sessionStorage.setItem('tka-pembeli', '1'); else PRATINJAU = sessionStorage.getItem('tka-pembeli') === '1'; } catch (e) {}
  // Uji try out di pratinjau (bukan di situs live): tambahkan ?ujitryout di alamat, maka try out terbuka kapan saja dan bisa diulang.
  try { if (!/imamupayanto\.web\.id$/.test(location.hostname)) { if (/ujitryout/.test(location.search)) sessionStorage.setItem('tka-ujitryout', '1'); TKA.UJI_TRYOUT = sessionStorage.getItem('tka-ujitryout') === '1'; } } catch (e) {}
  function terbuka() { return !!S.akses || (TKA.TANPA_KODE && !PRATINJAU); }
  APP.terbuka = function () { return terbuka(); };
  var PELAJARAN_GRATIS = 'bil-bulat';
  var LAYAR_GRATIS = { analisis: 1, profil: 1, beranda: 1, tes: 1, jeda: 1, hasil: 1, bahas: 1, tentang: 1, kunci: 1, beli: 1, ortu: 1, tryout: 1 };
  var AKSI_BERBAYAR = { mulaiDosis: 1, mulaiKontrol: 1, mulaiSim: 1, mulaiSusulan: 1, mulaiUlang: 1, mulaiTantangan: 1, latih: 1, latihPelajaran: 1, bukaPelajaran: 1, mulaiLanjutan: 1, mulaiTryout: 1, kkMulai: 1, kkIkut: 1 };
  APP.ke = function (nama, arg) {
    if (timer) { clearInterval(timer); timer = null; }
    var contohGratis = nama === 'pelajaran' && arg === PELAJARAN_GRATIS;
    if (!terbuka() && !LAYAR_GRATIS[nama] && !contohGratis) { if (S.profil) toast('🔒 Menu ini terbuka setelah program dibeli.'); nama = 'beli'; arg = { terkunci: 1 }; }
    // Dari landing iklan (?langsung): calon pembeli langsung masuk tes gratis, tanpa isi nama, kota dan No. WA.
    // Pengunjung yang kembali lewat landing: tes yang belum selesai langsung dilanjutkan.
    if (LANGSUNG && nama !== 'tentang' && nama !== 'kunci' && nama !== 'beli' && nama !== 'tes') {
      LANGSUNG = false;
      if (!S.profil) { S.profil = { nama: 'Siswa', kota: '', wa: '', sekolah: '', tanpaNama: 1 }; E.simpan(); }
      if (!E.diagSelesai()) {
        if (S.berjalan) nama = 'tes';
        else { layar = 'tes'; return mulaiTes(E.buatDiag('kilat')); }
      }
    }
    if (!S.profil && nama !== 'tentang' && nama !== 'kunci' && nama !== 'beli' && !contohGratis) nama = 'profil';
    if (nama !== 'ortu') ortuBuka = false;
    layar = nama;
    (V[nama] || V.beranda)(arg);
  };

  // ---------- ikon garis dan efek ----------
  var GERAK = !!window.matchMedia && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IKON = {
    awas: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',
    perisai: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
    bintang: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"/>',
    stetoskop: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/>'
  };
  function ikon(k) { return '<svg class="ikon-garis" viewBox="0 0 24 24" aria-hidden="true">' + (IKON[k] || '') + '</svg>'; }
  // Angka bertanda data-hitung naik dari 0 saat layar dibuka
  function hitungNaik() {
    if (!GERAK || !window.requestAnimationFrame) return;
    document.querySelectorAll('[data-hitung]').forEach(function (n) {
      var akhir = +n.getAttribute('data-hitung'), t0 = null;
      function langkah(t) {
        if (t0 == null) t0 = t;
        var k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3);
        n.textContent = Math.round(akhir * e);
        if (k < 1) requestAnimationFrame(langkah);
      }
      n.textContent = '0'; requestAnimationFrame(langkah);
    });
  }
  // Meteran setengah lingkaran untuk perkiraan nilai satu mapel
  function meteranBulat(mapel, pred, bawah, awal) {
    var M = TKA.MAPEL[mapel], rata = E.RATA_NASIONAL[mapel];
    if (!pred) return '';
    var v = pred.nilai, zona = E.zonaNilai(pred, rata);
    var a = Math.PI * (1 - rata / 100), x1 = 60 + 41 * Math.cos(a), y1 = 60 - 41 * Math.sin(a), x2 = 60 + 57 * Math.cos(a), y2 = 60 - 57 * Math.sin(a);
    return '<div class="gauge g-' + (awal && zona === 'merah' ? 'awal' : zona) + '"><svg viewBox="0 0 120 68" aria-hidden="true">' +
      '<path d="M11 60a49 49 0 0 1 98 0" class="g-latar" pathLength="100"/>' +
      '<path d="M11 60a49 49 0 0 1 98 0" class="g-isi" pathLength="100" style="--sisa:' + (100 - v) + '"/>' +
      '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" class="g-rata"/></svg>' +
      '<div class="g-angka"><b data-hitung="' + v + '">' + v + '</b><span>dari 100</span></div>' +
      '<div class="g-nama">' + M.ikon + ' ' + M.nama + '</div><div class="g-ket">' + (awal ? '<span class="g-titik">📍 Titik awal</span>' : '') + (bawah || '') + '</div></div>';
  }
  // ---------- potongan tampilan ----------
  function kartuPembuat() {
    return '<div class="pembuat"><div class="foto"><img src="' + PEMBUAT.foto + '" alt="Foto ' + PEMBUAT.nama + '" onerror="this.remove()"><span>' + PEMBUAT.inisial + '</span></div>' +
      '<div><div class="kecil">Disusun oleh tim yang dipimpin</div><b>' + PEMBUAT.nama + '</b><div class="kecil">' + PEMBUAT.ket + '</div></div></div>';
  }
  function titik(materi) { var k = E.kesehatan(materi); return '<span class="titik" style="background:' + WARNA[k.status] + '" title="' + esc(k.label) + '"></span>'; }
  var PENDEK = TKA.KONFIG.pendek;
  function angka(v) { return U.fmt(Math.round(v * 10) / 10); }
  // Cincin kemajuan (SVG)
  function cincin(pct, isi, warna) {
    var R = 34, K = 2 * Math.PI * R, p = Math.max(0, Math.min(1, pct));
    return '<div class="cincin"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="' + R + '" class="c-latar"/><circle cx="40" cy="40" r="' + R + '" class="c-isi" style="stroke:' + (warna || 'var(--utama)') + '" stroke-dasharray="' + (K * p).toFixed(1) + ' ' + K.toFixed(1) + '"/></svg><div>' + isi + '</div></div>';
  }
  // Meteran nilai: isi sampai perkiraan, garis rata-rata nasional, bendera target
  function meteran(mapel, untukOrtu) {
    var st = E.statusMapel(mapel), M = TKA.MAPEL[mapel];
    if (!st) return '<div class="meter zona-abu"><div class="m-atas"><span>' + M.ikon + ' ' + M.nama + '</span><b>–</b></div><div class="kecil">Selesaikan pemeriksaan awal dulu.</div></div>';
    var p = st.p, h = '<div class="meter zona-' + st.zona + '"><div class="m-atas"><span>' + M.ikon + ' ' + M.nama + '</span><b>' + p.nilai + '</b></div>' +
      '<div class="m-bar"><div class="m-isi" style="width:' + p.nilai + '%"></div><div class="m-rata" style="left:' + st.rata + '%"><span>rata-rata ' + Math.round(st.rata) + '</span></div>' +
      (st.target > p.nilai ? '<div class="m-target" style="left:' + st.target + '%">🚩</div>' : '') + '</div>';
    if (untukOrtu) {
      h += '<div class="m-ket">Perkiraan <b>' + p.bawah + '–' + p.atas + '</b>. Rata-rata nasional ' + E.RATA_NASIONAL.tahun + ': ' + angka(st.rata) + '. ' +
        (st.zona === 'merah' ? '<b class="merah-t">Selisih ' + st.gap + ' poin di bawah rata-rata.</b>' : 'Sudah ' + (-st.gap) + ' poin di atas rata-rata.') + '</div>';
    } else {
      h += '<div class="m-ket"><span class="zona-label">' + st.label + '</span> ' +
        '🚩 Target 2 minggu lagi: <b>' + st.target + '</b></div>';
    }
    return h + '</div>';
  }
  function tombolBeli() { return 'Buka program 100 hari · ' + rupiah(TKA.JUAL.HARGA); }
  function zonaTerburuk() {
    var z = ['mat', 'bi'].map(function (m) { var s = E.statusMapel(m); return s ? s.zona : null; }).filter(Boolean);
    return z.indexOf('merah') >= 0 ? 'merah' : z.indexOf('kuning') >= 0 ? 'kuning' : z.length ? 'hijau' : 'abu';
  }
  function petakMateri() {
    return '<div class="ubin">' + TKA.URUT_MATERI.map(function (m) {
      var k = E.kesehatan(m), pc = k.p == null ? 0 : Math.round(k.p * 100);
      return '<button class="u-' + k.status + '" data-act="latih" data-m="' + m + '"><span class="u-ikon">' + TKA.MATERI[m].ikon + '</span><span class="u-nama">' + PENDEK[m] + '</span>' +
        '<span class="u-bar"><i style="width:' + (k.p == null ? 0 : Math.max(6, pc)) + '%"></i></span><span class="u-pc">' + (k.p == null ? 'belum' : pc + '%') + '</span></button>';
    }).join('') + '</div>';
  }
  // Pilihan latihan tambahan setelah dosis hari ini selesai
  // Latihan Bebas: satu pintu untuk drill sebanyak anak mau
  function kartuBebas(utama) {
    return '<div class="kartu bebas"><div class="m-label">🎯 Latihan Bebas</div><h2>Masih mau latihan?</h2><p class="kecil">Latih sebanyak kamu mau. Tiap jawaban benar dapat ⭐.</p>' +
      '<button class="' + (utama ? 'utama besar' : 'tipis') + '" data-go="bebas">Buka Latihan Bebas</button></div>';
  }
  function konfeti() {
    var w = document.createElement('div'); w.className = 'konfeti'; var warna = ['#f97316', '#3b82f6', '#6366f1', '#eab308', '#ec4899', '#22c55e'];
    for (var i = 0; i < 40; i++) { var s = document.createElement('i'); s.style.left = (Math.random() * 100) + '%'; s.style.background = warna[i % warna.length]; s.style.animationDelay = (Math.random() * 0.6) + 's'; s.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)'; w.appendChild(s); }
    document.body.appendChild(w); setTimeout(function () { w.remove(); }, 3200);
  }
  function grafikRiwayat() {
    var tes = S.tes.filter(function (t) { return t.pred; });
    if (tes.length < 2) return '<p class="kecil">Grafik perkembangan muncul setelah tes kemajuan pertama.</p>';
    var W = 320, H = 150, px = function (i) { return 30 + i * (W - 50) / (tes.length - 1); }, py = function (v) { return H - 20 - v * (H - 40) / 100; };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="grafik-riwayat" role="img" aria-label="Grafik perkiraan nilai">';
    [0, 50, 100].forEach(function (v) { s += '<line x1="30" x2="' + (W - 10) + '" y1="' + py(v) + '" y2="' + py(v) + '" class="gl"/><text x="24" y="' + (py(v) + 4) + '" class="gt" text-anchor="end">' + v + '</text>'; });
    [['mat', 'var(--biru)'], ['bi', 'var(--ungu)']].forEach(function (x) {
      var pts = tes.map(function (t, i) { return t.pred[x[0]] ? px(i) + ',' + py(t.pred[x[0]].nilai) : null; }).filter(Boolean);
      s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + x[1] + '" stroke-width="3"/>';
      pts.forEach(function (p) { var q = p.split(','); s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="4" fill="' + x[1] + '"/>'; });
    });
    tes.forEach(function (t, i) { s += '<text x="' + px(i) + '" y="' + (H - 4) + '" class="gt" text-anchor="middle">' + (t.jenis === 'diag' ? 'Awal' : t.jenis === 'sim' ? 'Sim' : 'K' + i) + '</text>'; });
    return s + '</svg><div class="kecil"><span style="color:var(--biru)">●</span> Matematika &nbsp; <span style="color:var(--ungu)">●</span> Bahasa Indonesia</div>';
  }

  var V = {};
  V.analisis = function (a) {
    var langkah = ['Memeriksa ' + a.n + ' jawaban', 'Mencocokkan dengan ' + Object.keys(TKA.PENYAKIT).length + ' pola kesalahan', 'Membandingkan dengan rata-rata nasional ' + E.RATA_NASIONAL.tahun, 'Menyusun rencana latihan'];
    tampil('<div class="analisis"><div class="a-pindai"><span></span><span></span>' + ikon('stetoskop') + '</div><h1>Menganalisis hasil ' + esc(S.profil.nama) + '</h1>' +
      '<ul class="a-langkah">' + langkah.map(function (t, i) { return '<li style="animation-delay:' + (0.25 + i * 0.7) + 's">' + t + '</li>'; }).join('') + '</ul></div>', false);
    setTimeout(function () { if (layar === 'analisis') APP.ke('hasil', a.idx); }, 3400);
  };


  // ---------- kunci akses ----------
  V.kunci = function () {
    var P = S.profil || {}, waInit = (TKA.hasilTes && TKA.hasilTes.waRef()) || P.wa || '';
    tampil('<div class="tengah"><img class="logo-ikon" src="img/logo.svg" alt=""><h1>Dokter TKA <span class="lencana">SMP</span></h1><p>Aktifkan kode akses untuk membuka program 100 hari TKA SMP.</p>' +
      '<div class="kartu" style="text-align:left"><label for="kode">Kode akses</label><input id="kode" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" maxlength="12">' +
      '<label for="k-nama" style="margin-top:10px;display:block">Nama siswa</label><input id="k-nama" placeholder="Contoh: Bima" value="' + esc(P.nama || '') + '">' +
      '<label for="k-wa" style="margin-top:10px;display:block">No. WA Orang Tua</label><input id="k-wa" type="tel" inputmode="numeric" placeholder="081234567890" value="' + esc(waInit) + '">' +
      '<label for="k-kota" style="margin-top:10px;display:block">Kota / Daerah asal</label><input id="k-kota" placeholder="Contoh: Surabaya" value="' + esc(P.kota || '') + '">' +
      '<button class="utama besar" data-act="masuk" style="margin-top:14px">Aktifkan &amp; Masuk</button><div id="pesan" class="kecil merah-t"></div></div>' +
      '<p class="kecil">1 kode berlaku untuk SD &amp; SMP, maksimal 2 perangkat.</p>' +
      '<p><button class="tipis" data-go="beli">Belum punya kode? Lihat cara membeli</button> <button class="tipis" data-go="beranda">‹ Kembali</button></p>' +
      '<details class="kecil"><summary>Pindah dari perangkat lain?</summary><p>Masukkan kode akses dulu, lalu buka Pengaturan dan tempel kode simpan progres.</p></details>' +
      kartuPembuat() + '<p class="kecil">Bukan produk resmi Kemendikdasmen.</p></div>', false);
    el('kode').addEventListener('keydown', function (e) { if (e.key === 'Enter') aksi.masuk(); });
  };
  V.panduanAwal = function () {
    if (TKA.hasilTes && TKA.hasilTes.syncProgres) TKA.hasilTes.syncProgres(S, E, 'smp');
    var nama = esc((S.profil || {}).nama || 'Ananda');
    tampil('<div class="tengah"><div style="font-size:2.4rem">🎉</div><h1>Akses Penuh Aktif!</h1>' +
      '<p>Selamat datang, <b>' + nama + '</b>. Program 100 hari <b>Dokter TKA SMP</b> sudah terbuka (berlaku juga untuk SD, maks. 2 perangkat).</p></div>' +
      '<div class="kartu"><h3>Panduan Singkat Mulai Belajar</h3>' +
      '<p><b>1. Selesaikan Diagnosa Lengkap (18 soal)</b><br><span class="kecil">Supaya peta materi yang lemah dan kuat keluar 100% akurat.</span></p>' +
      '<p><b>2. Kerjakan Misi Harian 15 Menit/Hari</b><br><span class="kecil">Sistem otomatis memilihkan latihan dari materi yang paling perlu diperbaiki.</span></p>' +
      '<p><b>3. Ruang Belajar &amp; Try Out Cetak PDF</b><br><span class="kecil">Pelajari ringkasan materi yang masih merah, dan cetak Try Out jika ingin latihan di kertas.</span></p>' +
      '<p><b>4. Tips Praktis untuk Ayah/Bunda</b><br><span class="kecil">• <b>Tambah ke Layar Utama</b> (menu Chrome/Safari) biar jadi ikon aplikasi &amp; bisa dipakai offline.<br>• <b>Dashboard Orang Tua</b> (pojok kanan atas): buat PIN 4 angka untuk pantau progres anak.<br>• <b>Pindah HP:</b> simpan <i>Kode Simpan Progres</i> di menu Pengaturan.</span></p>' +
      '<button class="utama besar" data-go="beranda" style="margin-top:10px">Mulai Belajar Sekarang →</button></div>', false);
  };

  // ---------- halaman untuk orang tua calon pembeli ----------
  function rupiah(n) { return 'Rp' + U.fmt(n); }
  function pesanWA() {
    var J = TKA.JUAL, P = S.profil || {}, t = 'Halo Kak Zahra, saya orang tua ' + (P.tanpaNama || !P.nama ? 'siswa kelas 9 SMP' : P.nama) + (P.sekolah ? ' (' + P.sekolah + ')' : '') + '.';
    if (E.diagSelesai()) {
      t += E.diagKilatSaja() ? ' Anak saya sudah ikut cek gratis. Hasilnya:' : ' Anak saya sudah ikut diagnosa. Hasilnya:';
      ['mat', 'bi'].forEach(function (m) { var st = E.statusMapel(m); if (st) t += '\n- ' + TKA.MAPEL[m].nama + ': ' + st.p.nilai + ' (rata-rata nasional ' + Math.round(st.rata) + ')'; });
      var merah = TKA.URUT_MATERI.filter(function (m) { return E.kesehatan(m).status === 'merah'; }).map(function (m) { return TKA.MATERI[m].nama; });
      if (merah.length) t += '\n- Materi yang perlu dilatih: ' + merah.join(', ');
    }
    return t + '\n\nSaya ingin membuka program 100 hari (' + rupiah(J.HARGA) + '). Bagaimana cara pembayarannya?\n\nRef: ' + (E.diagSelesai() ? 'TES-APP' : 'APP') + labelIklan();
  }
  // ---------- bukti dari jawaban anak sendiri ----------
  function polos(x) { return String(x || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
  function buatBukti(tes, jawab) {
    var calon = tes.items.map(function (it, i) { return { it: it, jw: jawab[i] }; }).filter(function (c) { return c.jw != null && !E.nilai(c.it, c.jw); });
    calon.forEach(function (c) { var p = E.polaSalah(c.it, c.jw); c.pola = p && TKA.PENYAKIT[p] ? TKA.PENYAKIT[p][0] : null; c.skor = (c.it.mapel === 'mat' ? 2 : 0) + (c.pola ? 1 : 0); });
    calon.sort(function (a, b) { return b.skor - a.skor; });
    return calon.slice(0, 2).map(function (c) {
      var it = c.it, b = { m: it.materi, teks: it.teks, pola: c.pola, bahas: it.bahas };
      if (it.bacaan) b.bacaan = TKA.bacaan(it.bacaan).judul;
      if (it.tipe === 'bs') {
        b.jw = it.pernyataan.map(function (p, j) { var v = c.jw[j]; return v === p.ok ? null : '"' + polos(p.t) + '" dijawab ' + (v === true ? 'Benar' : v === false ? 'Salah' : 'kosong'); }).filter(Boolean).join('; ');
        b.ok = it.pernyataan.map(function (p) { return '"' + polos(p.t) + '" ' + (p.ok ? 'Benar' : 'Salah'); }).join('; ');
      } else {
        b.jw = it.tipe === 'pg' ? it.opsi[c.jw].t : c.jw.map(function (k) { return it.opsi[k].t; }).join('; ');
        b.ok = it.opsi.filter(function (o) { return o.ok; }).map(function (o) { return o.t; }).join('; ');
      }
      return b;
    });
  }
  function kartuBukti() {
    var B = S.bukti; if (!B || !B.length) return '';
    var nama = esc((S.profil || {}).nama || 'anak');
    return '<div class="kartu bukti"><h2>🔍 Contoh kesalahan ' + nama + '</h2><p class="kecil">Diambil dari jawaban ' + nama + ' sendiri di pemeriksaan tadi.</p>' + B.map(function (b) {
      return '<div class="b-soal"><div class="kecil">' + TKA.MATERI[b.m].ikon + ' ' + TKA.MATERI[b.m].nama + (b.bacaan ? ' · bacaan "' + esc(b.bacaan) + '"' : '') + '</div><div class="soal">' + b.teks + '</div>' +
        '<div class="b-jawab salah">❌ Jawaban ' + nama + ': ' + b.jw + '</div><div class="b-jawab benar">✅ Jawaban benar: ' + b.ok + '</div>' +
        (b.pola ? '<div class="kecil">Kemungkinan penyebab: <b>' + b.pola + '</b></div>' : '') +
        '<details><summary>Lihat cara yang benar</summary><div class="bahas">' + b.bahas + '</div></details></div>';
    }).join('') + (terbuka() ? '' : '<p class="kecil">Di program, kesalahan seperti ini dilatih sampai benar: soal yang salah muncul lagi setelah 1, 3, dan 7 hari.</p>') + '</div>';
  }
  // ---------- petunjuk latihan: langkah pertama tanpa membocorkan jawaban ----------
  var PETUNJUK_UMUM = TKA.KONFIG.petunjuk;
  function petunjukUntuk(it) {
    // potong pembahasan di titik dua label (bukan tanda bagi ' : ') atau titik pertama, di luar tag HTML supaya pecahan tetap utuh
    var src = String(it.bahas || ''), cut = null, dlmTag = false;
    for (var i = 0; i < src.length; i++) {
      var c = src[i]; if (c === '<') dlmTag = true; else if (c === '>') dlmTag = false;
      else if (!dlmTag && (c === '.' || c === ':' && i > 0 && !/\s/.test(src[i - 1])) && (i + 1 >= src.length || /\s/.test(src[i + 1])) && polos(src.slice(0, i)).length >= 15) { cut = src.slice(0, i); break; }
    }
    var buka = cut ? (cut.match(/<[a-zA-Z][^>]*>/g) || []).filter(function (t) { return !/^<(br|img|hr)\b|\/>$/i.test(t); }).length : 0, tutup = cut ? (cut.match(/<\//g) || []).length : 0;
    var vis = polos(cut), aman = !!cut && buka === tutup && vis.length <= 170 && !/[=+×÷−-]\s*$/.test(vis);
    if (aman && it.opsi) it.opsi.forEach(function (o) {
      var x = polos(o.t); if (!o.ok || !x) return;
      if (new RegExp('(^|[^0-9A-Za-z])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^0-9A-Za-z])', 'i').test(vis)) aman = false;
      var n = x.match(/\d+(?:[.,]\d+)*/); // angka jawabannya juga tidak boleh muncul
      if (n && new RegExp('(^|[^0-9.,])' + n[0].replace(/[.,]/g, '\\$&') + '($|[^0-9]|[.,](?!\\d))').test(vis)) aman = false;
    });
    if (aman && it.pernyataan) aman = !/\b(benar|salah)\b/i.test(vis);
    return aman ? cut + '.' : (PETUNJUK_UMUM[it.materi] || 'Baca soalnya pelan-pelan dan tulis apa yang diketahui.');
  }
  // ---------- browser Facebook/Instagram: data bisa hilang, ajak pindah ke Chrome/Safari ----------
  var UA = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
  var DALAM_APP = /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|TikTok|musical_ly|BytedanceWebview/i.test(UA), ANDROID = /Android/i.test(UA);
  function kodePindah() {
    var tr = S.terakhir, P = S.profil, sek = P && P.sekolah, bk = S.bukti; S.terakhir = null; if (P) P.sekolah = '';
    // gambar soal dibuang supaya tautan pindah tetap pendek; gambar dibuat ulang tidak perlu untuk bukti
    if (bk) S.bukti = bk.map(function (b) { var c = {}; for (var x in b) c[x] = b[x]; c.teks = String(b.teks).replace(/<div class="gbr">[\s\S]*?<\/svg><\/div>/g, ''); return c; });
    var k = E.ekspor(); S.terakhir = tr; S.bukti = bk; if (P) P.sekolah = sek; return k;
  }
  function alamatDasar() { return location.origin + location.pathname + (PRATINJAU ? '?pembeli' : ''); }
  function tautanChrome(bawaData) {
    var q = [PRATINJAU ? 'pembeli' : '', bawaData ? 'pindah=' + encodeURIComponent(kodePindah()) : ''].filter(Boolean).join('&');
    return 'intent://' + location.host + location.pathname + (q ? '?' + q : '') + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(alamatDasar()) + ';end';
  }
  function kartuDalamApp(adaHasil) {
    if (!DALAM_APP) return '';
    var br = ANDROID ? 'Chrome' : 'Safari';
    var h = '<div class="kartu dalam-app"><b>📱 Kamu membuka lewat aplikasi Facebook atau Instagram</b><p class="kecil">' + (adaHasil ? 'Hasil pemeriksaan hanya tersimpan di browser aplikasi ini. Pindahkan ke ' + br + ' supaya tidak hilang saat dibuka lagi.' : 'Supaya hasil tes tidak hilang nanti, buka dulu di ' + br + ' sebelum mulai.') + '</p>';
    if (ANDROID) h += '<a class="tombol utama" href="' + tautanChrome(adaHasil) + '">Buka di Chrome' + (adaHasil ? ' beserta hasilnya' : '') + '</a>';
    else if (adaHasil) h += '<button class="utama" data-act="salinPindah">Salin tautan hasil</button><p class="kecil">Lalu buka Safari dan tempel tautannya di kolom alamat.</p>';
    else h += '<p class="kecil">Ketuk tombol ••• di pojok kanan atas, lalu pilih <b>Buka di browser</b>.</p>';
    return h + '</div>';
  }
  V.beli = function (arg) {
    var J = TKA.JUAL, P = S.profil || {}, nama = esc(P.nama || 'anak Anda'), h = '';
    // Pixel hanya saat halaman harga dibuka sengaja (tombol beli), bukan saat anak mengetuk menu yang terkunci.
    if (!(arg && arg.terkunci)) TKA.lacakOrtu('ViewContent', { content_name: 'program-100-hari', value: TKA.JUAL.HARGA, currency: 'IDR' });
    if (E.diagSelesai()) {
      var merahM = ['mat', 'bi'].filter(function (m) { var s = E.statusMapel(m); return s && s.zona === 'merah'; });
      var merah = TKA.URUT_MATERI.filter(function (m) { return E.kesehatan(m).status === 'merah'; });
      h += kartuDalamApp(true) + '<div class="vonis zona-' + zonaTerburuk() + '"><div class="kecil">Untuk Ayah/Bunda</div><h1>Hasil pemeriksaan ' + nama + '</h1><p>' +
        (merahM.length ? 'Perkiraan nilai ' + merahM.map(function (m) { return '<b>' + TKA.MAPEL[m].nama + '</b>'; }).join(' dan ') + ' masih di bawah rata-rata nasional. Tanpa latihan yang terarah, nilai TKA ' + nama + ' berisiko ikut di bawah rata-rata.'
          : 'Nilai ' + nama + ' sudah di atas rata-rata nasional. Latihan terarah menjaga nilainya tetap aman sampai hari TKA.') + '</p></div>';
      h += '<div class="kartu"><h2>Perkiraan nilai TKA</h2>' + meteran('mat', true) + meteran('bi', true) + (E.diagKilatSaja() ? '<div class="kecil">Baru 12 dari 30 soal diagnosa lengkap—18 soal lanjutan terbuka di program 100 hari.</div>' : '') + '</div>';
      h += kartuBukti();
    } else {
      h += '<div class="vonis zona-abu"><div class="kecil">Untuk Ayah/Bunda</div><h1>Mulai dari pemeriksaan gratis</h1><p>Minta ' + nama + ' mengerjakan cek kilat dulu (12 soal, sekitar 15 menit). Hasilnya menunjukkan perkiraan nilai TKA dan materi yang perlu dilatih.</p><button class="utama" data-go="beranda">Ke cek kilat</button></div>';
    }
    var sisa = Math.max(0, E.sisaHari()), lemah = E.diagSelesai() ? E.peringkatLemah().filter(function (x) { return x.k.p != null && x.k.p < 0.75; }).map(function (x) { return x.m; }) : [];
    var namaLemah = lemah.slice(0, 3).map(function (m) { return TKA.MATERI[m].nama; });
    namaLemah = namaLemah.length > 1 ? namaLemah.slice(0, -1).join(', ') + ' dan ' + namaLemah[namaLemah.length - 1] : namaLemah[0];
    var buka = !E.diagSelesai() ? '' : lemah.length ? '<p class="buka-program"><b>' + namaLemah + '</b>' + (lemah.length > 3 ? ' (dan ' + (lemah.length - 3) + ' materi lain)' : '') + ' masih lemah. Program ini melatih ' + nama + ' tepat di sana, 15 menit sehari.</p>'
      : merahM.length ? '<p class="buka-program">Nilai <b>' + merahM.map(function (m) { return TKA.MAPEL[m].nama; }).join(' dan ') + '</b> ' + nama + ' masih di bawah rata-rata nasional. Program ini melatih tepat di materi yang paling lemah, 15 menit sehari.</p>'
      : '<p class="buka-program">Program ini menjaga nilai ' + nama + ' tetap di atas rata-rata, 15 menit sehari sampai hari TKA.</p>';
    var lesLebihMahal = J.HARGA < 130000 ? 'Lebih murah dari satu kali les privat (±Rp130.000).' : 'Dua kali les privat (±Rp130.000 sekali datang) sudah lebih mahal.';
    h += '<div class="kartu"><h2>Program ' + (sisa && sisa < 100 ? sisa + ' hari' : '100 hari') + ' sampai TKA</h2>' + buka + '<ul class="daftar-cek">' +
      (function (st) { return st && st.p && st.p.nilai < 30 ? '<li>Dimulai dengan <b>Kelas Kilat Berhitung</b>: latihan singkat perkalian dan pembagian, bilangan negatif, pecahan dan persen, serta persamaan sederhana supaya dasar hitung lancar dulu</li>' : ''; })(E.diagSelesai() && E.statusMapel('mat')) +
      '<li><b>Latihan harian ±15 menit</b> dari materi paling lemah. Soal yang salah diulang sampai benar-benar paham.</li>' +
      '<li><b>Tes kemajuan tiap 2 minggu</b>, jadi Ayah/Bunda tahu nilainya naik atau tidak.</li>' +
      '<li><b>Laporan untuk Ayah/Bunda</b>: kemajuan, hari yang terlewat, dan materi yang masih lemah.</li></ul>' +
      '<details class="isi-lengkap"><summary>Lihat isi lengkap program</summary><ul class="daftar-cek">' +
      (E.diagKilatSaja() ? '<li>Pemeriksaan lengkap 18 soal lagi, supaya latihannya makin tepat</li>' : '') +
      '<li>Latihan 6–10 soal sehari, menyesuaikan kecepatan anak</li>' +
      '<li>Soal yang salah muncul lagi setelah 1, 3, dan 7 hari</li>' +
      '<li>Materi pelajaran singkat dengan contoh, untuk setiap topik TKA</li>' +
      '<li>Simulasi TKA lengkap, 2 × 75 menit, seperti hari H</li>' +
      '<li>Paket try out siap cetak (bisa jadi PDF), lengkap kunci dan pembahasan</li>' +
      '<li>Try out akhir pekan seperti ujian asli (30 soal, 75 menit tiap mapel), nilainya dibandingkan dengan pekan lalu</li>' +
      '<li>Bisa dipakai tanpa internet setelah dibuka sekali</li>' +
      '<li>Dashboard orang tua dikunci dengan PIN</li></ul></details>' +
      '<div class="harga">' + (J.HARGA_CORET > J.HARGA ? '<s>' + rupiah(J.HARGA_CORET) + '</s> ' : '') + '<b>' + rupiah(J.HARGA) + '</b><span>sekali bayar, sampai hari TKA, untuk 1 anak</span></div>' +
      '<p class="banding-les">' + lesLebihMahal + '</p>' +
      (TKA.promo().aktif ? '<p class="promo-app">🔥 Promo Tahun Baru berlaku sampai <b>' + TKA.promo().label + '</b>. Setelah itu kembali ' + rupiah(TKA.promo().normal) + '.</p>' : '') +
      '<a class="utama besar tombol-wa" href="https://wa.me/' + J.WA + '?text=' + encodeURIComponent(pesanWA()) + '" target="_blank" rel="noopener" data-lacak="InitiateCheckout Contact">💬 Buka program lewat WhatsApp</a>' +
      '<p class="kecil tengah">Pesan berisi hasil pemeriksaan sudah disiapkan. Setelah transfer, Anda menerima kode akses lewat WhatsApp.</p>' +
      '<p class="tengah"><button class="tipis" data-act="bukaPelajaran" data-id="' + PELAJARAN_GRATIS + '">👀 Intip 1 contoh pelajaran gratis</button></p></div>';
    h += '<div class="kartu garansi"><h2>🛡️ Garansi uang kembali</h2><p>Jika ' + nama + ' sudah menjalankan latihan harian minimal ' + J.GARANSI_HARI + ' hari dan nilai perkiraan di tes kemajuan tidak naik, uang Anda kembali penuh. Cukup kirim laporan dari dashboard orang tua.</p></div>';
    h += '<button class="tipis" data-go="kunci">Sudah punya kode akses? Masukkan di sini</button>' + kartuPembuat() +
      '<p class="kecil">Perkiraan nilai adalah gambaran dari hasil latihan, bukan jaminan nilai TKA. Bukan produk resmi Kemendikdasmen.</p>' +
      '<button class="tipis" data-go="beranda">‹ Kembali</button>';
    tampil(h);
  };

  // ---------- profil ----------
  V.profil = function () {
    var buka = terbuka(), waRef = TKA.hasilTes ? TKA.hasilTes.waRef() : '';
    tampil('<div class="merek"><img src="img/logo.svg" alt="">Dokter TKA <span class="lencana">SMP</span></div>' + kartuDalamApp(false) +
      '<h1>' + (buka ? 'Mulai pemeriksaan' : 'Cek nilai TKA, gratis') + '</h1>' +
      '<ol class="alur"><li><b>Periksa</b>' + (buka ? '30 soal, boleh dicicil' : '12 soal, ±15 menit') + '</li><li><b>Lihat hasil</b>perkiraan nilai + sertifikat sementara</li><li><b>Latihan</b>15 menit sehari</li></ol>' +
      '<div class="kartu">' +
      '<label for="p-wa">No. WA Ayah/Bunda' + (waRef ? ' (terisi otomatis)' : '') + '</label>' +
      '<input id="p-wa" type="tel" inputmode="numeric" maxlength="16" placeholder="08xxxxxxxxxx" value="' + esc(waRef) + '"' + (waRef ? ' readonly style="background:#f1f5f9;color:#475569"' : '') + '>' +
      '<label for="p-nama" style="margin-top:10px;display:block">Nama siswa</label><input id="p-nama" maxlength="40" placeholder="Contoh: Aditya" autocomplete="off">' +
      '<label for="p-kota" style="margin-top:10px;display:block">Kota asal</label><input id="p-kota" maxlength="40" placeholder="Contoh: Surabaya" autocomplete="off" enterkeyhint="go">' +
      '<button class="utama besar" data-act="simpanProfil">' + (buka ? 'Mulai pemeriksaan' : 'Mulai cek gratis') + '</button>' +
      '<p class="kecil">Data dipakai untuk menerbitkan sertifikat sementara dan membantu admin mengirimkan laporan hasil. Tanggal TKA otomatis ' + E.tglIndo(TKA.KONFIG.tkaTgl) + ', bisa diubah nanti di Pengaturan.</p></div>' +
      (buka ? '' : '<p class="tengah kecil"><button class="tautan" data-go="kunci">Sudah punya kode akses?</button></p>') +
      '<p class="tengah kecil">Anak kelas 6 SD? <button class="tautan" data-act="gantiJenjang">Pindah ke SD</button></p>');
    var inp = el('p-kota'); if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') aksi.simpanProfil(); });
  };

  // ---------- beranda (untuk siswa) ----------
  V.beranda = function () {
    if (TKA.hasilTes && TKA.hasilTes.syncProgres) TKA.hasilTes.syncProgres(S, E, 'smp');
    if (S.akses && !S.akses.panduan && !S.berjalan) { S.akses.panduan = 1; E.simpan(); layar = 'panduan'; return V.panduan(); }
    var s = E.sisaHari(), f = E.fase(), rt = E.runtutan(), h = '';
    if (TKA.TANPA_KODE) h += '<div class="mode-uji">🧪 Mode uji: ' + (PRATINJAU ? 'tampilan calon pembeli' : 'tanpa kode akses') + '</div>';
    h += '<div class="hero"><div class="h-kiri"><div class="h-halo">Halo, ' + esc(S.profil.nama) + ' 👋</div>' + (E.kkAktif() && terbuka() ? '' : '<div class="h-fase">' + f.nama + '</div>') + '</div>' +
      '<div class="h-hitung"><b>' + (s > 0 ? s : '0') + '</b><span>' + (s > 0 ? 'hari lagi TKA' : 'Hari TKA!') + '</span></div>' +
      (E.diagSelesai() && terbuka() ? barLevel() + '<div class="h-streak">' + (rt > 0 ? '🔥 ' + rt + ' hari beruntun' : (function (nh) { return nh ? '📅 ' + nh + ' hari sudah belajar' : '🚀 Hari pertamamu, ayo mulai!'; })(Object.keys(S.harian).filter(function (d) { return S.harian[d].dosis; }).length)) + '</div>' : '') + '</div>';
    var misiJalan = S.berjalan && (S.berjalan.tes.jenis === 'dosis' || (S.berjalan.tes.lanjutan && !E.dosisSelesai())) && E.diagSelesai() && terbuka() && !E.kkAktif();
    if (S.berjalan && !misiJalan) {
      h += '<div class="kartu sorot"><b>Ada yang belum selesai</b><p>' + esc(S.berjalan.tes.nama) + ': ' + nDijawab(S.berjalan) + ' dari ' + S.berjalan.tes.items.length + ' soal sudah dijawab.</p><button class="utama" data-act="lanjut">Lanjutkan</button> <button class="tipis" data-act="batalTes">Batalkan</button></div>';
    }
    if (!E.diagSelesai()) {
      if (!S.berjalan) h += kartuDalamApp(false);
      if (!S.berjalan && !terbuka()) h += '<div class="kartu misi"><div class="m-label">Langkah 1 · gratis</div><h2>⚡ Cek kilat</h2><p>12 soal, ±15 menit. Hasilnya langsung keluar.</p>' +
        '<p class="kecil">Soalnya sedikit lebih sulit dari TKA. Kalau nilainya rendah, itu wajar.</p>' +
        '<button class="utama besar" data-act="mulaiDiag">Mulai cek kilat</button></div>';
      else if (!S.berjalan) h += '<div class="kartu misi"><div class="m-label">Langkah 1</div><h2>🩺 Pemeriksaan awal</h2><p>30 soal, 60–90 menit. Boleh dicicil.</p>' +
        '<p class="kecil">Soalnya sedikit lebih sulit dari TKA. Kalau nilainya rendah, itu wajar.</p>' +
        '<button class="utama besar" data-act="mulaiDiag">Mulai pemeriksaan</button></div>';
      h += '<button class="tautan-ortu" data-go="ortu">🔒 Untuk orang tua</button>';
      if (!terbuka()) h += '<p class="tengah kecil">Cek kilat ini gratis. <button class="tautan" data-go="kunci">Sudah punya kode akses?</button></p>';
      tampil(h); return;
    }
    if (!terbuka()) {
      h += kartuDalamApp(true);
      h += '<div class="kartu terkunci"><div class="m-label">Langkah 2</div><h2>🔒 Program 100 hari masih terkunci</h2><p>Tunjukkan hasilmu ke Ayah atau Bunda. Latihan harian dibuka dengan kode akses.</p>' +
        '<button class="utama besar" data-go="beli">' + tombolBeli() + '</button><p class="tengah kecil"><button class="tautan" data-go="kunci">Sudah punya kode akses?</button></p></div>';
      h += '<div class="kartu"><h2>🩺 Hasilmu sudah keluar</h2><button class="tipis" data-go="hasil">Lihat hasil</button></div>';
      h += kartuTryout();
      tampil(h); return;
    }
    E.kkTentukan(); var kk = E.kkAktif();
    var selesai = E.dosisSelesai(), ringan = E.hariRingan(), tg = E.targetHariIni(), target = tg.n, hr = S.harian[E.hariIni()] || { n: 0 };
    var rk = E.peringkatHariIni(), nU = E.bagiMisi(target, tg.jenis === 'juara').nU, lengkapi = !kk && E.diagKilatSaja() && !selesai;
    if (kk) h += kartuKK(); else if (lengkapi) {
    h += '<div class="kartu misi"><div class="baris-misi">' + cincin(0, 18, 'var(--oranye)') + '<div><div class="m-label">Misi hari ini</div><h2>🩺 Lengkapi pemeriksaan</h2><p>18 soal, boleh dicicil. Setelah ini latihanmu makin pas.</p></div></div>' +
      (misiJalan ? '<button class="utama besar" data-act="lanjut">Lanjutkan (' + nDijawab(S.berjalan) + '/' + S.berjalan.tes.items.length + ')</button>' : '<button class="utama besar" data-act="mulaiLanjutan">Mulai misi</button>') + '</div>';
    } else {
    h += '<div class="kartu misi' + (selesai ? ' tuntas' : '') + '"><div class="baris-misi">' + cincin(selesai ? 1 : 0, selesai ? '✓' : target, selesai ? 'var(--hijau)' : 'var(--oranye)') + '<div>' +
      '<div class="m-label">' + ({ ringan: 'Misi ringan hari ini', kembali: 'Selamat datang kembali!', juara: '🏆 Misi juara hari ini' }[tg.jenis] || 'Misi hari ini') + '</div>';
    if (selesai) h += '<h2>Misi selesai! 🎉</h2><p>Kamu sudah mengerjakan ' + hr.n + ' soal hari ini.</p></div></div>';
    else {
      h += '<h2>' + target + ' soal, ±' + (target === 5 ? '10' : '15') + ' menit</h2>' + (tg.jenis === 'juara' ? '<p>Semua soal tingkat tersulit. Targetmu: <b>nilai 90 ke atas</b>.</p></div></div>' :
        '<p>Fokus: ' + TKA.MATERI[rk[0].m].ikon + ' <b>' + PENDEK[rk[0].m] + '</b> dan ' + TKA.MATERI[rk[1].m].ikon + ' <b>' + PENDEK[rk[1].m] + '</b>' +
        (nU ? ', plus ' + nU + ' soal yang dulu salah' : '') + '.</p></div></div>') +
        (tg.jenis === 'kembali' ? '<p class="kecil">Selamat datang lagi! Hari ini cukup 5 soal yang mudah dulu.</p>' : '') +
        (ringan ? '<p class="kecil">' + esc(ringan.nama) + ': cukup 5 soal.</p>' : '') +
        (misiJalan ? '<button class="utama besar" data-act="lanjut">Lanjutkan misi (' + nDijawab(S.berjalan) + '/' + S.berjalan.tes.items.length + ')</button>' : '<button class="utama besar" data-act="mulaiDosis">Mulai misi</button>');
      var sb = E.saranBelajar(rk[0].m);
      if (sb) h += '<div class="saran-belajar"><span class="sb-ikon">📘</span><div><b>Baca caranya dulu, 3 menit</b><div class="kecil">' + esc(sb.judul) + '</div></div><button class="tipis" data-act="bukaPelajaran" data-id="' + sb.id + '">Baca</button></div>';
    }
    h += '</div>'; }
    if (!kk) h += kartuBebas(selesai);
    if (!kk && E.kontrolJatuhTempo()) h += '<div class="kartu kontrol"><h2>📋 Waktunya tes kemajuan!</h2><p>12 soal untuk melihat kemajuanmu.</p><button class="utama" data-act="mulaiKontrol">Mulai tes kemajuan</button></div>';
    var M = E.tryoutMinggu();
    if (!kk && M && M.buka && !M.uji) h += kartuTryout();
    var nSim = E.simDikerjakan();
    h += '<h3 class="menu-judul">Menu lain</h3><div class="menu-ikon">' +
      '<button data-go="nilai"><span>📊</span>Nilaiku</button>' +
      '<a href="cetak.html"><span>🖨️</span>Try out cetak</a>' +
      (E.simTerbuka() ? '<button data-act="mulaiSim"><span>🎯</span>Simulasi TKA' + (nSim ? '<small>' + nSim + ' kali</small>' : '') + '</button>'
        : '<button data-act="simTutup"><span>🎯</span>Simulasi TKA<small>buka ' + E.tglIndo(E.tambah(S.tkaTgl, -28)) + '</small></button>') +
      (M && !(M.buka && !M.uji) ? '<button data-go="tryout"><span>📝</span>Try out akhir pekan</button>' : '') +
      '</div>';
    h += '<button class="tautan-ortu" data-go="ortu">🔒 Untuk orang tua</button>';
    tampil(h);
    tampilLencanaBaru();
  };
  // ---------- nilaiku (dari menu beranda) ----------
  V.nilai = function () {
    var s = E.sisaHari(), h = '<h1>Nilaiku</h1><div class="kartu"><h2>Nilaimu sekarang</h2>' + meteran('mat') + meteran('bi') +
      (E.kontrolBerikut() && !E.kontrolJatuhTempo() && s > 0 ? '<div class="kecil">Tes kemajuan berikutnya: ' + E.tglIndo(E.kontrolBerikut()) + '.</div>' : '') + '</div>';
    var kl = E.keluhan(3);
    if (kl.length) h += '<div class="kartu"><h2>Kebiasaan salahmu</h2>' + kl.slice(0, 2).map(function (k) { return '<div class="keluhan"><b>💊 ' + k.nama + '</b>' + tombolPelajaran(k.lab) + '</div>'; }).join('') + '</div>';
    h += '<div class="kartu"><div class="baris"><h2>Peta materi</h2><button class="tipis kecil" data-go="peta">Buka peta</button></div>' + petakMateri() + '</div>';
    h += '<button class="tipis" data-go="beranda">‹ Ke beranda</button>';
    tampil(h);
  };
  // ---------- panduan orang tua (muncul sekali setelah kode dimasukkan) ----------
  V.panduan = function () {
    var nama = esc(S.profil.nama || 'anak');
    tampil('<div class="merek"><img src="img/logo.svg" alt="">Dokter TKA <span class="lencana">SMP</span></div>' +
      '<div class="kartu panduan-ortu"><div class="kecil">Untuk Ayah/Bunda</div><h1>Program ' + nama + ' sudah terbuka 🎉</h1><p>Cara memakainya cukup 4 langkah:</p><ol class="langkah-ortu">' +
      '<li><b>15 menit setiap hari.</b> ' + nama + ' membuka aplikasi dan menekan "Mulai misi". Pilih jam yang sama setiap hari, misalnya setelah mandi sore.</li>' +
      '<li><b>Tes kemajuan tiap 2 minggu.</b> Aplikasi mengingatkan sendiri. Isinya 12 soal untuk melihat kemajuan.</li>' +
      '<li><b>Pantau lewat tombol "Untuk orang tua".</b> Buat PIN saat pertama membuka, supaya halaman ini khusus untuk Ayah/Bunda.</li>' +
      '<li><b>Garansi.</b> Kalau ' + nama + ' rutin berlatih minimal 30 hari tetapi nilai perkiraannya di tes kemajuan tidak naik, uang kembali penuh. Cukup kirim laporan dari halaman orang tua.</li>' +
      '</ol><button class="utama besar" data-go="beranda">Mengerti, mulai</button></div>' +
      '<p class="tengah kecil">Panduan ini bisa dibuka lagi di menu Lainnya.</p>');
  };
  // ---------- try out akhir pekan ----------
  // Seperti TKA resmi: tiap mapel 30 soal, 75 menit. Dikerjakan sekali per pekan, tanpa peringkat.
  var HARI_TO = 'Sabtu 00.00 sampai Minggu 23.59 WIB';
  var MAPEL_TO = ['mat', 'bi'];
  function namaTO(m) { return m === 'mat' ? 'Matematika' : 'Bahasa Indonesia'; }
  function catatTO(k) { return (S.tryout || {})[k]; }
  // pekan sungguhan sebelum kunci yang punya nilai mapel m
  function sebelumTO(kunci, m) {
    var ks = Object.keys(S.tryout || {}).filter(function (k) { return k !== 'uji' && (kunci === 'uji' || k < kunci) && E.nilaiTryout(S.tryout[k], m) != null; }).sort();
    return ks.length ? E.nilaiTryout(S.tryout[ks[ks.length - 1]], m) : null;
  }
  function selisihTO(kunci, m) {
    var r = catatTO(kunci), n = E.nilaiTryout(r, m); if (n == null) return '';
    var lalu = r[m] && r[m].lalu != null ? r[m].lalu : sebelumTO(kunci, m);
    if (lalu == null) return '<span class="kecil">Nilai pertamamu</span>';
    var d = n - lalu, dr = r[m].lalu != null ? 'percobaan sebelumnya' : 'pekan lalu';
    return d > 0 ? '<span class="naik">▲ ' + d + ' dari ' + dr + '</span>' : d < 0 ? '<span class="turun">▼ ' + (-d) + ' dari ' + dr + '</span>' : '<span class="kecil">Sama seperti ' + dr + '</span>';
  }
  function zonaTO(n) { return n >= 75 ? 'hijau' : n >= 50 ? 'kuning' : 'merah'; }
  function barisTO(kunci, m, bisaMulai) {
    var r = catatTO(kunci), n = E.nilaiTryout(r, m), h = '<div class="to-baris"><div><b>' + (m === 'mat' ? '🔢 ' : '📖 ') + namaTO(m) + '</b><div class="kecil">30 soal · 75 menit</div></div>';
    if (n != null) h += '<div class="to-nilai"><b class="zona-' + zonaTO(n) + '">' + n + '</b>' + selisihTO(kunci, m) + '</div>';
    if (bisaMulai && (n == null || kunci === 'uji')) h += '<button class="' + (n == null ? 'utama' : 'tipis') + '" data-act="mulaiTryout" data-mapel="' + m + '">' + (n == null ? 'Mulai' : 'Ulangi') + '</button>';
    return h + '</div>';
  }
  function kartuTryout() {
    var M = E.tryoutMinggu(), h = '<div class="kartu tryout-kartu"><div class="m-label">' + (M.uji ? 'Mode uji' : 'Sabtu dan Minggu') + '</div><h2>📝 Try Out Akhir Pekan</h2>';
    if (!terbuka()) return h + '<p>Latihan seperti ujian TKA asli tiap akhir pekan, khusus pengguna program 100 hari.</p><button class="tipis" data-go="tryout">Lihat</button></div>';
    if (M.buka) {
      h += '<p>Seperti ujian TKA asli. Kerjakan tiap mapel sekali, kapan saja ' + (M.uji ? 'selama mode uji' : 'Sabtu atau Minggu') + '.</p>';
      MAPEL_TO.forEach(function (m) { h += barisTO(M.kunci, m, true); });
    } else h += '<p>Try out berikutnya ' + E.tglIndo(M.berikut) + ', dibuka ' + HARI_TO + '.</p><button class="tipis" data-go="tryout">Lihat nilai try out</button>';
    return h + '</div>';
  }
  function selesaiTryout() {
    var B = S.berjalan, tes = B.tes, m = tes.mapel, benar = 0;
    tes.items.forEach(function (it, i) { if (E.catat(it, B.jawab[i], 'tryout')) benar++; });
    S.tryout = S.tryout || {};
    var r = S.tryout[tes.kunci] = S.tryout[tes.kunci] || {}, lama = E.nilaiTryout(r, m);
    if (typeof r.mat === 'number' || typeof r.bi === 'number') r = S.tryout[tes.kunci] = {};
    r[m] = { benar: benar, soal: tes.items.length, detik: Math.max(0, tes.waktu[m] - B.sisa[m]), tgl: E.hariIni() };
    if (tes.kunci === 'uji' && lama != null) r[m].lalu = lama;  // mode uji: bandingkan dengan percobaan sebelumnya
    S.terakhir = { tes: tes, jawab: B.jawab };
    S.berjalan = null; E.cekLencana(); E.simpan();
    APP.ke('tryout', { baru: tes.kunci });
  }
  V.tryout = function (arg) {
    var M = E.tryoutMinggu(), kunci = arg && arg.baru || M.tampil, bisa = M.buka && kunci === M.kunci && terbuka();
    var h = '<h1>📝 Try Out Akhir Pekan</h1><p class="kecil">' + (M.uji ? 'Mode uji: bisa dicoba kapan saja dan diulang. Nilainya terpisah dari try out sungguhan.' :
      M.buka ? 'Dibuka ' + HARI_TO + '. Tiap mapel dikerjakan sekali.' : 'Try out berikutnya ' + E.tglIndo(M.berikut) + ', dibuka ' + HARI_TO + '.') + '</p>';
    if (!terbuka()) {
      tampil(h + '<div class="kartu terkunci"><p>Tiap akhir pekan anak mengerjakan try out seperti ujian TKA asli: Matematika 30 soal dan Bahasa Indonesia 30 soal, masing-masing 75 menit. Nilainya dibandingkan dengan pekan lalu.</p><p>Try out ini khusus untuk pengguna program 100 hari.</p><button class="utama" data-go="beli">Lihat cara membuka</button></div><button class="tipis" data-go="beranda">Ke beranda</button>');
      return;
    }
    h += '<div class="kartu"><h2>' + (kunci === 'uji' ? 'Try out uji' : 'Pekan ' + E.tglIndo(kunci)) + '</h2>';
    MAPEL_TO.forEach(function (m) { h += barisTO(kunci, m, bisa); });
    h += '<p class="kecil">Nilai 0 sampai 100 untuk tiap mapel, dibandingkan dengan nilaimu pekan lalu.</p></div>';
    if (S.terakhir && S.terakhir.tes.jenis === 'tryout' && S.terakhir.tes.kunci === kunci) h += '<button class="tipis" data-act="lihatBahas">Lihat pembahasan ' + namaTO(S.terakhir.tes.mapel || 'mat') + '</button> ';
    var ks = Object.keys(S.tryout || {}).filter(function (k) { return k !== 'uji'; }).sort().reverse().slice(0, 8);
    if (ks.length) h += '<div class="kartu"><h2>Nilai pekan-pekan sebelumnya</h2><table class="papan"><tr><th>Pekan</th><th>Mat</th><th>B. Indo</th></tr>' + ks.map(function (k) {
      var a = E.nilaiTryout(S.tryout[k], 'mat'), b = E.nilaiTryout(S.tryout[k], 'bi');
      return '<tr><td>' + E.tglIndo(k) + '</td><td>' + (a == null ? '–' : a) + '</td><td>' + (b == null ? '–' : b) + '</td></tr>';
    }).join('') + '</table></div>';
    h += '<button class="tipis" data-go="beranda">Ke beranda</button>';
    tampil(h);
  };
  // ---------- pelaksana tes dan latihan ----------
  function detak() { var B = S.berjalan; if (!B) return; var t = E.jam(); if (B.t) B.ms = (B.ms || 0) + Math.max(0, Math.min(t - B.t, 240000)); B.t = t; }
  function mulaiTes(tes) {
    var secs = tes.waktu ? ['mat', 'bi'].filter(function (m) { return tes.items.some(function (i) { return i.mapel === m; }); }) : null;
    S.berjalan = { tes: tes, idx: 0, jawab: tes.items.map(function () { return null; }), cek: tes.items.map(function () { return false; }), sisa: tes.waktu ? { mat: tes.waktu.mat, bi: tes.waktu.bi } : null, bagian: secs ? secs[0] : null, mulai: E.hariIni() };
    if (secs) S.berjalan.idx = idxAwalBagian(secs[0]);
    detak(); E.simpan(); APP.ke('tes');
  }
  function idxAwalBagian(m) { var its = S.berjalan.tes.items; for (var i = 0; i < its.length; i++) if (its[i].mapel === m) return i; return 0; }
  function idxBagian() { var B = S.berjalan; return B.tes.items.map(function (it, i) { return i; }).filter(function (i) { return !B.bagian || B.tes.items[i].mapel === B.bagian; }); }
  function jam(d) { d = Math.max(0, d); return Math.floor(d / 60) + ':' + ('0' + (d % 60)).slice(-2); }

  V.tes = function () {
    if (timer) { clearInterval(timer); timer = null; }
    var B = S.berjalan; if (!B) return APP.ke('beranda');
    var tes = B.tes, it = tes.items[B.idx], latihan = !!tes.latihan, sudahCek = B.cek[B.idx], jw = B.jawab[B.idx];
    var daftar = idxBagian(), pos = daftar.indexOf(B.idx);
    var h = '<div class="tes-atas"><button class="tipis kecil" data-act="keluarTes">✕ Simpan & keluar</button><span>' + esc(tes.nama) + '</span>' +
      (B.sisa ? '<span id="waktu" class="waktu">⏱ ' + jam(B.sisa[B.bagian]) + '</span>' : '<span></span>') + '</div>';
    h += '<div class="progres"><div style="width:' + Math.round(100 * (pos + 1) / daftar.length) + '%"></div></div>';
    h += '<div class="kecil">' + (B.bagian ? TKA.MAPEL[B.bagian].nama + ' · ' : '') + 'Soal ' + (pos + 1) + ' dari ' + daftar.length + (latihan ? ' · ' + (it.buka ? '🤸 Pemanasan · ' : '') + TKA.MATERI[it.materi].nama : '') + (it.kembar ? ' · soal kembaran' : '') + '</div>';
    if (pos === 0 && !latihan && !S.tes.length) h += '<div class="info">👋 <b>Cara mengerjakan:</b> pilih jawaban, lalu tekan <b>Berikutnya</b>. Ketuk nomor di bawah untuk pindah soal. Boleh tekan <b>Simpan &amp; keluar</b> dan lanjut nanti.</div>';
    if (pos === 0 && latihan && !Object.keys(S.harian).some(function (d) { return S.harian[d].dosis; })) h += '<div class="info">👋 <b>Cara latihan:</b> pilih jawaban, lalu tekan <b>Periksa</b>. Kalau bingung, tekan <b>Petunjuk</b>. Pembahasan langsung muncul setelah diperiksa.</div>';
    if (it.bacaan) {
      var bc = TKA.bacaan(it.bacaan);
      var buka = B.idx === 0 || tes.items[B.idx - 1].bacaan !== it.bacaan;
      h += '<details class="bacaan"' + (buka ? ' open' : '') + '><summary>📄 Bacaan: ' + esc(bc.judul) + '</summary>' + bc.isi.map(isiPar).join('') + '</details>';
    }
    h += '<div class="soal">' + it.teks + '</div>';
    if (it.tipe === 'pg' || it.tipe === 'pgk') {
      if (it.tipe === 'pgk') h += '<div class="kecil petunjuk">Pilih semua jawaban yang benar.</div>';
      h += '<div class="opsi">' + it.opsi.map(function (o, i) {
        var dipilih = it.tipe === 'pg' ? jw === i : (jw || []).indexOf(i) >= 0, kls = dipilih ? ' dipilih' : '';
        if (sudahCek) kls += o.ok ? ' benar' : dipilih ? ' salah' : '';
        return '<button class="pilih' + kls + '" data-act="pilih" data-i="' + i + '"' + (sudahCek ? ' disabled' : '') + '><span class="huruf">' + (it.tipe === 'pgk' ? (dipilih ? '☑' : '☐') : 'ABCDE'[i]) + '</span><span>' + o.t + '</span></button>';
      }).join('') + '</div>';
    } else {
      h += '<table class="bs"><tr><th>Pernyataan</th><th>Benar</th><th>Salah</th></tr>' + it.pernyataan.map(function (p, i) {
        var v = jw ? jw[i] : null, cls = sudahCek ? (v === p.ok ? 'benar' : 'salah') : '';
        return '<tr class="' + cls + '"><td>' + p.t + '</td>' + [true, false].map(function (b) {
          return '<td><button class="bsb' + (v === b ? ' dipilih' : '') + (sudahCek && p.ok === b ? ' kunci' : '') + '" data-act="bs" data-i="' + i + '" data-v="' + b + '"' + (sudahCek ? ' disabled' : '') + '>' + (b ? 'B' : 'S') + '</button></td>';
        }).join('') + '</tr>';
      }).join('') + '</table>';
    }
    var dibantu = !!(B.petunjuk && B.petunjuk[B.idx]);
    if (latihan && !sudahCek && dibantu) h += '<div class="petunjuk-kotak">💡 <b>Petunjuk:</b> ' + petunjukUntuk(it) + '</div>';
    if (latihan && sudahCek) {
      var ok = E.nilai(it, jw), pola = ok ? null : E.polaSalah(it, jw);
      var run = B.beruntun || 0, puji = ['Benar!', 'Hebat!', 'Mantap!', 'Tepat sekali!'][B.idx % 4];
      h += '<div id="umpan" class="umpan ' + (ok ? 'ok' : 'tidak') + (ok && gulirUmpan ? ' rayakan' : '') + '"><b>' + (ok ? (dibantu ? '✅ Benar dengan petunjuk' : '✅ ' + puji + (run >= 2 ? ' ' + run + ' kali berturut-turut 🔥' : '')) + (B.bin && B.bin[B.idx] ? ' <span class="dapat-bintang">+' + B.bin[B.idx] + ' ⭐</span>' : '') : '🤔 Belum tepat, tidak apa-apa') + '</b>' +
        (!ok ? '<div class="kecil">Lihat caranya di bawah, lalu coba soal kembarannya.</div>' : '') +
        (ok && dibantu ? '<div class="kecil">Soal seperti ini akan muncul lagi supaya kamu bisa mengerjakannya tanpa petunjuk.</div>' : '') +
        (pola && TKA.PENYAKIT[pola] ? '<div class="kecil">Kemungkinan penyebab: ' + TKA.PENYAKIT[pola][0] + '</div>' : '') +
        '<div class="bahas">' + it.bahas + '</div>' + (!ok && !it.kembar ? '<button class="tipis" data-act="kembar">Coba soal kembaran</button>' : '') + tombolPelajaran(pola) + '</div>';
    }
    h += '<div class="tes-bawah">';
    if (!latihan) h += '<button class="tipis" data-act="mundur"' + (pos === 0 ? ' disabled' : '') + '>‹ Sebelumnya</button>';
    if (latihan && !sudahCek && !dibantu) h += '<button class="tipis" data-act="petunjuk">💡 Petunjuk</button>';
    if (latihan && !sudahCek) h += '<button class="utama" data-act="periksa"' + (lengkap(it, jw) ? '' : ' disabled') + '>Periksa</button>';
    else if (pos < daftar.length - 1) h += '<button class="utama" data-act="maju">Berikutnya ›</button>';
    else h += '<button class="utama" data-act="selesaiBagian">' + (latihan ? 'Selesai' : (B.bagian === 'mat' && tes.items.some(function (i) { return i.mapel === 'bi'; }) ? 'Selesai bagian Matematika' : 'Kumpulkan')) + '</button>';
    h += '</div>';
    if (!latihan) {
      h += '<div class="nomor">' + daftar.map(function (i, k) { return '<button data-act="loncat" data-i="' + i + '" class="' + (i === B.idx ? 'aktif ' : '') + (lengkap(tes.items[i], B.jawab[i]) ? 'isi' : '') + '">' + (k + 1) + '</button>'; }).join('') + '</div>';
      if (pos < daftar.length - 1) h += '<div class="tengah"><button class="tipis kecil" data-act="selesaiBagian">Kumpulkan bagian ini sekarang</button></div>';
    }
    tampil(h, false);
    if (gulirUmpan) { gulirUmpan = false; var u = el('umpan'); if (u && u.scrollIntoView) setTimeout(function () { u.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); }
    if (B.sisa) {
      timer = setInterval(function () {
        B.sisa[B.bagian]--; var w = el('waktu'); if (w) { w.textContent = '⏱ ' + jam(B.sisa[B.bagian]); w.classList.toggle('mepet', B.sisa[B.bagian] < 300); }
        if (B.sisa[B.bagian] % 15 === 0) E.simpan();
        if (B.sisa[B.bagian] <= 0) { clearInterval(timer); timer = null; toast('Waktu bagian ini habis.'); tutupBagian(); }
      }, 1000);
    }
  };
  function lengkap(it, jw) {
    if (jw == null) return false;
    if (it.tipe === 'pgk') return jw.length > 0;
    if (it.tipe === 'bs') return jw.filter(function (v) { return v === true || v === false; }).length === it.pernyataan.length;
    return true;
  }
  function tutupBagian() {
    var B = S.berjalan, tes = B.tes;
    if (tes.latihan) return selesaiLatihan();
    if (B.bagian === 'mat' && tes.items.some(function (i) { return i.mapel === 'bi'; })) {
      B.bagian = 'bi'; B.idx = idxAwalBagian('bi'); E.simpan(); APP.ke('jeda'); return;
    }
    if (tes.jenis === 'tryout') return selesaiTryout();
    var hasil = E.simpanHasilTes(tes, B.jawab);
    if (tes.lanjutan) E.catatDosis(tes.items.filter(function (it, i) { return E.nilai(it, B.jawab[i]); }).length, tes.items.length, 'dosis');
    hasil.pred = { mat: E.perkiraan('mat'), bi: E.perkiraan('bi') };
    if (tes.jenis === 'diag') S.bukti = buatBukti(tes, B.jawab);
    S.terakhir = { tes: tes, jawab: B.jawab };
    S.berjalan = null; E.simpan();
    var idxH = S.tes.indexOf(hasil);
    if (GERAK) APP.ke('analisis', { idx: idxH, n: tes.items.length }); else APP.ke('hasil', idxH);
  }
  function selesaiLatihan() {
    detak(); var B = S.berjalan, b = 0, n = 0;
    B.tes.items.forEach(function (it, i) { if (B.cek[i]) { n++; if (E.nilai(it, B.jawab[i])) b++; } });
    var jenis = B.tes.jenis; S.berjalan = null;
    var rekorBaru = jenis === 'tantangan' && b > (S.rekor || 0); if (rekorBaru) S.rekor = b;
    E.catatDosis(b, n, jenis, B.ms);
    var bm = 0, nm = 0; B.tes.items.forEach(function (it, i) { if (B.cek[i] && it.mapel === 'mat' && !it.buka) { nm++; if (E.nilai(it, B.jawab[i])) bm++; } });
    var tawar = jenis !== 'tantangan' && E.kkCatatMisi(bm, nm);
    var bebas = jenis === 'ekstra' || jenis === 'ulang', tebus = bebas && n >= 5 && E.susulanBoleh() && E.tebusHari();
    APP.ke('hasilLatihan', { b: b, n: n, jenis: jenis, rekor: rekorBaru, bintang: B.bintang || 0, tawarKK: tawar, bebas: bebas, tebus: tebus });
  }
  V.jeda = function () {
    tampil('<div class="tengah"><div class="logo">💧</div><h1>Bagian Matematika selesai</h1><p>Istirahat sebentar, minum air, lalu lanjut ke Bahasa Indonesia. Waktu belum berjalan sampai kamu menekan tombol.</p><button class="utama" data-act="lanjut">Mulai Bahasa Indonesia</button></div>', false);
  };

  // ---------- hasil ----------
  // ---------- hasil cek gratis: simpan tanpa nama dan kirim ke admin ----------
  function lemahTes(t) { return TKA.URUT_MATERI.filter(function (m) { var pm = t.perMateri[m]; return pm && pm.n && pm.b / pm.n < 0.5; }).map(function (m) { return TKA.MATERI[m].nama; }); }
  function dataHasil(t) {
    var p = t.pred || {}, P = S.profil || {};
    var wa = (TKA.hasilTes && TKA.hasilTes.waRef()) || P.wa || '';
    return { kode: t.kodeHasil, jenjang: 'smp', nilaiMat: p.mat ? p.mat.nilai : null, nilaiBi: p.bi ? p.bi.nilai : null,
      benarMat: t.skor.mat.b, soalMat: t.skor.mat.n, benarBi: t.skor.bi.b, soalBi: t.skor.bi.n, lemah: lemahTes(t),
      nama: P.tanpaNama ? '' : (P.nama || ''), kota: P.kota || '', wa: wa };
  }
  function infoSertifikat(t, idx) {
    var p = t.pred || {}, P = S.profil || {};
    var noLap = 'TKA-' + String(t.tgl || '').replace(/-/g, '').slice(2) + '-' + ('0' + (idx + 1)).slice(-2);
    return {
      jenjang: 'smp', nama: P.nama || 'Siswa', kota: P.kota || 'Indonesia',
      nilaiMat: p.mat ? p.mat.nilai : null, nilaiBi: p.bi ? p.bi.nilai : null,
      rataMat: Math.round(E.RATA_NASIONAL.mat), rataBi: Math.round(E.RATA_NASIONAL.bi),
      tgl: E.tglIndo(t.tgl), noLap: noLap
    };
  }
  var sertifikatAktif = null;
  function catatHasil(t) {
    if (!TKA.hasilTes || t.jenis !== 'diag' || !t.kilat) return;
    if (!t.kodeHasil) { t.kodeHasil = TKA.hasilTes.kodeBaru(); E.simpan(); }
    if (!t.hasilTersimpan) TKA.hasilTes.simpan(dataHasil(t)).then(function (ok) { if (ok) { t.hasilTersimpan = 1; E.simpan(); } });
  }
  function kuatTes(t) { return TKA.URUT_MATERI.filter(function (m) { var pm = t.perMateri[m]; return pm && pm.n && pm.b / pm.n >= 0.75; }).map(function (m) { return TKA.MATERI[m].nama; }); }
  function pesanAdmin(t) {
    var kuat = kuatTes(t), lemah = lemahTes(t), P = S.profil || {}, x = "Halo Kak Zahra, ini hasil tes awal " + (P.tanpaNama || !P.nama ? "anak saya" : P.nama) + (P.kota ? " dari " + P.kota : "") + " (SMP).";
    if (kuat.length) x += "\nSudah bagus: " + kuat.join("; ");
    if (lemah.length) x += "\nPerlu dilatih: " + lemah.join("; ");
    return x + "\nKode hasil: " + t.kodeHasil + "\n\nRef: PEMBELI";
  }
  function pesanOrtuHasil(t) {
    var P = S.profil || {}, nama = P.nama || 'Siswa', x = 'Hasil Cek Kilat TKA SMP — ' + nama + (P.kota ? ' (' + P.kota + ')' : '') + ':\n';
    ['mat', 'bi'].forEach(function (m) {
      var st = E.statusMapel(m);
      if (st && st.p) x += '• ' + TKA.MAPEL[m].nama + ': ' + st.p.nilai + ' (rata-rata nasional ' + Math.round(st.rata) + ')\n';
    });
    var lemah = lemahTes(t);
    if (lemah.length) x += '• Perlu dilatih: ' + lemah.join(', ') + '\n';
    x += '\nIni baru sebagian hasil (12 dari 30 soal diagnosa lengkap). Lihat cara memperbaikinya (15 menit/hari):\nhttps://tka.imamupayanto.web.id/landing/';
    return x;
  }
  // Pesan WA sesudah tes gratis (calon pembeli). Teksnya bisa diubah dari admin landing (bagian smp).
  var ISI_SMP = {
    label_tanya_hasil: '💬 Tanya dulu', pesan_tanya_hasil: 'Halo Kak, anak saya udah tes, saya mau tanya dulu soal aplikasinya.',
    label_promo_hasil: '🔥 Ambil promo', pesan_promo_hasil: 'Halo Kak, anak saya udah tes. {skor}. {mapel} perlu dikejar. Saya mau ambil promonya.'
  };
  (function () {
    try {
      var c = TKA.SUPABASE; if (!c || !c.URL || !window.fetch) return;
      var h = { apikey: c.KUNCI, 'Content-Type': 'application/json' }; if (/^eyJ/.test(c.KUNCI)) h.Authorization = 'Bearer ' + c.KUNCI;
      fetch(c.URL.replace(/\/+$/, '') + '/rest/v1/rpc/ambil_isi_landing', { method: 'POST', headers: h, body: '{}' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          var isi = j && j.isi, x = isi && isi.smp; if (x) for (var k in ISI_SMP) if (typeof x[k] === 'string' && x[k].trim()) ISI_SMP[k] = x[k].trim();
          // Harga, kuota dan batas promo ikut admin landing, sama dengan landing.
          var pr = isi && isi.promo, J = TKA.JUAL, ok = function (v) { return typeof v === 'number' && isFinite(v) && v >= 0; };
          if (!pr || !J) return;
          if (ok(pr.normal) && pr.normal > 0) J.HARGA_NORMAL = pr.normal;
          if (ok(pr.harga) && pr.harga > 0) J.PROMO.HARGA = pr.harga;
          if (ok(pr.kuota)) J.PROMO.KUOTA = pr.kuota;
          if (ok(pr.terjual)) J.PROMO.TERJUAL = pr.terjual;
          if (typeof pr.sampai === 'string' && !isNaN(Date.parse(pr.sampai))) J.PROMO.SAMPAI = pr.sampai;
          if (typeof pr.label === 'string' && pr.label.trim()) J.PROMO.LABEL = pr.label.trim();
          if (isi.tampil && isi.tampil.promo === false) J.PROMO.SAMPAI = '2000-01-01T00:00:00+07:00';
          var p = TKA.promo(); J.HARGA = p.harga; J.HARGA_CORET = p.aktif ? p.normal : 0;
          if (layar === 'beli') APP.ke('beli');
        }, function () {});
    } catch (e) {}
  })();
  function pesanHasil(t, jenis) {
    var nilai = ['mat', 'bi'].map(function (m) { var st = E.statusMapel(m); return st && st.p ? { m: TKA.MAPEL[m].nama, n: st.p.nilai } : null; }).filter(Boolean);
    var skor = nilai.length ? 'Skornya ' + nilai.map(function (x) { return x.m + ' ' + x.n; }).join(', ') : 'Sudah ada hasilnya';
    var lemah = nilai.slice().sort(function (a, b) { return a.n - b.n; })[0];
    var x = ISI_SMP[jenis === 'promo' ? 'pesan_promo_hasil' : 'pesan_tanya_hasil'].replace(/\{skor\}/g, skor).replace(/\{mapel\}/g, lemah ? lemah.m : 'Materi yang merah');
    return x + '\nKode hasil: ' + t.kodeHasil + '\n\nRef: ' + (jenis === 'promo' ? 'TES-PROMO' : 'TES-TANYA') + labelIklan();
  }
  // Label iklan (dari utm di alamat landing), disimpan landing; hanya huruf dan angka.
  function labelIklan() { try { var l = (localStorage.getItem('tka_iklan') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 16); return l ? '-' + l : ''; } catch (e) { return ''; } }
  function kartuKirimAdmin(t) {
    if (!t.kodeHasil || !TKA.JUAL) return '';
    if (!terbuka()) return '<div class="kartu"><h2>Mau dibantu kejar nilainya?</h2><p class="kecil">Chat Admin di WhatsApp. Kode hasil: <b>' + t.kodeHasil + '</b></p>' +
      '<a class="utama besar tombol-wa" href="https://wa.me/' + TKA.JUAL.WA + '?text=' + encodeURIComponent(pesanHasil(t, 'promo')) + '" target="_blank" rel="noopener" data-lacak="InitiateCheckout Contact">' + esc(ISI_SMP.label_promo_hasil) + '</a>' +
      '<p class="tengah" style="margin-top:8px"><a class="tombol tipis" href="https://wa.me/' + TKA.JUAL.WA + '?text=' + encodeURIComponent(pesanHasil(t, 'tanya')) + '" target="_blank" rel="noopener" data-lacak="InitiateCheckout Contact">' + esc(ISI_SMP.label_tanya_hasil) + '</a></p>' +
      '<p class="tengah" style="margin-top:8px"><a class="tombol tipis" href="https://wa.me/?text=' + encodeURIComponent(pesanOrtuHasil(t)) + '" target="_blank" rel="noopener">📲 Kirim rapor ini ke WA Ayah/Bunda</a></p>' +
      '</div>';
    return '<div class="kartu"><h2>Kirim hasil ini</h2><p class="kecil">Kirim ke Admin untuk dibantu baca hasilnya, atau teruskan ke WA Ayah/Bunda. Kode hasil: <b>' + t.kodeHasil + '</b></p>' +
      '<a class="utama besar tombol-wa" href="https://wa.me/' + TKA.JUAL.WA + '?text=' + encodeURIComponent(pesanAdmin(t)) + '" target="_blank" rel="noopener">💬 Kirim hasil ke Admin</a>' +
      (!terbuka() ? '<p class="tengah" style="margin-top:8px"><a class="tombol tipis" href="https://wa.me/?text=' + encodeURIComponent(pesanOrtuHasil(t)) + '" target="_blank" rel="noopener">📲 Kirim rapor ini ke WA Ayah/Bunda</a></p>' : '') +
      '</div>';
  }
  V.hasil = function (i) {
    var idx = i == null ? S.tes.length - 1 : i, t = S.tes[idx]; if (!t) return APP.ke('beranda');
    catatHasil(t);
    sertifikatAktif = infoSertifikat(t, idx);
    var z = zonaTerburuk(), merahM = ['mat', 'bi'].filter(function (m) { var s = E.statusMapel(m); return s && s.zona === 'merah'; }).map(function (m) { return TKA.MAPEL[m].nama; });
    var JUDUL = { merah: [ikon('stetoskop'), 'Ini titik awalmu, ayo mulai!', '<b>' + merahM.join(' dan ') + '</b> masih perlu dilatih (di bawah rata-rata). Penyebabnya sudah ketemu, jadi latihannya bisa tepat sasaran.'],
      kuning: [ikon('perisai'), 'Cukup, tapi belum aman', 'Sudah di atas rata-rata, tapi masih bisa turun. Ayo naikkan lagi!'],
      hijau: [ikon('bintang'), 'Hasil yang bagus!', 'Jauh di atas rata-rata. Pertahankan!'] }[z] || [ikon('stetoskop'), 'Hasil pemeriksaan', ''];
    var noLap = 'TKA-' + String(t.tgl || '').replace(/-/g, '').slice(2) + '-' + ('0' + (idx + 1)).slice(-2);
    var h = '<div class="vonis zona-' + z + (z === 'merah' ? ' lembut' : '') + '"><div class="v-kop"><span>Laporan ' + esc(t.nama).toLowerCase() + '</span><span>No. ' + noLap + '</span></div>' +
      '<div class="v-ikon">' + JUDUL[0] + '</div><div class="kecil">' + esc(S.profil.nama) + (S.profil.kota ? ' · ' + esc(S.profil.kota) : '') + ' · ' + E.tglIndo(t.tgl) + '</div><h1>' + JUDUL[1] + '</h1><p>' + JUDUL[2] + '</p></div>';
    var adaPred = t.pred && (t.pred.mat || t.pred.bi);
    if (adaPred) h += '<div class="kartu gauge-kartu"><div class="m-label">Perkiraan nilai TKA</div><div class="gauge-baris">' + ['mat', 'bi'].map(function (m) {
      var s = t.skor[m]; return s.n ? meteranBulat(m, t.pred[m], s.b + ' dari ' + s.n + ' soal benar', t.jenis === 'diag') : ''; }).join('') + '</div><div class="kecil tengah">Garis tipis di busur = rata-rata nasional ' + E.RATA_NASIONAL.tahun + '</div></div>';
    else h += '<div class="skor">' + ['mat', 'bi'].map(function (m) { var s = t.skor[m]; return s.n ? '<div><span>' + TKA.MAPEL[m].ikon + ' ' + TKA.MAPEL[m].nama + '</span><b>' + s.b + '/' + s.n + '</b><span>soal benar</span></div>' : ''; }).join('') + '</div>';
    if (t.jenis === 'diag') h += kartuDalamApp(true) + '<div class="info">' + (t.kilat ? '📌 <b>Ini baru sebagian hasil (12 dari 30 soal diagnosa lengkap).</b> Materi yang merah sudah menunjukkan kelemahan paling mendesak—18 soal lanjutan dan peta kelemahan penuh terbuka di paket lengkap.'
      : 'Pemeriksaan lengkap selesai. Semua kelemahan sudah dipetakan untuk latihan harianmu.') + '</div>';
    if (t.jenis === 'diag' && TKA.hasilTes && TKA.hasilTes.kartuSertifikat) h += TKA.hasilTes.kartuSertifikat(sertifikatAktif);
    var sebelum = S.tes.slice(0, idx).filter(function (x) { return x.pred; }).pop();
    if (sebelum && t.pred) {
      var naik = ['mat', 'bi'].map(function (m) { return t.pred[m] && sebelum.pred[m] ? { m: m, d: t.pred[m].nilai - sebelum.pred[m].nilai } : null; }).filter(Boolean);
      h += '<div class="kartu perubahan">' + naik.map(function (x) { return '<div class="' + (x.d > 0 ? 'naik' : x.d < 0 ? 'turun' : '') + '">' + TKA.MAPEL[x.m].ikon + ' ' + TKA.MAPEL[x.m].nama + ': <b>' + (x.d > 0 ? '▲ naik ' + x.d : x.d < 0 ? '▼ turun ' + (-x.d) : 'tetap') + '</b>' + (x.d ? ' poin' : '') + ' dari pemeriksaan sebelumnya</div>'; }).join('') + '</div>';
    }
    if (!adaPred) h += '<div class="kartu"><h2>Perkiraan nilai TKA-mu</h2>' + meteran('mat') + meteran('bi') + '</div>';
    h += '<div class="kartu"><h2>Hasil per materi</h2><p class="kecil">Hijau sudah dikuasai, kuning cukup, merah perlu dilatih.</p>' + TKA.URUT_MATERI.filter(function (m) { return t.perMateri[m]; }).map(function (m) {
      var pm = t.perMateri[m], p = pm.b / pm.n, st = p >= 0.75 ? 'hijau' : p >= 0.5 ? 'kuning' : 'merah';
      return '<div class="materi-baris"><span>' + TKA.MATERI[m].ikon + '</span><span>' + TKA.MATERI[m].nama + '<span class="u-bar b-' + st + '"><i style="width:' + Math.max(4, Math.round(p * 100)) + '%"></i></span></span><b>' + pm.b + ' dari ' + pm.n + '</b></div>';
    }).join('') + '</div>';
    if (t.jenis === 'diag') h += kartuBukti();
    var cnt = {}; S.riwayat.forEach(function (x) { if (x.x && x.s === t.jenis && x.d === t.tgl && TKA.PENYAKIT[x.x]) cnt[x.x] = (cnt[x.x] || 0) + 1; });
    var kl = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 3).map(function (k) { return { nama: TKA.PENYAKIT[k][0], resep: TKA.PENYAKIT[k][1] }; });
    if (kl.length) h += '<div class="kartu"><h2>Kebiasaan salahmu</h2>' + kl.map(function (k, j) { return '<div class="keluhan"><b>' + (j + 1) + '. ' + k.nama + '</b><div class="kecil">✅ Cara memperbaikinya: ' + k.resep + '</div></div>'; }).join('') + '</div>';
    var sisaH = Math.max(0, E.sisaHari());
    if (!terbuka()) h += '<div class="kartu resep"><h2>Langkah berikutnya</h2><p>' + (sisaH ? '<b>TKA tinggal ' + sisaH + ' hari lagi.</b> ' : '') + 'Hasil di atas baru 12 dari 30 soal diagnosa lengkap. Buka paket penuh untuk 18 soal lanjutan + latihan harian 15 menit yang fokus di materi lemah.</p>' +
      '<button class="utama besar" data-go="beli">' + tombolBeli() + '</button>' +
      '<p class="tengah" style="margin-top:8px"><button class="tipis" data-act="bukaPelajaran" data-id="' + PELAJARAN_GRATIS + '">👀 Intip 1 contoh pelajaran gratis</button></p></div>';
    else if ((E.kkTentukan(), E.kkAktif())) h += '<div class="kartu resep"><h2>⚡ Mulai dengan Kelas Kilat Berhitung</h2><p>Asah kecepatan berhitungmu dulu, biar soal TKA nanti terasa ringan! Cukup 3 putaran singkat sehari, ±2 menit per putaran.</p><button class="utama besar" data-act="kkMulai">Mulai putaran 1</button></div>';
    else h += '<div class="kartu resep"><h2>📅 Rencana latihan</h2><p>Setiap hari ±15 menit, jumlah soalnya menyesuaikan kecepatanmu. Soal yang salah akan diulang sampai kamu bisa.</p>' +
      (E.dosisSelesai() ? '' : '<button class="utama besar" data-act="mulaiDosis">Mulai latihan pertama</button>') + '</div>';
    h += kartuKirimAdmin(t);
    if (S.terakhir) h += '<button class="tipis" data-act="lihatBahas">Lihat pembahasan semua soal</button> ';
    h += (terbuka() ? '<button class="tipis" data-go="ortu">🔒 Laporan untuk orang tua</button> ' : '') + '<button class="' + (terbuka() ? 'utama' : 'tipis') + '" data-go="beranda">Ke beranda</button>';
    tampil(h);
    tampilLencanaBaru();
  };
  V.bahas = function () {
    var T = S.terakhir; if (!T) return APP.ke('beranda');
    var h = '<h1>Pembahasan</h1><button class="tipis" data-act="kembaliHasil">‹ Kembali</button>', bacaanTerakhir = null;
    T.tes.items.forEach(function (it, i) {
      var jw = T.jawab[i], ok = E.nilai(it, jw), pola = ok ? null : E.polaSalah(it, jw);
      if (it.bacaan && it.bacaan !== bacaanTerakhir) { bacaanTerakhir = it.bacaan; var bc = TKA.bacaan(it.bacaan); h += '<details class="bacaan"><summary>📄 ' + esc(bc.judul) + '</summary>' + bc.isi.map(isiPar).join('') + '</details>'; }
      h += '<div class="kartu ' + (ok ? 'garis-hijau' : 'garis-merah') + '"><div class="kecil">' + (i + 1) + '. ' + TKA.MATERI[it.materi].nama + ' · ' + (ok ? '✅ benar' : jw == null ? '⬜ tidak dijawab' : '❌ salah') + '</div><div class="soal">' + it.teks + '</div>';
      if (it.tipe === 'bs') h += '<ul>' + it.pernyataan.map(function (p, j) { return '<li>' + p.t + ' <b>' + (p.ok ? 'Benar' : 'Salah') + '</b>' + (jw && jw[j] !== p.ok ? ' (jawabanmu: ' + (jw[j] === true ? 'Benar' : jw[j] === false ? 'Salah' : '-') + ')' : '') + '</li>'; }).join('') + '</ul>';
      else h += '<div class="kecil">Jawaban benar: ' + it.opsi.filter(function (o) { return o.ok; }).map(function (o) { return o.t; }).join('; ') + '</div>' + (jw != null && !ok ? '<div class="kecil">Jawabanmu: ' + (it.tipe === 'pg' ? it.opsi[jw].t : jw.map(function (k) { return it.opsi[k].t; }).join('; ')) + '</div>' : '');
      if (pola && TKA.PENYAKIT[pola]) h += '<div class="kecil merah-t">Pola kesalahan: ' + TKA.PENYAKIT[pola][0] + '</div>' + tombolPelajaran(pola);
      h += '<div class="bahas">' + it.bahas + '</div></div>';
    });
    tampil(h);
  };
  V.hasilLatihan = function (r) {
    var rt = E.runtutan(), pr = r.n ? r.b / r.n : 0, misi = r.jenis === 'dosis' || r.jenis === 'susulan', L = E.levelBaru();
    var pujian = pr >= 0.8 ? 'Luar biasa!' : pr >= 0.5 ? 'Bagus, terus berlatih!' : 'Tidak apa-apa, justru dari salah kita belajar.';
    var h = bannerLevel(L) + '<div class="tengah"><div class="logo">' + (r.jenis === 'dosis' ? '🎉' : r.jenis === 'susulan' ? '⏪' : '💪') + '</div>' +
      (misi ? '<div class="m-label">' + (r.jenis === 'susulan' ? 'Satu hari berhasil ditebus' : 'Misi hari ini selesai') + '</div>' : r.bebas ? '<div class="m-label">🎯 Latihan Bebas</div>' : '') +
      '<h1>' + pujian + '</h1>' + cincin(pr, '<b>' + r.b + '</b><small>dari ' + r.n + '</small>', pr >= 0.8 ? 'var(--hijau)' : pr >= 0.5 ? 'var(--oranye)' : 'var(--merah)') + '<p>soal benar</p>' +
      (r.bintang ? '<p class="streak-besar">⭐ +' + r.bintang + ' bintang</p>' : '') +
      (misi ? '<p class="streak-besar">🔥 ' + rt + ' hari beruntun</p>' : '') +
      (r.tebus ? '<p class="streak-besar">⏪ Satu hari bolong ikut tertebus!</p>' : '') +
      (pr < 1 ? '<p class="kecil">Soal yang salah akan muncul lagi besok, lalu 3 dan 7 hari lagi. Itu cara paling ampuh supaya tidak lupa.</p>' : '') + '</div>';
    if (r.tawarKK && !E.kkAktif()) h += '<div class="kartu sorot" id="kk-tawar"><div class="m-label">⚡ Kelas Kilat Berhitung</div><h2>Mau asah kecepatan berhitung dulu?</h2><p>Biar soal TKA nanti terasa ringan! Cukup 3 putaran singkat sehari, ±2 menit per putaran. Misi TKA menunggu sampai kamu siap.</p><button class="utama" data-act="kkIkut">Ikut Kelas Kilat</button> <button class="tipis" data-act="kkNanti">Nanti saja</button></div>';
    if (r.bebas) h += '<div class="tengah"><button class="utama besar" data-go="bebas">Latihan lagi</button><button class="tipis" data-go="beranda">Ke beranda</button></div>';
    else h += '<div class="tengah"><button class="utama" data-go="beranda">Ke beranda</button>' + (E.kkAktif() || r.tawarKK ? '' : '<button class="tipis" data-go="bebas">🎯 Latihan Bebas</button>') + '</div>';
    tampil(h);
    if (r.jenis === 'dosis' || r.jenis === 'susulan' || r.tebus || L) { konfeti(); bunyi('selesai'); }
    tampilLencanaBaru();
  };

  V.bebas = function () {
    if (E.kkAktif() || !E.diagSelesai()) return APP.ke('beranda');
    var lemah = E.peringkatLemah()[0].m, nU = E.ulangJatuhTempo().length;
    var h = '<h1>🎯 Latihan Bebas</h1><p>Latih sebanyak kamu mau. Tiap jawaban benar dapat ⭐, jadi makin rajin makin cepat naik level.</p>';
    if (!E.dosisSelesai()) h += '<div class="info">Misi hari ini belum selesai. Kerjakan misinya dulu, ya! <button class="tautan" data-act="mulaiDosis">Mulai misi</button></div>';
    h += '<div class="kejar"><button class="k-tombol" data-act="latih" data-m="' + lemah + '"><span class="k-ikon">' + TKA.MATERI[lemah].ikon + '</span><span><b>Materi terlemahku</b><small>' + TKA.MATERI[lemah].nama + ', 5 soal</small></span></button>' +
      '<button class="k-tombol" data-act="mulaiUlang"' + (nU ? '' : ' disabled') + '><span class="k-ikon">🔁</span><span><b>Ulangi soal yang salah</b><small>' + (nU ? Math.min(10, nU) + ' soal sudah waktunya diulang' : 'Belum ada soal yang waktunya diulang') + '</small></span></button></div>';
    h += '<div class="kartu"><h2>📚 Pilih materi sendiri</h2><p class="kecil">5 soal dari materi yang kamu pilih.</p>' + ['mat', 'bi'].map(function (mp) {
      return '<div class="m-label">' + TKA.MAPEL[mp].ikon + ' ' + TKA.MAPEL[mp].nama + '</div><div class="b-materi">' + TKA.URUT_MATERI.filter(function (m) { return TKA.MATERI[m].mapel === mp; }).map(function (m) {
        return '<button data-act="latih" data-m="' + m + '">' + titik(m) + '<span>' + TKA.MATERI[m].ikon + ' ' + PENDEK[m] + '</span></button>'; }).join('') + '</div>';
    }).join('') + '</div><button class="tipis" data-go="beranda">‹ Ke beranda</button>';
    tampil(h);
  };
  // ---------- Kelas Kilat Berhitung ----------
  V.kilat = function () {
    if (!KR && !E.kkAktif()) return APP.ke('beranda');
    if (!KR) KR = E.kkPutaran();
    if (KR.hasil) return hasilKK();
    var q = KR.soal[KR.i];
    var h = '<div class="tes-atas"><button class="tipis kecil" data-act="kkKeluar">✕ Keluar</button><span>⚡ Kelas Kilat</span><span class="kk-bintang">⭐ ' + KR.bintang + '</span></div>' +
      '<div class="progres"><div style="width:' + Math.round(100 * (KR.i + 1) / KR.soal.length) + '%"></div></div>' +
      '<div class="kecil">Tahap ' + (KR.tahap + 1) + ' · Soal ' + (KR.i + 1) + ' dari ' + KR.soal.length + '</div>' +
      '<div class="kk-soal">' + (KR.tahap === E.KK_X ? q.teks + '<br>x = <span>?</span>' : q.teks + ' = <span>?</span>') + '</div>' +
      '<div class="kk-opsi">' + q.opsi.map(function (o, i) { return '<button class="kk-pilih" data-act="kkJawab" data-i="' + i + '">' + angKK(o) + '</button>'; }).join('') + '</div><div id="kk-umpan"></div>';
    tampil(h, false);
  };
  function hasilKK() {
    var r = KR.hasil, P = KR, n = P.soal.length, pr = P.benar / n, mnt = Math.floor(P.detik / 60), dtk = P.detik % 60, k = S.kk, L = KR.L;
    var h = bannerLevel(L) + '<div class="tengah"><div class="logo">' + (r.lulus ? '🎓' : r.naik ? '🚀' : pr >= 0.9 ? '🎉' : '💪') + '</div>';
    if (r.lulus) h += '<h1>Kamu lulus Kelas Kilat Berhitung!</h1><p>Hitunganmu sudah kilat. Sekarang kamu siap ke misi TKA!</p>';
    else if (r.naik) h += '<div class="m-label">Naik tahap!</div><h1>Tahap ' + (k.tahap + 1) + ': ' + E.KK_TAHAP[k.tahap] + '</h1>';
    else h += '<h1>' + (pr >= 0.9 ? 'Kilat sekali!' : pr >= 0.6 ? 'Bagus, terus berlatih!' : 'Tidak apa-apa, makin sering makin lancar!') + '</h1>';
    h += cincin(pr, '<b>' + P.benar + '</b><small>dari ' + n + '</small>', pr >= 0.9 ? 'var(--hijau)' : pr >= 0.6 ? 'var(--oranye)' : 'var(--merah)') +
      '<p>soal benar · waktumu ' + (mnt ? mnt + ' menit ' : '') + dtk + ' detik</p>' + (P.bintang ? '<p class="streak-besar">⭐ +' + P.bintang + ' bintang</p>' : '');
    if (!r.lulus) {
      if (r.naik) h += tahapKK(k.tahap);
      else h += '<p class="kecil">' + (k.lb ? 'Sekali lagi dapat ' + E.KK_LULUS + ' benar, kamu naik tahap!' : 'Dapat ' + E.KK_LULUS + ' benar dua kali berturut-turut untuk naik tahap.') + '</p>';
      h += '<div class="kk-hari">Putaran hari ini ' + [0, 1, 2].map(function (i) { return '<i class="' + (i < r.hari ? 'isi' : '') + '"></i>'; }).join('') + '</div>' + (r.cukup ? '<p><b>Latihan hari ini selesai! 🎉</b></p>' : '');
    }
    h += '</div><div class="tengah">';
    if (r.lulus || r.cukup) h += '<button class="utama besar" data-act="kkBeranda">Ke beranda</button>' + (r.lulus ? '' : '<button class="tipis" data-act="kkMulai">Main satu putaran lagi</button>');
    else h += '<button class="utama besar" data-act="kkMulai">Putaran berikutnya</button><button class="tipis" data-act="kkBeranda">Ke beranda</button>';
    tampil(h + '</div>', false);
    if (!KR.dirayakan) { KR.dirayakan = 1; if (r.lulus || r.naik || r.cukup || L || pr >= 0.9) { konfeti(); bunyi('selesai'); } tampilLencanaBaru(); }
  }
  // ---------- peta materi ----------
  // Peta materi berbentuk peta pikiran: TKA SMP -> 2 mapel -> 10 materi
  function kartuPos(m) {
    var k = E.kesehatan(m), pc = k.p == null ? null : Math.round(k.p * 100), M = TKA.MATERI[m];
    return '<div class="pos-info p-' + k.status + '"><div class="baris"><div class="m-judul"><span class="m-ikon">' + M.ikon + '</span><b>' + M.nama + '</b></div><button class="tipis kecil" data-act="tutupPos" aria-label="Tutup">✕</button></div>' +
      '<div class="pi-status"><span class="titik" style="background:' + WARNA[k.status] + '"></span>' + k.label + (pc != null ? ' · ' + pc + '% benar' : '') + '</div>' +
      '<div class="pi-tombol"><button class="utama" data-act="latih" data-m="' + m + '">Latih 5 soal</button><button class="tipis" data-go="belajar" data-arg="' + m + '">📘 Pelajari</button></div></div>';
  }
  V.peta = function () {
    var no = {};
    if (E.diagSelesai()) E.peringkatLemah().filter(function (x) { return x.k.status === 'merah' || x.k.status === 'kuning'; }).slice(0, 3).forEach(function (x, i) { no[x.m] = i + 1; });
    var h = '<h1>Peta Materi</h1><div class="peta-legenda"><span><i class="titik" style="background:var(--hijau)"></i>Kuat</span><span><i class="titik" style="background:var(--kuning)"></i>Hampir</span><span><i class="titik" style="background:var(--merah)"></i>Lemah</span><span><i class="titik" style="background:var(--abu)"></i>Belum dicoba</span></div>';
    h += '<p class="pp-petunjuk">' + (Object.keys(no).length ? 'Mulai dari nomor 1. Ketuk kotaknya untuk latihan.' : 'Ketuk kotak materi untuk latihan.') + '</p>';
    h += '<div class="pp"><div class="pp-akar">🎯 TKA SMP</div><div class="pp-batang"></div><div class="pp-cabang">';
    ['mat', 'bi'].forEach(function (mp) {
      h += '<div class="pp-kol"><div class="pp-mapel">' + TKA.MAPEL[mp].ikon + ' ' + (mp === 'mat' ? 'Matematika' : 'B. Indonesia') + '</div><div class="pp-anak">';
      TKA.URUT_MATERI.filter(function (m) { return TKA.MATERI[m].mapel === mp; }).forEach(function (m) {
        var k = E.kesehatan(m), pc = k.p == null ? null : Math.round(k.p * 100);
        h += '<button class="pp-simpul p-' + k.status + '" data-act="pilihPos" data-m="' + m + '">' + (no[m] ? '<span class="pp-no n' + no[m] + '">' + no[m] + '</span>' : '') +
          '<span class="pp-ikon">' + TKA.MATERI[m].ikon + '</span><span class="pp-teks"><b>' + PENDEK[m] + '</b><small>' + (pc != null ? pc + '% benar' : 'belum dicoba') + '</small></span></button>';
      });
      h += '</div></div>';
    });
    h += '</div></div><div id="pos-lembar" class="pos-lembar"></div>';
    h += '<div class="kartu"><h2>Perkembangan nilaimu</h2>' + grafikRiwayat() + '</div>';
    tampil(h);
  };

  // ---------- Ruang Belajar ----------
  function tombolPelajaran(pola) {
    var P = pola && TKA.pelajaranUntukPola(pola);
    return P ? '<button class="tombol-belajar" data-act="bukaPelajaran" data-id="' + P.id + '">📘 Pelajari cara benarnya: ' + esc(P.judul) + '</button>' : '';
  }
  function barisPelajaran(P) {
    return '<button class="p-baris" data-act="bukaPelajaran" data-id="' + P.id + '"><span>' + esc(P.judul) + '</span><span class="p-tanda">' + (E.sudahBelajar(P.id) ? '✓' : '›') + '</span></button>';
  }
  V.belajar = function (materi) {
    var L = TKA.PELAJARAN, dibaca = L.filter(function (p) { return E.sudahBelajar(p.id); }).length;
    var h = '<h1>📘 Ruang Belajar</h1><p class="kecil">Setiap pelajaran bisa dibaca 3–5 menit: cara yang benar, contoh langkah demi langkah, kesalahan yang sering terjadi, lalu 3 soal latihan.</p>' +
      '<div class="kartu"><div class="baris"><b>Sudah dibaca</b><span>' + dibaca + ' dari ' + L.length + '</span></div><span class="u-bar b-hijau"><i style="width:' + Math.round(100 * dibaca / L.length) + '%"></i></span></div>';
    var daftar = materi ? [materi] : TKA.URUT_MATERI;
    daftar.forEach(function (m) {
      var k = E.kesehatan(m);
      h += '<div class="kartu"><div class="baris"><div class="m-judul"><span class="m-ikon">' + TKA.MATERI[m].ikon + '</span><b>' + TKA.MATERI[m].nama + '</b></div><span class="label-' + k.status + '">' + k.label + '</span></div>' +
        TKA.pelajaranMateri(m).map(barisPelajaran).join('') + '</div>';
    });
    if (!materi) h += '<div class="kartu"><div class="m-judul"><span class="m-ikon">🧭</span><b>Cara mengerjakan soal TKA</b></div>' + TKA.pelajaranMateri(null).map(barisPelajaran).join('') + '</div>';
    else h += '<div class="tengah"><button class="tipis" data-go="belajar">Lihat semua pelajaran</button></div>';
    tampil(h);
  };
  V.pelajaran = function (id) {
    var P = TKA.pelajaran(id); if (!P) return APP.ke(terbuka() ? 'belajar' : 'beli');
    var modeContoh = !terbuka();
    if (!modeContoh) E.tandaiBelajar(id);
    var tombolKembali = modeContoh
      ? '<button class="tipis kecil" data-go="beli">‹ Kembali</button>'
      : (S.berjalan && S.berjalan.tes.latihan ? '<button class="tipis kecil" data-act="lanjut">‹ Kembali ke soal</button>' : '<button class="tipis kecil" data-go="belajar">‹ Ruang Belajar</button>');
    var h = '<div class="tes-atas">' + tombolKembali + '<span></span></div>';
    if (modeContoh) h += '<div class="kartu" style="background:#eff6ff;border:1px solid #bfdbfe"><b>👀 Contoh 1 dari ' + TKA.PELAJARAN.length + ' pelajaran di Ruang Belajar</b><div class="kecil">Begini cara anak dibimbing di setiap materi sebelum mengerjakan latihan harian.</div></div>';
    h += '<div class="pel-kepala"><span class="m-ikon">' + (P.m ? TKA.MATERI[P.m].ikon : '🧭') + '</span><div><div class="m-label">' + (P.m ? TKA.MATERI[P.m].nama : 'Cara mengerjakan soal') + '</div><h1>' + esc(P.judul) + '</h1></div></div>';
    h += '<div class="kartu pel"><h2>💡 Intinya</h2>' + ((TKA.GAMBAR_PELAJARAN || {})[P.id] || '') + P.inti + '</div>';
    P.contoh.forEach(function (c, i) {
      h += '<div class="kartu pel contoh" id="contoh' + i + '"><h2>✏️ Contoh ' + (i + 1) + '</h2><div class="soal">' + c.s + '</div><ol class="langkah">' +
        c.l.map(function (l, k) { return '<li' + (k ? ' class="tutup"' : '') + '>' + l + '</li>'; }).join('') + '</ol>' +
        '<div class="jawab-contoh tutup">Jawaban: <b>' + c.j + '</b></div>' +
        '<button class="tipis kecil" data-act="langkah" data-c="' + i + '">Langkah berikutnya ›</button></div>';
    });
    h += '<div class="kartu pel awas"><h2>⚠️ Hati-hati</h2><p>' + P.awas + '</p></div>';
    h += '<div class="kartu pel tip"><h2>🌟 Tips</h2><p>' + P.tip + '</p></div>';
    if (modeContoh) {
      h += '<div class="kartu misi"><h2>Mau buka semua ' + TKA.PELAJARAN.length + ' pelajaran + latihan harian?</h2><p>Program 100 hari mencakup semua materi TKA, soal salah diulang otomatis, dan try out siap cetak.</p><button class="utama besar" data-go="beli">' + tombolBeli() + '</button></div>';
    } else {
      h += '<div class="kartu misi"><h2>Coba sendiri</h2><p>3 soal untuk memastikan kamu sudah paham caranya.</p><button class="utama besar" data-act="latihPelajaran" data-id="' + P.id + '">Latihan 3 soal</button></div>';
      var lain = TKA.pelajaranMateri(P.m).filter(function (p) { return p.id !== P.id; });
      if (lain.length) h += '<h3>Pelajaran lain di materi ini</h3><div class="kartu">' + lain.map(barisPelajaran).join('') + '</div>';
    }
    tampil(h, !modeContoh && !(S.berjalan && S.berjalan.tes.latihan));
  };
  // ---------- jadwal ----------
  V.jadwal = function () {
    var tka = S.tkaTgl, s = E.sisaHari(), mulai = S.mulai || E.hariIni();
    var h = '<h1>Jadwal Menuju TKA</h1><div class="kartu"><b>TKA: ' + E.tglIndo(tka) + '</b><div class="kecil">' + (s > 0 ? 'Tinggal ' + s + ' hari lagi.' : 'Hari TKA sudah tiba.') + '</div></div>';
    var fase = [['Tahap 1: Perbaiki yang lemah', 'Fokus materi paling lemah', -999, 57], ['Tahap 2: Penguatan', 'Jaga materi yang membaik', 56, 29], ['Tahap 3: Simulasi', 'Simulasi TKA penuh terbuka', 28, 15], ['Tahap 4: Pemantapan', 'Soal campuran semua materi', 14, 1]];
    h += '<div class="kartu"><h2>Tahapan</h2>' + fase.map(function (f) {
      var dari = f[2] === -999 ? mulai : E.tambah(tka, -f[2]), sampai = E.tambah(tka, -f[3]), aktif = s <= (f[2] === -999 ? 9999 : f[2]) && s >= f[3];
      return '<div class="tahap' + (aktif ? ' aktif' : '') + '"><b>' + f[0] + '</b> <span class="kecil">' + (dari <= sampai ? E.tglIndo(dari) + ' – ' + E.tglIndo(sampai) : '') + '</span><div class="kecil">' + f[1] + '</div></div>';
    }).join('') + '</div>';
    // kalender titik
    var awal = S.mulai ? S.mulai : E.hariIni(), hari = E.selisih(awal, tka);
    if (hari > 0 && hari < 400) {
      h += '<div class="kartu"><h2>Kalender belajar</h2><div class="kal">';
      for (var i = 0; i < hari; i++) {
        var d = E.tambah(awal, i), hr = S.harian[d], cls = hr && hr.dosis === 2 ? 'susul' : hr && hr.dosis ? 'selesai' : E.hariRingan(d) ? 'ringan' : d < E.hariIni() ? 'lewat' : d === E.hariIni() ? 'hariini' : '';
        h += '<span class="' + cls + '" title="' + E.tglIndo(d) + '">' + E.keTgl(d).getDate() + '</span>';
      }
      h += '</div><div class="kecil"><span class="kotak selesai"></span> misi selesai <span class="kotak susul"></span> ditebus susulan <span class="kotak ringan"></span> hari ringan <span class="kotak lewat"></span> terlewat</div></div>';
    }
    h += '<div class="kartu"><h2>Hari ringan</h2><p class="kecil">Di hari ringan misinya 5 soal, dan runtutan tidak putus jika terlewat. Tanggal libur dan Ramadhan masih perkiraan, bisa diubah di Pengaturan.</p>' +
      S.ringan.map(function (r) { return '<div>' + esc(r.nama) + ': ' + E.tglIndo(r.dari) + ' – ' + E.tglIndo(r.sampai) + '</div>'; }).join('') + '</div>';
    var kb = E.kontrolBerikut();
    if (kb) h += '<div class="kartu"><h2>Tes kemajuan</h2><p>Setiap 14 hari. Berikutnya: ' + E.tglIndo(kb) + '.</p></div>';
    tampil(h);
  };

  // ---------- lencana ----------
  V.lencana = function () {
    tampil('<h1>Lencana</h1><p class="kecil">Lencana didapat dari kebiasaan belajar, bukan dari bersaing dengan teman.</p><div class="lencana">' + E.LENCANA.map(function (L) {
      var dapat = S.lencana[L[0]];
      return '<div class="' + (dapat ? 'dapat' : 'belum') + '"><div class="ikon">' + L[1] + '</div><b>' + L[2] + '</b><div class="kecil">' + L[3] + '</div>' + (dapat ? '<div class="kecil">' + E.tglIndo(dapat) + '</div>' : '') + '</div>';
    }).join('') + '</div>');
  };

  // ---------- lainnya ----------
  V.lainnya = function () {
    tampil('<h1>Lainnya</h1><div class="menu"><button data-go="ortu">🔒 Dashboard orang tua</button><button data-go="panduan">📖 Panduan untuk orang tua</button><button data-go="lencana">🏅 Lencana</button><button data-go="atur">⚙️ Pengaturan & simpan progres</button><button data-go="tentang">ℹ️ Tentang aplikasi</button></div>');
  };

  // ---------- dashboard orang tua (dikunci PIN) ----------
  var ortuBuka = false;
  function hashPin(p) { return TKA.sha256('ortu:' + p).slice(0, 24); }
  function risikoOrtu() {
    var R = [], a7 = E.hariAktif(7), lama = S.mulai ? Math.min(7, E.selisih(S.mulai, E.hariIni()) + 1) : 0;
    ['mat', 'bi'].forEach(function (m) {
      var st = E.statusMapel(m); if (!st) return;
      if (st.zona === 'merah') R.push({ z: 'merah', t: TKA.MAPEL[m].nama + ' diperkirakan ' + st.p.bawah + '–' + st.p.atas + ', di bawah rata-rata nasional ' + angka(st.rata) + '. Perlu naik sekitar ' + st.gap + ' poin.', a: 'Pastikan latihan harian dikerjakan setiap hari. Target di tes kemajuan berikutnya: ' + st.target + '.' });
      else if (st.zona === 'kuning' && st.p.nilai >= st.rata) R.push({ z: 'jaga', t: TKA.MAPEL[m].nama + ' sudah di atas rata-rata nasional: perkiraan ' + st.p.nilai + ', rata-rata ' + angka(st.rata) + '. Rentangnya ' + st.p.bawah + '–' + st.p.atas + ', jadi masih bisa turun kalau latihan berhenti.', a: 'Jaga latihan rutin supaya tetap di atas.' });
      else if (st.zona === 'kuning') R.push({ z: 'kuning', t: TKA.MAPEL[m].nama + ' belum aman. Perkiraannya ' + st.p.bawah + '–' + st.p.atas + ', rata-rata nasional ' + angka(st.rata) + '.', a: 'Jaga latihan rutin agar tidak turun.' });
    });
    if (lama >= 3 && a7.hari < Math.min(5, lama - 1)) R.push({ z: a7.hari <= 2 ? 'merah' : 'kuning', t: 'Latihan harian baru dikerjakan ' + a7.hari + ' dari ' + lama + ' hari terakhir.', a: 'Pilih jam belajar tetap, misalnya setelah mandi sore. Hari yang terlewat bisa ditebus dengan misi susulan (maksimal 1 per hari).' });
    if (E.kontrolJatuhTempo()) R.push({ z: 'kuning', t: 'Tes kemajuan 2 mingguan sudah waktunya dikerjakan.', a: 'Ingatkan anak mengerjakan tes kemajuan (12 soal) agar perkiraan nilai diperbarui.' });
    var pt = S.tes.filter(function (t) { return t.pred; }).slice(-2);
    if (pt.length === 2) ['mat', 'bi'].forEach(function (m) {
      if (pt[0].pred[m] && pt[1].pred[m] && pt[1].pred[m].nilai - pt[0].pred[m].nilai <= -5) R.push({ z: 'merah', t: 'Perkiraan ' + TKA.MAPEL[m].nama + ' turun ' + (pt[0].pred[m].nilai - pt[1].pred[m].nilai) + ' poin dibanding pemeriksaan sebelumnya.', a: 'Lihat materi berwarna merah di bawah dan dampingi anak saat mengerjakan latihannya.' });
    });
    if (E.sisaHari() <= 28 && E.sisaHari() > 0 && !E.simDikerjakan()) R.push({ z: 'kuning', t: 'Simulasi TKA penuh belum dikerjakan.', a: 'Sediakan waktu tenang 2 × 75 menit, misalnya akhir pekan.' });
    var nU = E.ulangJatuhTempo().length;
    if (nU >= 15) R.push({ z: 'kuning', t: 'Masih ada ' + nU + ' soal yang dulu salah dan belum diulang.', a: 'Ajak anak memilih "Ulangi soal yang salah" setelah latihan harian.' });
    return R;
  }
  function teksOrtu() {
    var a7 = E.hariAktif(7), kl = E.keluhan(3), R = risikoOrtu();
    var t = 'Ringkasan belajar ' + S.profil.nama + ' (Dokter TKA SMP), ' + E.tglIndo(E.hariIni()) + '\n';
    t += '- TKA: ' + E.tglIndo(S.tkaTgl) + ' (H-' + Math.max(0, E.sisaHari()) + ')\n- Latihan 7 hari terakhir: ' + a7.hari + ' dari 7 hari\n- Runtutan: ' + E.runtutan() + ' hari\n';
    ['mat', 'bi'].forEach(function (m) { var st = E.statusMapel(m); if (st) t += '- Perkiraan ' + TKA.MAPEL[m].nama + ': ' + st.p.bawah + '-' + st.p.atas + ' (rata-rata nasional ' + angka(st.rata) + ', ' + (st.gap > 0 ? 'kurang ' + st.gap + ' poin' : 'lebih ' + (-st.gap) + ' poin') + ')\n'; });
    t += '- Materi perlu dilatih: ' + (TKA.URUT_MATERI.filter(function (m) { return E.kesehatan(m).status === 'merah'; }).map(function (m) { return TKA.MATERI[m].nama; }).join(', ') || 'tidak ada') + '\n';
    if (kl.length) t += '- Kebiasaan salah: ' + kl.map(function (k) { return k.nama; }).join('; ') + '\n';
    if (R.length) t += '- Perlu perhatian: ' + R.map(function (r) { return r.t; }).join(' ') + '\n';
    var hariMisi = Object.keys(S.harian).filter(function (d) { return S.harian[d].dosis; }).length;
    var awal = S.tes.filter(function (x) { return x.jenis === 'diag' && x.pred; })[0], kt = S.tes.filter(function (x) { return x.jenis === 'kontrol' && x.pred; }).pop();
    t += '- Hari latihan selesai sejak mulai: ' + hariMisi + ' hari\n';
    if (awal && kt) t += '- Perkiraan awal ke tes kemajuan terakhir: ' + ['mat', 'bi'].map(function (m) { return TKA.MAPEL[m].nama + ' ' + (awal.pred[m] ? awal.pred[m].nilai : '-') + ' ke ' + (kt.pred[m] ? kt.pred[m].nilai : '-'); }).join(', ') + '\n';
    return t;
  }
  V.ortu = function (arg) {
    if (!ortuBuka) {
      var h = '<div class="tengah"><div class="logo">🔒</div><h1>Dashboard Orang Tua</h1>';
      if (!S.ortu || arg === 'lupa') {
        if (arg === 'lupa') h += '<p>Masukkan kode akses pembelian untuk membuat PIN baru.</p><div class="kartu"><label for="o-kode">Kode akses</label><input id="o-kode" placeholder="XXXX-XXXX" autocomplete="off" maxlength="12"><button class="utama" data-act="ortuLupa">Lanjut</button><div id="pesan" class="kecil merah-t"></div></div>';
        else h += '<p>Buat PIN 4 angka. Halaman ini berisi angka dan peringatan untuk Ayah/Bunda, jadi sebaiknya tidak dibuka anak.</p><div class="kartu"><label for="o-pin">PIN baru</label><input id="o-pin" class="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off">' +
          '<label for="o-pin2">Ulangi PIN</label><input id="o-pin2" class="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><button class="utama" data-act="ortuBuatPin">Simpan PIN</button><div id="pesan" class="kecil merah-t"></div></div>';
      } else {
        h += '<p>Masukkan PIN orang tua.</p><div class="kartu"><input id="o-pin" class="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="PIN"><button class="utama" data-act="ortuMasuk">Buka</button><div id="pesan" class="kecil merah-t"></div></div><button class="tipis kecil" data-act="ortuLupaBuka">Lupa PIN?</button>';
      }
      tampil(h + '</div>');
      var inp = el('o-pin') || el('o-kode'); if (inp) { inp.focus(); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') (aksi[el('o-kode') ? 'ortuLupa' : el('o-pin2') ? 'ortuBuatPin' : 'ortuMasuk'])(); }); }
      return;
    }
    var h2 = '<div class="baris"><h1>Dashboard Orang Tua</h1><button class="tipis kecil" data-act="ortuKunci">🔒 Kunci</button></div><div class="kecil">' + esc(S.profil.nama) + ' · ' + E.tglIndo(E.hariIni()) + ' · TKA ' + E.tglIndo(S.tkaTgl) + ' (H-' + Math.max(0, E.sisaHari()) + ')</div>';
    if (!E.diagSelesai()) { tampil(h2 + '<div class="kartu"><p>Belum ada data. Anak perlu menyelesaikan <b>pemeriksaan awal</b> dulu. Setelah itu halaman ini menampilkan posisi nilai terhadap rata-rata nasional, risiko, dan konsistensi belajar.</p></div>'); return; }
    var R = risikoOrtu(), adaMerah = R.some(function (r) { return r.z === 'merah'; }), st = adaMerah ? 'merah' : R.some(function (r) { return r.z !== 'jaga'; }) ? 'kuning' : 'hijau';
    var JUDUL = { merah: ['🚨', 'Perlu tindakan', 'Ada hal yang berisiko menurunkan nilai TKA jika tidak ditangani dalam 2 minggu ini.'], kuning: ['⚠️', 'Perlu dipantau', 'Belajar berjalan, tetapi ada beberapa hal yang perlu diperhatikan.'], hijau: ['✅', 'Sesuai rencana', 'Tidak ada tanda bahaya saat ini. Teruskan pendampingan.'] }[st];
    h2 += '<div class="vonis zona-' + st + '"><div class="v-ikon">' + JUDUL[0] + '</div><h1>' + JUDUL[1] + '</h1><p>' + JUDUL[2] + '</p></div>';
    h2 += kartuKKOrtu();
    if (R.length) h2 += '<div class="kartu"><h2>' + (st === 'hijau' ? 'Yang perlu dijaga' : 'Yang perlu diperhatikan') + '</h2>' + R.map(function (r) { return '<div class="risiko r-' + r.z + '"><b>' + r.t + '</b><div class="kecil">Langkah: ' + r.a + '</div></div>'; }).join('') + '</div>';
    h2 += '<div class="kartu"><h2>Posisi terhadap rata-rata nasional</h2>' + meteran('mat', true) + meteran('bi', true) + '<div class="kecil">Rata-rata nasional dari hasil TKA SMP/MTs ' + E.RATA_NASIONAL.tahun + '. Perkiraan dihitung dari tes dan latihan terakhir, bukan jaminan.</div></div>';
    var a7 = E.hariAktif(7), a14 = E.hariAktif(14);
    h2 += '<div class="kartu"><h2>Konsistensi belajar</h2><div class="angka-grid">' +
      '<div><b>' + a7.hari + '/7</b><span>hari latihan minggu ini</span></div><div><b>' + a14.hari + '/14</b><span>hari latihan 2 minggu</span></div>' +
      '<div><b>' + E.runtutan() + '</b><span>hari beruntun</span></div><div><b>' + a7.soal + '</b><span>soal minggu ini' + (a7.soal ? ', ' + Math.round(100 * a7.benar / a7.soal) + '% benar' : '') + '</span></div></div>' +
      (function (L) { return '<p class="kecil">⭐ <b>Level ' + L.no + ' (' + L.nama + ')</b>, ' + L.bintang + ' bintang. Bintang didapat dari jawaban benar saat latihan dan tidak pernah dikurangi.</p>'; })(E.level()) + '</div>';
    var merah = TKA.URUT_MATERI.filter(function (m) { return E.kesehatan(m).status === 'merah'; });
    h2 += '<div class="kartu"><h2>Materi</h2>' + (merah.length ? '<p>Perlu dilatih: <b>' + merah.map(function (m) { return TKA.MATERI[m].nama; }).join(', ') + '</b>.</p>' : '<p>Tidak ada materi di zona merah.</p>') + petakMateri() + '</div>';
    var kl = E.keluhan(3);
    if (kl.length) h2 += '<div class="kartu"><h2>Kebiasaan salah yang paling sering</h2>' + kl.map(function (k) { return '<div class="keluhan"><b>' + k.nama + '</b> <span class="kecil">(' + k.n + ' kali dalam 3 minggu)</span><div class="kecil">Cara membantu: ' + k.resep + '</div></div>'; }).join('') + '</div>';
    h2 += '<div class="kartu"><h2>Perkembangan</h2>' + grafikRiwayat() + (E.kontrolBerikut() ? '<p class="kecil">Tes kemajuan berikutnya: ' + E.tglIndo(E.kontrolBerikut()) + '.</p>' : '') + '</div>';
    h2 += '<div class="kartu"><h2>Cara mendampingi yang terbukti membantu</h2><ul>' +
      '<li>Jadikan dukungan, bukan tekanan: tanyakan apa yang ia pelajari dan minta ia menjelaskannya kembali.</li>' +
      '<li>Puji usahanya ("kamu rajin 6 hari minggu ini"), bukan kecerdasannya. Hindari membandingkan dengan anak lain.</li>' +
      '<li>Angka di halaman ini untuk Ayah/Bunda. Kepada anak, bicarakan targetnya, bukan kekurangannya.</li>' +
      '<li>Waktu tetap 15–20 menit setiap hari lebih efektif daripada belajar lama sesekali.</li></ul></div>';
    h2 += '<a class="tombol utama" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(teksOrtu()) + '">Bagikan ringkasan lewat WhatsApp</a> <button class="tipis" data-act="cetak">Cetak / simpan PDF</button> <button class="tipis" data-act="ortuGantiPin">Ganti PIN</button>';
    tampil(h2);
  };
  V.atur = function () {
    var h = '<h1>Pengaturan</h1><div class="kartu"><label>Nama panggilan</label><input id="a-nama" value="' + esc(S.profil.nama) + '" maxlength="30">' +
      '<label>Nama sekolah (boleh dikosongkan)</label><input id="a-sekolah" value="' + esc(S.profil.sekolah || '') + '" maxlength="60">' +
      '<label>Tanggal TKA</label><input id="a-tka" type="date" value="' + S.tkaTgl + '"><h2>Hari ringan</h2>';
    S.ringan.forEach(function (r, i) { h += '<div class="ringan-baris"><input data-r="' + i + '" data-k="nama" value="' + esc(r.nama) + '"><input type="date" data-r="' + i + '" data-k="dari" value="' + r.dari + '"><input type="date" data-r="' + i + '" data-k="sampai" value="' + r.sampai + '"></div>'; });
    h += '<button class="utama" data-act="simpanAtur">Simpan pengaturan</button></div>';
    h += '<div class="kartu"><h2>Suara dan getar</h2><p class="kecil">Bunyi pendek saat jawaban diperiksa dan saat misi selesai.</p><button class="tipis" id="t-suara" data-act="suara">' + (S.bisu ? '🔇 Suara mati, ketuk untuk menyalakan' : '🔊 Suara nyala, ketuk untuk mematikan') + '</button></div>';
    h += '<div class="kartu"><h2>Jenjang</h2><p class="kecil">Sekarang: SMP kelas 9. Progres tiap jenjang disimpan terpisah, dan kode akses berlaku untuk keduanya.</p><button class="tipis" data-act="gantiJenjang">Pindah ke SD</button></div>';
    h += '<div class="kartu"><h2>Kode simpan progres</h2><p class="kecil">Semua data ada di perangkat ini saja. Salin kode ini dan simpan (misalnya kirim ke WhatsApp sendiri) untuk cadangan atau pindah perangkat.</p><textarea id="ekspor" readonly>' + E.ekspor() + '</textarea><button class="tipis" data-act="salin">Salin kode</button>' +
      '<p class="kecil">Pulihkan dari kode:</p><textarea id="impor" placeholder="Tempel kode TKASMP1:..."></textarea><button class="tipis" data-act="impor">Pulihkan</button></div>';
    h += '<div class="kartu"><h2>Mulai dari awal</h2><p class="kecil">Menghapus semua hasil tes dan latihan di perangkat ini.</p><button class="bahaya" data-act="reset">Hapus semua progres</button></div>';
    tampil(h);
  };
  V.tentang = function () {
    tampil('<h1>Tentang Dokter TKA <span class="lencana">SMP</span></h1><div class="kartu"><p>Aplikasi persiapan Tes Kemampuan Akademik (TKA) SMP/MTs dengan cara kerja seperti dokter: <b>periksa</b> dulu, temukan <b>kebiasaan salah</b> anak, beri <b>latihan harian</b> yang menyasar materi paling lemah, lalu <b>tes kemajuan</b> setiap 2 minggu.</p>' +
      '<p>Materi mengikuti kisi-kisi TKA SMP: Matematika (bilangan, aljabar, geometri dan pengukuran, data dan peluang) dan Bahasa Indonesia (memahami teks informasi dan fiksi, termasuk puisi dan cerita berlatar sejarah). Bentuk soal: pilihan ganda, pilihan ganda kompleks, dan benar/salah.</p>' +
      '<p class="kecil">Perkiraan nilai hanya gambaran dari hasil latihan, bukan jaminan nilai TKA. Bukan produk resmi Kemendikdasmen.</p></div>' + kartuPembuat() +
      (S.akses ? '<button class="tipis" data-go="lainnya">‹ Kembali</button>' : '<button class="tipis" data-act="keKunci">‹ Kembali</button>'));
  };

  // ---------- aksi tombol ----------
  var aksi = {
    gantiJenjang: function () { tanya('Pindah ke latihan SD? Progres di sini tetap tersimpan.', function () { TKA.keJenjang('sd'); }, 'Pindah'); },
    masuk: function () {
      var k = el('kode').value, h = TKA.cekKode(k), ps = el('pesan');
      if (!h) { if (ps) ps.textContent = 'Kode belum cocok. Periksa lagi huruf dan angkanya (contoh: AB3K-7QXZ).'; return; }
      var nama = el('k-nama') ? el('k-nama').value.trim() : '';
      var waRaw = el('k-wa') ? el('k-wa').value.trim() : '';
      var wa = TKA.hasilTes ? TKA.hasilTes.bersihWA(waRaw) : waRaw.replace(/[^0-9]/g, '');
      var kota = el('k-kota') ? el('k-kota').value.trim() : '';
      if (nama.length < 2) { if (ps) ps.textContent = 'Isi nama siswa dulu ya.'; if (el('k-nama')) el('k-nama').focus(); return; }
      if (TKA.hasilTes && !TKA.hasilTes.validWA(wa)) { if (ps) ps.textContent = 'Isi No. WA Orang Tua yang valid (contoh: 081234567890).'; if (el('k-wa')) el('k-wa').focus(); return; }
      if (kota.length < 2) { if (ps) ps.textContent = 'Isi kota / daerah asal dulu ya.'; if (el('k-kota')) el('k-kota').focus(); return; }
      if (ps) ps.textContent = 'Memeriksa kode akses...';
      var lanjut = function (res) {
        if (res && res.ok === false) { if (ps) ps.textContent = res.galat || 'Kode ini sudah mencapai batas maksimal 2 perangkat. Hubungi Admin jika ganti HP.'; return; }
        if (TKA.hasilTes) TKA.hasilTes.simpanWA(wa);
        S.profil = { nama: nama, kota: kota, wa: wa, sekolah: (S.profil || {}).sekolah || '' };
        S.akses = { h: h, tgl: E.hariIni() }; E.simpan(); TKA.aksesBersama.simpan(h); TKA.lacakOrtu('Purchase', { value: TKA.JUAL.HARGA, currency: 'IDR' }, 'beli-' + String(h).slice(0, 16));
        try { sessionStorage.removeItem('tka-pembeli'); } catch (e) {} PRATINJAU = false; APP.ke('panduanAwal');
        konfeti(); bunyi('selesai');
      };
      if (TKA.hasilTes && TKA.hasilTes.aktivasiKode) TKA.hasilTes.aktivasiKode(h, { jenjang: 'SMP', nama: nama, wa: wa, kota: kota }).then(lanjut); else lanjut({ ok: true });
    },
    suara: function () { S.bisu = !S.bisu; E.simpan(); var b = el('t-suara'); if (b) b.textContent = S.bisu ? '🔇 Suara mati, ketuk untuk menyalakan' : '🔊 Suara nyala, ketuk untuk mematikan'; if (!S.bisu) bunyi('benar'); },
    simTutup: function () { toast('Simulasi TKA penuh terbuka mulai ' + E.tglIndo(E.tambah(S.tkaTgl, -28)) + '.'); },
    keKunci: function () { APP.ke('kunci'); },
    simpanProfil: function () {
      var waRef = TKA.hasilTes ? TKA.hasilTes.waRef() : '';
      var waRaw = waRef || (el('p-wa') ? el('p-wa').value.trim() : '');
      var wa = TKA.hasilTes ? TKA.hasilTes.bersihWA(waRaw) : waRaw.replace(/[^0-9]/g, '');
      if (TKA.hasilTes && !TKA.hasilTes.validWA(wa)) { toast('Isi No. WA Ayah/Bunda yang valid (contoh: 081234567890).'); if (el('p-wa')) el('p-wa').focus(); return; }
      var n = el('p-nama') ? el('p-nama').value.trim() : ''; if (n.length < 2) { toast('Nama siswa belum diisi.'); if (el('p-nama')) el('p-nama').focus(); return; }
      var k = el('p-kota') ? el('p-kota').value.trim() : ''; if (k.length < 2) { toast('Kota asal belum diisi.'); if (el('p-kota')) el('p-kota').focus(); return; }
      if (TKA.hasilTes) TKA.hasilTes.simpanWA(wa);
      S.profil = { nama: n, kota: k, wa: wa, sekolah: '' }; E.simpan();
      if (!S.berjalan && !E.diagSelesai()) mulaiTes(E.buatDiag(terbuka() ? null : 'kilat')); else APP.ke('beranda');
    },
    unduhSertifikat: function () {
      if (!sertifikatAktif || !TKA.hasilTes || !TKA.hasilTes.buatCanvasSertifikat) return;
      TKA.hasilTes.buatCanvasSertifikat(sertifikatAktif, function (cv) {
        var a = document.createElement('a');
        a.download = 'sertifikat-tka-smp-' + (sertifikatAktif.nama || 'siswa').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png';
        a.href = cv.toDataURL('image/png');
        a.click();
        toast('📥 Sertifikat berhasil disimpan!');
      });
    },
    bagiSertifikat: function () {
      if (!sertifikatAktif || !TKA.hasilTes || !TKA.hasilTes.buatCanvasSertifikat) return;
      var teks = 'Sertifikat Sementara Cek Kilat TKA SMP — ' + sertifikatAktif.nama + ' (' + sertifikatAktif.kota + ')\n' +
        '• Matematika: ' + (sertifikatAktif.nilaiMat != null ? sertifikatAktif.nilaiMat : '-') + '\n' +
        '• B. Indonesia: ' + (sertifikatAktif.nilaiBi != null ? sertifikatAktif.nilaiBi : '-') + '\n' +
        'Cek persiapan TKA di: https://tka.imamupayanto.web.id/landing/';
      TKA.hasilTes.buatCanvasSertifikat(sertifikatAktif, function (cv) {
        if (navigator.share && cv.toBlob) {
          cv.toBlob(function (blob) {
            if (!blob) return;
            var file = new File([blob], 'sertifikat-dokter-tka.png', { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              navigator.share({ files: [file], title: 'Sertifikat Sementara Dokter TKA', text: teks }).catch(function () {});
              return;
            }
            window.open('https://wa.me/?text=' + encodeURIComponent(teks), '_blank', 'noopener');
          }, 'image/png');
        } else {
          window.open('https://wa.me/?text=' + encodeURIComponent(teks), '_blank', 'noopener');
        }
      });
    },
    mulaiDiag: function () { mulaiTes(E.buatDiag(terbuka() ? null : 'kilat')); },
    mulaiLanjutan: function () { var go = function () { mulaiTes(E.buatDiag('lanjutan')); }; if (S.berjalan) tanya('Ada tes yang belum selesai. Ganti dengan pemeriksaan lengkap? Kemajuan tes itu akan hilang.', go, 'Ya, ganti'); else go(); },
    petunjuk: function () { var B = S.berjalan; (B.petunjuk = B.petunjuk || [])[B.idx] = 1; E.simpan(); V.tes(); },
    salinPindah: function () {
      var t = alamatDasar() + '#pindah=' + encodeURIComponent(kodePindah());
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { toast('Tautan tersalin. Buka Safari, lalu tempel di kolom alamat.'); }, function () { prompt('Salin tautan ini:', t); });
      else prompt('Salin tautan ini:', t);
    },
    mulaiTryout: function (b) {
      var M = E.tryoutMinggu(), m = b && b.dataset && b.dataset.mapel;
      if (!M.buka) { toast('Try out dibuka ' + HARI_TO + '.'); return; }
      if (m !== 'mat' && m !== 'bi') { APP.ke('tryout'); return; }
      if (E.nilaiTryout(catatTO(M.kunci), m) != null && !M.uji) { APP.ke('tryout'); return; }
      var jl = S.berjalan && S.berjalan.tes;
      if (jl && jl.jenis === 'tryout' && jl.kunci === M.kunci && jl.mapel === m) { APP.ke('tes'); return; }
      var go = function () { tanya('Try Out ' + namaTO(m) + ': 30 soal, 75 menit, seperti ujian TKA asli. ' + (M.uji ? 'Mulai sekarang?' : 'Hanya bisa dikerjakan sekali pekan ini. Mulai sekarang?'), function () { mulaiTes(E.buatTryout(M.kunci, m)); }, 'Mulai'); };
      if (S.berjalan) tanya('Ada tes yang belum selesai. Ganti dengan try out? Kemajuan tes itu akan hilang.', go, 'Ya, ganti'); else go();
    },
    mulaiKontrol: function () { mulaiTes(E.buatKontrol()); },
    mulaiSim: function () { tanya('Simulasi berlangsung 2 × 75 menit. Siapkan waktu yang tenang. Mulai sekarang?', function () { mulaiTes(E.buatSimulasi(E.simDikerjakan() + 1)); }, 'Mulai'); },
    mulaiDosis: function () { E.kkTentukan(); if (E.kkAktif()) return aksi.kkMulai(); var go = function () { mulaiTes(E.dosisHariIni()); }; if (S.berjalan) tanya('Ada tes yang belum selesai. Ganti dengan misi hari ini? Kemajuan tes itu akan hilang.', go, 'Ya, ganti'); else go(); },
    kkMulai: function () { if (!E.kkAktif()) return APP.ke('beranda'); KR = null; APP.ke('kilat'); },
    kkBeranda: function () { KR = null; APP.ke('beranda'); },
    kkKeluar: function () { tanya('Keluar dari putaran ini? Putaran yang belum selesai tidak dihitung, tapi bintangnya tetap milikmu.', function () { KR = null; APP.ke('beranda'); }, 'Ya, keluar'); },
    kkIkut: function () { E.kkMasuk('tawar'); KR = null; APP.ke('kilat'); },
    kkNanti: function () { E.kkTolak(); var c = el('kk-tawar'); if (c) c.remove(); toast('Oke, misi tetap seperti biasa. Semangat!'); },
    kkJawab: function (b) {
      if (!KR || KR.jw != null || KR.hasil) return;
      var i = +b.dataset.i, q = KR.soal[KR.i], ok = q.opsi[i] === q.c;
      KR.jw = i; KR.beruntun = ok ? KR.beruntun + 1 : 0; if (ok) KR.benar++;
      var dapat = E.tambahBintang(ok, KR.beruntun); KR.bintang += dapat; E.simpan();
      bunyi(ok ? 'benar' : 'salah');
      document.querySelectorAll('.kk-pilih').forEach(function (x, j) { x.disabled = true; if (q.opsi[j] === q.c) x.classList.add('benar'); else if (j === i) x.classList.add('salah'); });
      var sp = document.querySelector('.kk-soal span'); if (sp) sp.textContent = angKK(q.c);
      var u = el('kk-umpan'); if (u) { u.className = 'kk-umpan ' + (ok ? 'ok' : 'tidak'); u.textContent = ok ? '✅ ' + ['Benar!', 'Kilat!', 'Mantap!', 'Hebat!'][KR.i % 4] + ' +' + dapat + ' ⭐' + (KR.beruntun >= 3 ? ' 🔥 ' + KR.beruntun : '') : '🤔 Jawabannya ' + angKK(q.c) + '. Tidak apa-apa, lanjut!'; }
      var bb = document.querySelector('.kk-bintang'); if (bb) bb.textContent = '⭐ ' + KR.bintang;
      var P = KR;
      setTimeout(function () {
        if (KR !== P || layar !== 'kilat') return;
        P.i++; P.jw = null;
        if (P.i >= P.soal.length) { P.detik = Math.round((Date.now() - P.mulai) / 1000); P.hasil = E.kkSelesai(P); P.L = E.levelBaru(); }
        V.kilat();
      }, ok ? 700 : 1600);
    },
    mulaiSusulan: function () { if (!E.susulanBoleh()) { toast('Misi susulan hanya 1 kali sehari.'); return; } mulaiTes(E.dosisSusulan()); },
    mulaiUlang: function () { var t = E.latihanUlang(); if (!t.items.length) { toast('Belum ada soal yang waktunya diulang.'); return; } mulaiTes(t); },
    mulaiTantangan: function () { mulaiTes(E.tantangan()); },
    ortuBuatPin: function () {
      var a = el('o-pin').value, b = el('o-pin2').value;
      if (!/^\d{4}$/.test(a)) { el('pesan').textContent = 'PIN harus 4 angka.'; return; }
      if (a !== b) { el('pesan').textContent = 'PIN yang diulang tidak sama.'; return; }
      S.ortu = { pin: hashPin(a) }; E.simpan(); ortuBuka = true; toast('PIN tersimpan.'); V.ortu();
    },
    ortuMasuk: function () {
      if (hashPin(el('o-pin').value) !== S.ortu.pin) { el('pesan').textContent = 'PIN salah.'; el('o-pin').value = ''; return; }
      ortuBuka = true; V.ortu();
    },
    ortuLupaBuka: function () { V.ortu('lupa'); },
    ortuLupa: function () {
      var h = TKA.cekKode(el('o-kode').value);
      if (!h || (S.akses && h !== S.akses.h)) { el('pesan').textContent = 'Kode akses tidak cocok dengan kode yang dipakai di perangkat ini.'; return; }
      S.ortu = null; E.simpan(); V.ortu();
    },
    ortuKunci: function () { ortuBuka = false; APP.ke('beranda'); },
    ortuGantiPin: function () { ortuBuka = false; S.ortu = null; E.simpan(); V.ortu(); },
    bukaPelajaran: function (b) { APP.ke('pelajaran', b.dataset.id); },
    langkah: function (b) {
      var k = el('contoh' + b.dataset.c), t = k.querySelector('.langkah .tutup');
      if (t) { t.classList.remove('tutup'); if (k.querySelector('.langkah .tutup')) return; }
      k.querySelector('.jawab-contoh').classList.remove('tutup'); b.remove();
    },
    latihPelajaran: function (b) { var go = function () { mulaiTes(E.latihanPelajaran(b.dataset.id)); }; if (S.berjalan) tanya('Ada soal yang belum selesai. Ganti dengan latihan ini? Kemajuan soal itu akan hilang.', go, 'Ya, ganti'); else go(); },
    pilihPos: function (b) { var L = el('pos-lembar'); if (!L) return; L.innerHTML = kartuPos(b.dataset.m); L.classList.add('buka'); [].forEach.call(document.querySelectorAll('.pp-simpul'), function (x) { x.classList.toggle('dipilih', x === b); }); },
    tutupPos: function () { var L = el('pos-lembar'); if (L) { L.classList.remove('buka'); L.innerHTML = ''; } [].forEach.call(document.querySelectorAll('.pp-simpul.dipilih'), function (x) { x.classList.remove('dipilih'); }); },
    latih: function (b) { var go = function () { mulaiTes(E.latihanMateri(b.dataset.m, 5)); }; if (S.berjalan) tanya('Ada tes yang belum selesai. Ganti dengan latihan ini? Kemajuan tes itu akan hilang.', go, 'Ya, ganti'); else go(); },
    lanjut: function () { APP.ke('tes'); },
    batalTes: function () { tanya('Batalkan dan hapus kemajuan ' + esc(S.berjalan.tes.nama) + '?', function () { S.berjalan = null; E.simpan(); APP.ke('beranda'); }, 'Ya, batalkan', true); },
    keluarTes: function () { E.simpan(); APP.ke('beranda'); },
    pilih: function (b) {
      detak(); var B = S.berjalan, it = B.tes.items[B.idx], i = +b.dataset.i;
      if (it.tipe === 'pg') B.jawab[B.idx] = i;
      else { var a = (B.jawab[B.idx] || []).slice(), p = a.indexOf(i); if (p >= 0) a.splice(p, 1); else a.push(i); B.jawab[B.idx] = a.sort(); }
      E.simpan(); V.tes();
    },
    bs: function (b) {
      detak(); var B = S.berjalan, it = B.tes.items[B.idx], a = (B.jawab[B.idx] || it.pernyataan.map(function () { return null; })).slice();
      a[+b.dataset.i] = b.dataset.v === 'true'; B.jawab[B.idx] = a; E.simpan(); V.tes();
    },
    periksa: function () {
      detak(); var B = S.berjalan, it = B.tes.items[B.idx], ok = E.nilai(it, B.jawab[B.idx]); B.cek[B.idx] = true;
      B.beruntun = ok ? (B.beruntun || 0) + 1 : 0;
      var dapat = E.tambahBintang(ok, B.beruntun); B.bin = B.bin || {}; B.bin[B.idx] = dapat; B.bintang = (B.bintang || 0) + dapat;
      E.catat(it, B.jawab[B.idx], 'latihan', !!(B.petunjuk && B.petunjuk[B.idx])); E.simpan(); bunyi(ok ? 'benar' : 'salah'); gulirUmpan = true; V.tes();
    },
    kembar: function () {
      var B = S.berjalan, tw = E.kembaran(B.tes.items[B.idx]); if (!tw) { toast('Belum ada soal kembaran untuk soal ini.'); return; }
      tw.kembar = true; B.tes.items.splice(B.idx + 1, 0, tw); B.jawab.splice(B.idx + 1, 0, null); B.cek.splice(B.idx + 1, 0, false); if (B.petunjuk) B.petunjuk.splice(B.idx + 1, 0, 0);
      B.idx++; E.simpan(); V.tes();
    },
    maju: function () { detak(); var B = S.berjalan, d = idxBagian(), p = d.indexOf(B.idx); if (p < d.length - 1) { B.idx = d[p + 1]; E.simpan(); APP.ke('tes'); } },
    mundur: function () { var B = S.berjalan, d = idxBagian(), p = d.indexOf(B.idx); if (p > 0) { B.idx = d[p - 1]; E.simpan(); APP.ke('tes'); } },
    loncat: function (b) { S.berjalan.idx = +b.dataset.i; E.simpan(); APP.ke('tes'); },
    selesaiBagian: function () {
      var B = S.berjalan;
      if (!B.tes.latihan) {
        var kosong = idxBagian().filter(function (i) { return !lengkap(B.tes.items[i], B.jawab[i]); }).length;
        tanya(kosong ? 'Masih ada ' + kosong + ' soal belum dijawab. Tetap kumpulkan?' : 'Kumpulkan jawaban bagian ini?', function () { if (timer) { clearInterval(timer); timer = null; } tutupBagian(); }, 'Kumpulkan');
        return;
      }
      if (timer) { clearInterval(timer); timer = null; }
      tutupBagian();
    },
    lihatBahas: function () { APP.ke('bahas'); },
    kembaliHasil: function () { var t = S.terakhir && S.terakhir.tes; if (t && t.jenis === 'tryout') APP.ke('tryout', { baru: t.kunci }); else APP.ke('hasil'); },
    cetak: function () { window.print(); },
    simpanAtur: function () {
      var n = el('a-nama').value.trim(); if (n) S.profil.nama = n; S.profil.sekolah = el('a-sekolah').value.trim();
      if (el('a-tka').value) S.tkaTgl = el('a-tka').value;
      document.querySelectorAll('.ringan-baris input').forEach(function (x) { if (x.value) S.ringan[+x.dataset.r][x.dataset.k] = x.value; });
      E.simpan(); toast('Pengaturan tersimpan.');
    },
    salin: function () {
      var t = el('ekspor'); t.select();
      if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(function () { toast('Kode tersalin.'); }, function () { document.execCommand('copy'); toast('Kode tersalin.'); });
      else { document.execCommand('copy'); toast('Kode tersalin.'); }
    },
    impor: function () {
      tanya('Progres di perangkat ini akan diganti dengan isi kode. Lanjutkan?', function () { try { var akses = S.akses; E.impor(el('impor').value); S = E.S; if (!S.akses) S.akses = akses; E.simpan(); toast('Progres berhasil dipulihkan.'); APP.ke('beranda'); }
      catch (e) { toast('Gagal: ' + esc(e.message)); } }, 'Ya, pulihkan');
    },
    reset: function () { tanya('Yakin menghapus semua progres? Ini tidak bisa dibatalkan.', function () { E.reset(); S = E.S; APP.ke('profil'); }, 'Ya, hapus', true); }
  };

  APP.mulai = function () {
    S = E.muat();
    // satu kode akses untuk SD dan SMP: kode yang dimasukkan di satu jenjang ikut membuka jenjang lain
    (function () { var hb = TKA.aksesBersama.ambil(); if (!S.akses && hb) { S.akses = { h: hb, tgl: E.hariIni() }; E.simpan(); } else if (S.akses && !hb) TKA.aksesBersama.simpan(S.akses.h); })();
    // hasil yang dipindahkan dari browser Facebook/Instagram
    var pd = (location.search + location.hash).match(/[?&#]pindah=([^&#]+)/);
    if (pd) {
      try { if (!E.diagSelesai()) { var akses = S.akses; E.impor(decodeURIComponent(pd[1])); S = E.S; if (!S.akses) S.akses = akses; E.simpan(); setTimeout(function () { toast('Hasil pemeriksaan berhasil dipindahkan.'); }, 400); } } catch (e) { /* kode rusak: abaikan */ }
      try { history.replaceState(null, '', location.pathname + (PRATINJAU ? '?pembeli' : '')); } catch (e) {}
    }
    document.addEventListener('click', function (e) {
      var lk = e.target.closest('[data-lacak]'); if (lk) { var kirimLk = function () { lk.dataset.lacak.split(' ').forEach(function (nm) { TKA.lacakOrtu(nm, nm === 'Contact' ? { jalur: 'smp' } : { value: TKA.JUAL.HARGA, currency: 'IDR' }); }); }; if (/^https:\/\/wa\.me\//.test(lk.href || '')) TKA.bukaWA(e, lk, kirimLk); else kirimLk(); }
      var b = e.target.closest('[data-act],[data-go]'); if (!b || b.disabled) return;
      if (b.dataset.go) { if (S.berjalan && layar === 'tes') E.simpan(); APP.ke(b.dataset.go, b.dataset.arg); }
      else if (AKSI_BERBAYAR[b.dataset.act] && !terbuka() && !(b.dataset.act === 'bukaPelajaran' && b.dataset.id === PELAJARAN_GRATIS)) { toast('🔒 Bagian ini terbuka setelah program dibeli.'); APP.ke('beli', { terkunci: 1 }); }
      else if (aksi[b.dataset.act]) aksi[b.dataset.act](b);
    });
    APP.ke('beranda');
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('../sw.js').catch(function () {});
  };
})(typeof window !== 'undefined' ? window : globalThis);
