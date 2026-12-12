/* Diagnosa TKA SD - tampilan aplikasi */
(function (G) {
  var TKA = G.TKA, E = TKA.engine, U = TKA.util;
  var APP = TKA.app = {};
  var el = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var PEMBUAT = {
    nama: 'Imam Upayanto',
    ket: 'Guru SD di Banjarnegara, pemenang penghargaan nasional produk metaverse dari Ditjen Dikti, dan salah satu pendiri Metaverse Global Academy.',
    foto: 'img/foto-imam.jpg', inisial: 'IU'
  };
  var WARNA = { hijau: 'var(--hijau)', kuning: 'var(--kuning)', merah: 'var(--merah)', abu: 'var(--abu)' };
  var S, timer = null, layar = 'beranda';

  // ---------- kerangka ----------
  function tampil(html, nav) {
    el('isi').innerHTML = html;
    el('nav').style.display = nav === false ? 'none' : '';
    document.querySelectorAll('#nav button').forEach(function (b) { b.classList.toggle('aktif', b.dataset.go === layar); });
    window.scrollTo(0, 0);
  }
  function toast(t) {
    var d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; document.body.appendChild(d);
    setTimeout(function () { d.classList.add('hilang'); }, 2600); setTimeout(function () { d.remove(); }, 3200);
  }
  function tampilLencanaBaru() {
    E.ambilLencanaBaru().forEach(function (k, i) {
      var L = E.LENCANA.filter(function (x) { return x[0] === k; })[0];
      if (L) setTimeout(function () { toast(L[1] + ' Lencana baru: <b>' + L[2] + '</b>'); }, i * 900);
    });
  }
  APP.ke = function (nama, arg) {
    if (timer) { clearInterval(timer); timer = null; }
    if (!S.akses) nama = 'kunci';
    else if (!S.profil && nama !== 'tentang') nama = 'profil';
    layar = nama;
    (V[nama] || V.beranda)(arg);
  };

  // ---------- potongan tampilan ----------
  function kartuPembuat() {
    return '<div class="pembuat"><div class="foto"><img src="' + PEMBUAT.foto + '" alt="Foto ' + PEMBUAT.nama + '" onerror="this.remove()"><span>' + PEMBUAT.inisial + '</span></div>' +
      '<div><div class="kecil">Dibuat oleh</div><b>' + PEMBUAT.nama + '</b><div class="kecil">' + PEMBUAT.ket + '</div></div></div>';
  }
  function titik(materi) { var k = E.kesehatan(materi); return '<span class="titik" style="background:' + WARNA[k.status] + '" title="' + esc(k.label) + '"></span>'; }
  function blokPerkiraan(detail) {
    var h = '<div class="perkiraan">';
    ['mat', 'bi'].forEach(function (m) {
      var p = E.perkiraan(m), rata = E.RATA_NASIONAL[m];
      h += '<div class="pk-mapel"><div class="kecil">' + TKA.MAPEL[m].ikon + ' ' + TKA.MAPEL[m].nama + '</div>';
      if (!p) h += '<div class="angka">–</div><div class="kecil">Selesaikan tes diagnosa dulu</div>';
      else {
        h += '<div class="angka">' + p.bawah + '–' + p.atas + '</div>' +
          '<div class="skala"><div class="rentang" style="left:' + p.bawah + '%;width:' + (p.atas - p.bawah) + '%"></div><div class="rata" style="left:' + rata + '%"></div></div>';
        if (detail) h += '<div class="kecil">Garis tipis: rata-rata nasional ' + E.RATA_NASIONAL.tahun + ' = ' + U.fmt(rata) + '</div>';
      }
      h += '</div>';
    });
    return h + '</div><div class="kecil catatan">Perkiraan, bukan jaminan. Dihitung dari hasil tes dan latihan terakhir, skala 0–100.</div>';
  }
  function grafikRiwayat() {
    var tes = S.tes.filter(function (t) { return t.pred; });
    if (tes.length < 2) return '<p class="kecil">Grafik perkembangan muncul setelah kontrol pertama.</p>';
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

  // ---------- kunci akses ----------
  V.kunci = function () {
    tampil('<div class="tengah"><div class="logo">🩺</div><h1>Diagnosa TKA SD</h1><p>Persiapan 100 hari menuju TKA dengan cara dokter: periksa dulu, baru beri resep.</p>' +
      '<div class="kartu"><label for="kode">Masukkan kode akses</label><input id="kode" placeholder="XXXX-XXXX" autocomplete="off" autocapitalize="characters" maxlength="12">' +
      '<button class="utama" data-act="masuk">Masuk</button><div id="pesan" class="kecil merah-t"></div></div>' +
      '<p class="kecil">Kode akses didapat setelah pembelian. Satu kode untuk satu anak.</p>' +
      '<details class="kecil"><summary>Pindah dari perangkat lain?</summary><p>Masukkan kode akses dulu, lalu buka Pengaturan dan tempel kode simpan progres.</p></details>' +
      kartuPembuat() + '<p class="kecil">Bukan produk resmi Kemendikdasmen.</p></div>', false);
    el('kode').addEventListener('keydown', function (e) { if (e.key === 'Enter') aksi.masuk(); });
  };

  // ---------- profil ----------
  V.profil = function () {
    tampil('<h1>Kartu Pasien</h1><p>Isi data singkat dulu. Data hanya disimpan di perangkat ini.</p><div class="kartu">' +
      '<label>Nama panggilan anak</label><input id="p-nama" maxlength="30">' +
      '<label>Nama sekolah (boleh dikosongkan)</label><input id="p-sekolah" maxlength="60">' +
      '<label>Tanggal TKA</label><input id="p-tka" type="date" value="' + S.tkaTgl + '"><div class="kecil">Jadwal resmi TKA SD 2027: 5–8 April 2027. Ganti jika sekolah memberi tanggal lain.</div>' +
      '<button class="utama" data-act="simpanProfil">Simpan</button></div>');
  };

  // ---------- beranda ----------
  V.beranda = function () {
    var s = E.sisaHari(), f = E.fase(), rt = E.runtutan(), h = '';
    h += '<div class="sapa"><div><div class="kecil">Halo,</div><h1>' + esc(S.profil.nama) + '</h1></div><div class="hitung"><b>' + (s > 0 ? 'H-' + s : 'Hari H') + '</b><span>menuju TKA</span></div></div>';
    h += '<div class="fase"><b>' + f.nama + '</b><div class="kecil">' + f.ket + '</div></div>';
    if (S.berjalan) {
      h += '<div class="kartu sorot"><b>Ada yang belum selesai</b><p>' + esc(S.berjalan.tes.nama) + ', soal ' + (S.berjalan.idx + 1) + ' dari ' + S.berjalan.tes.items.length + '.</p><button class="utama" data-act="lanjut">Lanjutkan</button> <button class="tipis" data-act="batalTes">Batalkan</button></div>';
    } else if (!E.diagSelesai()) {
      h += '<div class="kartu sorot"><h2>Langkah 1: Pemeriksaan awal</h2><p>30 soal (15 Matematika, 15 Bahasa Indonesia), sekitar 60–90 menit. Boleh dicicil, kemajuan tersimpan otomatis.</p>' +
        '<p class="kecil">Tes ini <b>sengaja sedikit lebih sulit</b> dari soal TKA sungguhan, supaya kelemahan kecil pun ketahuan. Jadi nilai awal biasanya lebih rendah dari kemampuan sebenarnya. Itu wajar.</p>' +
        '<button class="utama" data-act="mulaiDiag">Mulai pemeriksaan</button></div>';
    } else {
      var selesai = E.dosisSelesai(), ringan = E.hariRingan();
      h += '<div class="kartu sorot"><div class="baris"><h2>💊 ' + (ringan ? 'Dosis ringan' : 'Dosis hari ini') + '</h2><span class="streak">🔥 ' + rt + ' hari</span></div>';
      if (ringan) h += '<p class="kecil">Sedang ' + esc(ringan.nama) + ': cukup 5 soal hari ini. Runtutan tidak putus jika terlewat.</p>';
      if (selesai) h += '<p>Dosis hari ini sudah selesai. Hebat! Mau tambah latihan? Pilih materi di Peta Materi.</p><button class="tipis" data-go="peta">Buka peta materi</button>';
      else {
        var rk = E.peringkatLemah();
        h += '<p>' + (ringan ? 5 : 10) + ' soal, fokus pada <b>' + TKA.MATERI[rk[0].m].nama + '</b> dan <b>' + TKA.MATERI[rk[1].m].nama + '</b>. Sekitar ' + (ringan ? '8–10' : '15–20') + ' menit.</p><button class="utama" data-act="mulaiDosis">Mulai</button>';
      }
      h += '</div>';
      if (E.kontrolJatuhTempo()) h += '<div class="kartu"><h2>📋 Waktunya kontrol</h2><p>Pemeriksaan ulang 12 soal untuk melihat perkembangan dan memperbarui perkiraan nilai.</p><button class="utama" data-act="mulaiKontrol">Mulai kontrol</button></div>';
      else if (E.kontrolBerikut() && s > 0) h += '<p class="kecil">Kontrol berikutnya: ' + E.tglIndo(E.kontrolBerikut()) + '.</p>';
      var nSim = E.simDikerjakan();
      if (E.simTerbuka()) h += '<div class="kartu"><h2>🎯 Simulasi TKA</h2><p>30 soal Matematika dan 30 soal Bahasa Indonesia, masing-masing 75 menit, seperti TKA sungguhan.' + (nSim ? ' Sudah dikerjakan ' + nSim + ' kali.' : '') + '</p><button class="utama" data-act="mulaiSim">Mulai simulasi ' + (nSim + 1) + '</button></div>';
      else if (s > 28) h += '<p class="kecil">🎯 Simulasi TKA penuh terbuka mulai ' + E.tglIndo(E.tambah(S.tkaTgl, -28)) + '.</p>';
      h += '<div class="kartu"><h2>Perkiraan nilai TKA</h2>' + blokPerkiraan(false) + '</div>';
      h += '<div class="kartu"><div class="baris"><h2>Kesehatan materi</h2><button class="tipis kecil" data-go="peta">Detail</button></div><div class="titik-baris">' +
        TKA.URUT_MATERI.map(function (m) { return '<div>' + titik(m) + '<span>' + TKA.MATERI[m].nama.split(' ')[0].replace(',', '') + '</span></div>'; }).join('') + '</div></div>';
      var kl = E.keluhan(3);
      if (kl.length) h += '<div class="kartu"><h2>Keluhan utama</h2>' + kl.map(function (k) { return '<div class="keluhan"><b>' + k.nama + '</b><div class="kecil">Resep: ' + k.resep + '</div></div>'; }).join('') + '</div>';
    }
    tampil(h);
    tampilLencanaBaru();
  };

  // ---------- pelaksana tes dan latihan ----------
  function mulaiTes(tes) {
    var secs = tes.waktu ? ['mat', 'bi'].filter(function (m) { return tes.items.some(function (i) { return i.mapel === m; }); }) : null;
    S.berjalan = { tes: tes, idx: 0, jawab: tes.items.map(function () { return null; }), cek: tes.items.map(function () { return false; }), sisa: tes.waktu ? { mat: tes.waktu.mat, bi: tes.waktu.bi } : null, bagian: secs ? secs[0] : null, mulai: E.hariIni() };
    if (secs) S.berjalan.idx = idxAwalBagian(secs[0]);
    E.simpan(); APP.ke('tes');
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
    h += '<div class="kecil">' + (B.bagian ? TKA.MAPEL[B.bagian].nama + ' · ' : '') + 'Soal ' + (pos + 1) + ' dari ' + daftar.length + (latihan ? ' · ' + TKA.MATERI[it.materi].nama : '') + (it.kembar ? ' · soal kembaran' : '') + '</div>';
    if (it.bacaan) {
      var bc = TKA.bacaan(it.bacaan);
      var buka = B.idx === 0 || tes.items[B.idx - 1].bacaan !== it.bacaan;
      h += '<details class="bacaan"' + (buka ? ' open' : '') + '><summary>📄 Bacaan: ' + esc(bc.judul) + '</summary>' + bc.isi.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</details>';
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
    if (latihan && sudahCek) {
      var ok = E.nilai(it, jw), pola = ok ? null : E.polaSalah(it, jw);
      h += '<div class="umpan ' + (ok ? 'ok' : 'tidak') + '"><b>' + (ok ? '✅ Benar!' : '❌ Belum tepat') + '</b>' +
        (pola && TKA.PENYAKIT[pola] ? '<div class="kecil">Kemungkinan penyebab: ' + TKA.PENYAKIT[pola][0] + '</div>' : '') +
        '<div class="bahas">' + it.bahas + '</div>' + (!ok && !it.kembar ? '<button class="tipis" data-act="kembar">Coba soal kembaran</button>' : '') + '</div>';
    }
    h += '<div class="tes-bawah">';
    h += '<button class="tipis" data-act="mundur"' + (pos === 0 || latihan ? ' disabled' : '') + '>‹ Sebelumnya</button>';
    if (latihan && !sudahCek) h += '<button class="utama" data-act="periksa"' + (lengkap(it, jw) ? '' : ' disabled') + '>Periksa</button>';
    else if (pos < daftar.length - 1) h += '<button class="utama" data-act="maju">Berikutnya ›</button>';
    else h += '<button class="utama" data-act="selesaiBagian">' + (latihan ? 'Selesai' : (B.bagian === 'mat' && tes.items.some(function (i) { return i.mapel === 'bi'; }) ? 'Selesai bagian Matematika' : 'Kumpulkan')) + '</button>';
    h += '</div>';
    if (!latihan) {
      h += '<div class="nomor">' + daftar.map(function (i, k) { return '<button data-act="loncat" data-i="' + i + '" class="' + (i === B.idx ? 'aktif ' : '') + (lengkap(tes.items[i], B.jawab[i]) ? 'isi' : '') + '">' + (k + 1) + '</button>'; }).join('') + '</div>';
      if (pos < daftar.length - 1) h += '<div class="tengah"><button class="tipis kecil" data-act="selesaiBagian">Kumpulkan bagian ini sekarang</button></div>';
    }
    tampil(h, false);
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
    var hasil = E.simpanHasilTes(tes, B.jawab);
    hasil.pred = { mat: E.perkiraan('mat'), bi: E.perkiraan('bi') };
    S.terakhir = { tes: tes, jawab: B.jawab };
    S.berjalan = null; E.simpan();
    APP.ke('hasil', S.tes.length - 1);
  }
  function selesaiLatihan() {
    var B = S.berjalan, b = 0, n = 0;
    B.tes.items.forEach(function (it, i) { if (B.cek[i]) { n++; if (E.nilai(it, B.jawab[i])) b++; } });
    var jenis = B.tes.jenis; S.berjalan = null;
    E.catatDosis(b, n, jenis);
    APP.ke('hasilLatihan', { b: b, n: n, jenis: jenis });
  }
  V.jeda = function () {
    tampil('<div class="tengah"><div class="logo">☕</div><h1>Bagian Matematika selesai</h1><p>Istirahat sebentar, minum air, lalu lanjut ke Bahasa Indonesia. Waktu belum berjalan sampai kamu menekan tombol.</p><button class="utama" data-act="lanjut">Mulai Bahasa Indonesia</button></div>', false);
  };

  // ---------- hasil ----------
  V.hasil = function (i) {
    var t = S.tes[i == null ? S.tes.length - 1 : i]; if (!t) return APP.ke('beranda');
    var h = '<h1>Kartu Hasil Pemeriksaan</h1><div class="kecil">' + esc(t.nama) + ' · ' + E.tglIndo(t.tgl) + ' · ' + esc(S.profil.nama) + '</div>';
    h += '<div class="skor">' + ['mat', 'bi'].map(function (m) { var s = t.skor[m]; return s.n ? '<div><span>' + TKA.MAPEL[m].ikon + ' ' + TKA.MAPEL[m].nama + '</span><b>' + s.b + '/' + s.n + '</b></div>' : ''; }).join('') + '</div>';
    if (t.jenis === 'diag') h += '<div class="info">Ingat: tes ini sengaja sedikit lebih sulit dari TKA sungguhan. Nilai awal yang rendah itu wajar dan bukan vonis. Justru dari sini kita tahu apa yang perlu diobati.</div>';
    h += '<div class="kartu"><h2>Perkiraan nilai TKA</h2>' + blokPerkiraan(true) + '</div>';
    h += '<div class="kartu"><h2>Hasil per materi</h2>' + TKA.URUT_MATERI.filter(function (m) { return t.perMateri[m]; }).map(function (m) {
      var pm = t.perMateri[m], p = pm.b / pm.n, st = p >= 0.75 ? 'hijau' : p >= 0.5 ? 'kuning' : 'merah';
      return '<div class="materi-baris"><span class="titik" style="background:' + WARNA[st] + '"></span><span>' + TKA.MATERI[m].nama + '</span><b>' + pm.b + '/' + pm.n + '</b></div>';
    }).join('') + '</div>';
    var cnt = {}; S.riwayat.forEach(function (x) { if (x.x && x.s === t.jenis && x.d === t.tgl && TKA.PENYAKIT[x.x]) cnt[x.x] = (cnt[x.x] || 0) + 1; });
    var kl = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 3).map(function (k) { return { nama: TKA.PENYAKIT[k][0], resep: TKA.PENYAKIT[k][1] }; });
    if (kl.length) h += '<div class="kartu"><h2>Diagnosa: keluhan utama</h2>' + kl.map(function (k, j) { return '<div class="keluhan"><b>' + (j + 1) + '. ' + k.nama + '</b><div class="kecil">Resep: ' + k.resep + '</div></div>'; }).join('') + '</div>';
    h += '<div class="kartu"><h2>Resep 14 hari ke depan</h2><p>Setiap hari 10 soal (sekitar 15–20 menit). Aplikasi otomatis memilih soal dari materi yang paling lemah, lalu kontrol ulang dalam 2 minggu.</p></div>';
    if (S.terakhir) h += '<button class="tipis" data-act="lihatBahas">Lihat pembahasan semua soal</button> ';
    h += '<button class="utama" data-go="beranda">Ke beranda</button>';
    tampil(h);
    tampilLencanaBaru();
  };
  V.bahas = function () {
    var T = S.terakhir; if (!T) return APP.ke('beranda');
    var h = '<h1>Pembahasan</h1><button class="tipis" data-act="kembaliHasil">‹ Kembali</button>', bacaanTerakhir = null;
    T.tes.items.forEach(function (it, i) {
      var jw = T.jawab[i], ok = E.nilai(it, jw), pola = ok ? null : E.polaSalah(it, jw);
      if (it.bacaan && it.bacaan !== bacaanTerakhir) { bacaanTerakhir = it.bacaan; var bc = TKA.bacaan(it.bacaan); h += '<details class="bacaan"><summary>📄 ' + esc(bc.judul) + '</summary>' + bc.isi.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</details>'; }
      h += '<div class="kartu ' + (ok ? 'garis-hijau' : 'garis-merah') + '"><div class="kecil">' + (i + 1) + '. ' + TKA.MATERI[it.materi].nama + ' · ' + (ok ? '✅ benar' : jw == null ? '⬜ tidak dijawab' : '❌ salah') + '</div><div class="soal">' + it.teks + '</div>';
      if (it.tipe === 'bs') h += '<ul>' + it.pernyataan.map(function (p, j) { return '<li>' + p.t + ' <b>' + (p.ok ? 'Benar' : 'Salah') + '</b>' + (jw && jw[j] !== p.ok ? ' (jawabanmu: ' + (jw[j] === true ? 'Benar' : jw[j] === false ? 'Salah' : '-') + ')' : '') + '</li>'; }).join('') + '</ul>';
      else h += '<div class="kecil">Jawaban benar: ' + it.opsi.filter(function (o) { return o.ok; }).map(function (o) { return o.t; }).join('; ') + '</div>' + (jw != null && !ok ? '<div class="kecil">Jawabanmu: ' + (it.tipe === 'pg' ? it.opsi[jw].t : jw.map(function (k) { return it.opsi[k].t; }).join('; ')) + '</div>' : '');
      if (pola && TKA.PENYAKIT[pola]) h += '<div class="kecil merah-t">Pola kesalahan: ' + TKA.PENYAKIT[pola][0] + '</div>';
      h += '<div class="bahas">' + it.bahas + '</div></div>';
    });
    tampil(h);
  };
  V.hasilLatihan = function (r) {
    var rt = E.runtutan(), pujian = r.n && r.b / r.n >= 0.8 ? 'Luar biasa!' : r.n && r.b / r.n >= 0.5 ? 'Bagus, terus berlatih!' : 'Tidak apa-apa, justru dari salah kita belajar.';
    tampil('<div class="tengah"><div class="logo">' + (r.jenis === 'dosis' ? '💊' : '💪') + '</div><h1>' + pujian + '</h1><p class="angka">' + r.b + ' / ' + r.n + '</p><p>soal benar</p>' +
      (r.jenis === 'dosis' ? '<p>🔥 Runtutan belajar: <b>' + rt + ' hari</b></p>' : '') +
      '<button class="utama" data-go="beranda">Ke beranda</button> <button class="tipis" data-go="peta">Latihan tambahan</button></div>');
    tampilLencanaBaru();
  };

  // ---------- peta materi ----------
  V.peta = function () {
    var h = '<h1>Peta Materi</h1><p class="kecil">Warna dihitung dari 12 jawaban terakhir di setiap materi. Hijau = sehat (75% ke atas), kuning = perlu perhatian, merah = perlu terapi, abu-abu = belum cukup data.</p>';
    ['mat', 'bi'].forEach(function (mp) {
      h += '<h2>' + TKA.MAPEL[mp].ikon + ' ' + TKA.MAPEL[mp].nama + '</h2>';
      TKA.URUT_MATERI.filter(function (m) { return TKA.MATERI[m].mapel === mp; }).forEach(function (m) {
        var k = E.kesehatan(m);
        h += '<div class="kartu materi"><div class="baris"><div>' + titik(m) + ' <b>' + TKA.MATERI[m].nama + '</b></div><span class="label-' + k.status + '">' + k.label + (k.p != null ? ' · ' + Math.round(k.p * 100) + '%' : '') + '</span></div>' +
          '<div class="kecil">' + TKA.MATERI[m].resep + '</div><button class="tipis kecil" data-act="latih" data-m="' + m + '">Latih 5 soal</button></div>';
      });
    });
    h += '<div class="kartu"><h2>Perkembangan perkiraan nilai</h2>' + grafikRiwayat() + '</div>';
    tampil(h);
  };

  // ---------- jadwal ----------
  V.jadwal = function () {
    var tka = S.tkaTgl, s = E.sisaHari(), mulai = S.mulai || E.hariIni();
    var h = '<h1>Jadwal Menuju TKA</h1><div class="kartu"><b>TKA: ' + E.tglIndo(tka) + '</b><div class="kecil">' + (s > 0 ? 'Tinggal ' + s + ' hari lagi.' : 'Hari TKA sudah tiba.') + '</div></div>';
    var fase = [['Fase 1: Terapi', 'Fokus materi paling lemah', -999, 57], ['Fase 2: Penguatan', 'Jaga materi yang membaik', 56, 29], ['Fase 3: Simulasi', 'Simulasi TKA penuh terbuka', 28, 15], ['Fase 4: Pemantapan', 'Soal campuran semua materi', 14, 1]];
    h += '<div class="kartu"><h2>Tahapan</h2>' + fase.map(function (f) {
      var dari = f[2] === -999 ? mulai : E.tambah(tka, -f[2]), sampai = E.tambah(tka, -f[3]), aktif = s <= (f[2] === -999 ? 9999 : f[2]) && s >= f[3];
      return '<div class="tahap' + (aktif ? ' aktif' : '') + '"><b>' + f[0] + '</b> <span class="kecil">' + (dari <= sampai ? E.tglIndo(dari) + ' – ' + E.tglIndo(sampai) : '') + '</span><div class="kecil">' + f[1] + '</div></div>';
    }).join('') + '</div>';
    // kalender titik
    var awal = S.mulai ? S.mulai : E.hariIni(), hari = E.selisih(awal, tka);
    if (hari > 0 && hari < 400) {
      h += '<div class="kartu"><h2>Kalender belajar</h2><div class="kal">';
      for (var i = 0; i < hari; i++) {
        var d = E.tambah(awal, i), hr = S.harian[d], cls = hr && hr.dosis ? 'selesai' : E.hariRingan(d) ? 'ringan' : d < E.hariIni() ? 'lewat' : d === E.hariIni() ? 'hariini' : '';
        h += '<span class="' + cls + '" title="' + E.tglIndo(d) + '">' + E.keTgl(d).getDate() + '</span>';
      }
      h += '</div><div class="kecil"><span class="kotak selesai"></span> dosis selesai <span class="kotak ringan"></span> hari ringan <span class="kotak lewat"></span> terlewat</div></div>';
    }
    h += '<div class="kartu"><h2>Hari ringan</h2><p class="kecil">Di hari ringan dosisnya 5 soal, dan runtutan tidak putus jika terlewat. Tanggal libur dan Ramadhan masih perkiraan, bisa diubah di Pengaturan.</p>' +
      S.ringan.map(function (r) { return '<div>' + esc(r.nama) + ': ' + E.tglIndo(r.dari) + ' – ' + E.tglIndo(r.sampai) + '</div>'; }).join('') + '</div>';
    var kb = E.kontrolBerikut();
    if (kb) h += '<div class="kartu"><h2>Kontrol</h2><p>Setiap 14 hari. Berikutnya: ' + E.tglIndo(kb) + '.</p></div>';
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
    tampil('<h1>Lainnya</h1><div class="menu"><button data-go="ortu">👨‍👩‍👧 Ringkasan untuk orang tua</button><button data-go="lencana">🏅 Lencana</button><button data-go="atur">⚙️ Pengaturan & simpan progres</button><button data-go="tentang">ℹ️ Tentang aplikasi</button></div>');
  };
  function teksOrtu() {
    var pm = E.perkiraan('mat'), pb = E.perkiraan('bi'), kl = E.keluhan(3), mg = 0;
    for (var i = 0; i < 7; i++) { var hh = S.harian[E.tambah(E.hariIni(), -i)]; if (hh && hh.dosis) mg++; }
    var t = 'Ringkasan belajar ' + S.profil.nama + ' (Diagnosa TKA SD), ' + E.tglIndo(E.hariIni()) + '\n';
    t += '- TKA: ' + E.tglIndo(S.tkaTgl) + ' (H-' + Math.max(0, E.sisaHari()) + ')\n- Dosis 7 hari terakhir: ' + mg + ' dari 7 hari\n- Runtutan: ' + E.runtutan() + ' hari\n';
    if (pm) t += '- Perkiraan Matematika: ' + pm.bawah + '-' + pm.atas + '\n';
    if (pb) t += '- Perkiraan Bahasa Indonesia: ' + pb.bawah + '-' + pb.atas + '\n';
    t += '- Materi perlu terapi: ' + (TKA.URUT_MATERI.filter(function (m) { return E.kesehatan(m).status === 'merah'; }).map(function (m) { return TKA.MATERI[m].nama; }).join(', ') || 'tidak ada') + '\n';
    if (kl.length) t += '- Keluhan utama: ' + kl.map(function (k) { return k.nama; }).join('; ') + '\n';
    return { teks: t, mg: mg };
  }
  V.ortu = function () {
    var o = teksOrtu(), h = '<h1>Untuk Orang Tua</h1><div class="kartu cetak"><pre class="ringkas">' + esc(o.teks) + '</pre></div>';
    h += '<div class="kartu"><h2>Yang bisa Ayah/Bunda lakukan</h2><ul>' +
      (o.mg < 5 ? '<li>Bantu anak memilih jam tetap setiap hari untuk dosis 15–20 menit, misalnya setelah mandi sore.</li>' : '<li>Anak sudah rutin. Beri pujian untuk usahanya, bukan hanya nilainya.</li>') +
      '<li>Tanyakan satu hal yang ia pelajari hari ini dan minta ia menjelaskannya kembali.</li>' +
      '<li>Lihat bagian "keluhan utama". Itu kebiasaan salah yang paling sering muncul, bukan tanda anak tidak mampu.</li>' +
      '<li>Perkiraan nilai adalah gambaran, bukan jaminan. Yang penting grafiknya naik dari waktu ke waktu.</li></ul></div>';
    h += '<a class="tombol utama" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(o.teks) + '">Bagikan lewat WhatsApp</a> <button class="tipis" data-act="cetak">Cetak / simpan PDF</button>';
    tampil(h);
  };
  V.atur = function () {
    var h = '<h1>Pengaturan</h1><div class="kartu"><label>Nama panggilan</label><input id="a-nama" value="' + esc(S.profil.nama) + '" maxlength="30">' +
      '<label>Tanggal TKA</label><input id="a-tka" type="date" value="' + S.tkaTgl + '"><h2>Hari ringan</h2>';
    S.ringan.forEach(function (r, i) { h += '<div class="ringan-baris"><input data-r="' + i + '" data-k="nama" value="' + esc(r.nama) + '"><input type="date" data-r="' + i + '" data-k="dari" value="' + r.dari + '"><input type="date" data-r="' + i + '" data-k="sampai" value="' + r.sampai + '"></div>'; });
    h += '<button class="utama" data-act="simpanAtur">Simpan pengaturan</button></div>';
    h += '<div class="kartu"><h2>Kode simpan progres</h2><p class="kecil">Semua data ada di perangkat ini saja. Salin kode ini dan simpan (misalnya kirim ke WhatsApp sendiri) untuk cadangan atau pindah perangkat.</p><textarea id="ekspor" readonly>' + E.ekspor() + '</textarea><button class="tipis" data-act="salin">Salin kode</button>' +
      '<p class="kecil">Pulihkan dari kode:</p><textarea id="impor" placeholder="Tempel kode TKASD1:..."></textarea><button class="tipis" data-act="impor">Pulihkan</button></div>';
    h += '<div class="kartu"><h2>Mulai dari awal</h2><p class="kecil">Menghapus semua hasil tes dan latihan di perangkat ini.</p><button class="bahaya" data-act="reset">Hapus semua progres</button></div>';
    tampil(h);
  };
  V.tentang = function () {
    tampil('<h1>Tentang Diagnosa TKA SD</h1><div class="kartu"><p>Aplikasi persiapan Tes Kemampuan Akademik (TKA) SD dengan cara kerja seperti dokter: <b>periksa</b> dulu dengan tes diagnosa, temukan <b>pola kesalahan</b> anak, beri <b>resep</b> latihan harian yang menyasar materi paling lemah, lalu <b>kontrol</b> setiap 2 minggu.</p>' +
      '<p>Materi mengikuti kisi-kisi TKA SD: Matematika (bilangan, geometri dan pengukuran, data) dan Bahasa Indonesia (memahami teks informasi dan fiksi). Bentuk soal: pilihan ganda, pilihan ganda kompleks, dan benar/salah.</p>' +
      '<p class="kecil">Perkiraan nilai hanya gambaran dari hasil latihan, bukan jaminan nilai TKA. Bukan produk resmi Kemendikdasmen.</p></div>' + kartuPembuat() +
      (S.akses ? '<button class="tipis" data-go="lainnya">‹ Kembali</button>' : '<button class="tipis" data-act="keKunci">‹ Kembali</button>'));
  };

  // ---------- aksi tombol ----------
  var aksi = {
    masuk: function () {
      var k = el('kode').value, h = TKA.cekKode(k);
      if (!h) { el('pesan').textContent = 'Kode belum cocok. Periksa lagi huruf dan angkanya (contoh: AB3K-7QXZ).'; return; }
      S.akses = { h: h, tgl: E.hariIni() }; E.simpan(); APP.ke('beranda');
    },
    keKunci: function () { APP.ke('kunci'); },
    simpanProfil: function () {
      var n = el('p-nama').value.trim(); if (!n) { toast('Nama panggilan belum diisi.'); return; }
      S.profil = { nama: n, sekolah: el('p-sekolah').value.trim() }; if (el('p-tka').value) S.tkaTgl = el('p-tka').value;
      E.simpan(); APP.ke('beranda');
    },
    mulaiDiag: function () { mulaiTes(E.buatDiag()); },
    mulaiKontrol: function () { mulaiTes(E.buatKontrol()); },
    mulaiSim: function () { if (confirm('Simulasi berlangsung 2 × 75 menit. Siapkan waktu yang tenang. Mulai sekarang?')) mulaiTes(E.buatSimulasi(E.simDikerjakan() + 1)); },
    mulaiDosis: function () { mulaiTes(E.dosisHariIni()); },
    latih: function (b) { if (S.berjalan && !confirm('Ada tes yang belum selesai. Ganti dengan latihan ini? Kemajuan tes itu akan hilang.')) return; mulaiTes(E.latihanMateri(b.dataset.m, 5)); },
    lanjut: function () { APP.ke('tes'); },
    batalTes: function () { if (confirm('Batalkan dan hapus kemajuan ' + S.berjalan.tes.nama + '?')) { S.berjalan = null; E.simpan(); APP.ke('beranda'); } },
    keluarTes: function () { E.simpan(); APP.ke('beranda'); },
    pilih: function (b) {
      var B = S.berjalan, it = B.tes.items[B.idx], i = +b.dataset.i;
      if (it.tipe === 'pg') B.jawab[B.idx] = i;
      else { var a = (B.jawab[B.idx] || []).slice(), p = a.indexOf(i); if (p >= 0) a.splice(p, 1); else a.push(i); B.jawab[B.idx] = a.sort(); }
      E.simpan(); V.tes();
    },
    bs: function (b) {
      var B = S.berjalan, it = B.tes.items[B.idx], a = (B.jawab[B.idx] || it.pernyataan.map(function () { return null; })).slice();
      a[+b.dataset.i] = b.dataset.v === 'true'; B.jawab[B.idx] = a; E.simpan(); V.tes();
    },
    periksa: function () {
      var B = S.berjalan, it = B.tes.items[B.idx]; B.cek[B.idx] = true;
      E.catat(it, B.jawab[B.idx], 'latihan'); E.simpan(); V.tes();
    },
    kembar: function () {
      var B = S.berjalan, tw = E.kembaran(B.tes.items[B.idx]); if (!tw) { toast('Belum ada soal kembaran untuk soal ini.'); return; }
      tw.kembar = true; B.tes.items.splice(B.idx + 1, 0, tw); B.jawab.splice(B.idx + 1, 0, null); B.cek.splice(B.idx + 1, 0, false);
      B.idx++; E.simpan(); V.tes();
    },
    maju: function () { var B = S.berjalan, d = idxBagian(), p = d.indexOf(B.idx); if (p < d.length - 1) { B.idx = d[p + 1]; E.simpan(); APP.ke('tes'); } },
    mundur: function () { var B = S.berjalan, d = idxBagian(), p = d.indexOf(B.idx); if (p > 0) { B.idx = d[p - 1]; E.simpan(); APP.ke('tes'); } },
    loncat: function (b) { S.berjalan.idx = +b.dataset.i; E.simpan(); APP.ke('tes'); },
    selesaiBagian: function () {
      var B = S.berjalan;
      if (!B.tes.latihan) {
        var kosong = idxBagian().filter(function (i) { return !lengkap(B.tes.items[i], B.jawab[i]); }).length;
        if (!confirm(kosong ? 'Masih ada ' + kosong + ' soal belum dijawab. Tetap kumpulkan?' : 'Kumpulkan jawaban bagian ini?')) return;
      }
      if (timer) { clearInterval(timer); timer = null; }
      tutupBagian();
    },
    lihatBahas: function () { APP.ke('bahas'); },
    kembaliHasil: function () { APP.ke('hasil'); },
    cetak: function () { window.print(); },
    simpanAtur: function () {
      var n = el('a-nama').value.trim(); if (n) S.profil.nama = n;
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
      if (!confirm('Progres di perangkat ini akan diganti dengan isi kode. Lanjutkan?')) return;
      try { var akses = S.akses; E.impor(el('impor').value); S = E.S; if (!S.akses) S.akses = akses; E.simpan(); toast('Progres berhasil dipulihkan.'); APP.ke('beranda'); }
      catch (e) { toast('Gagal: ' + e.message); }
    },
    reset: function () { if (confirm('Yakin menghapus semua progres? Ini tidak bisa dibatalkan.')) { E.reset(); S = E.S; APP.ke('profil'); } }
  };

  APP.mulai = function () {
    S = E.muat();
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act],[data-go]'); if (!b || b.disabled) return;
      if (b.dataset.go) { if (S.berjalan && layar === 'tes') E.simpan(); APP.ke(b.dataset.go); }
      else if (aksi[b.dataset.act]) aksi[b.dataset.act](b);
    });
    APP.ke('beranda');
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(function () {});
  };
})(typeof window !== 'undefined' ? window : globalThis);
