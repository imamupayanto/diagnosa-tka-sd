/* Hasil cek gratis: simpan otomatis tanpa nama anak ke Supabase, dan siapkan pesan WA ke admin.
   Dipakai aplikasi SD dan SMP. Lihat supabase/hasil_tes.sql. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var H = TKA.hasilTes = {};
  var HURUF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  H.kodeBaru = function () {
    var k = 'H', a = new Uint8Array(6);
    try { G.crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 6; i++) a[i] = Math.floor(Math.random() * 256); }
    for (var j = 0; j < 6; j++) k += HURUF[a[j] % HURUF.length];
    return k;
  };
  H.asal = function () { return G.location && /(^|\.)imamupayanto\.web\.id$/.test(G.location.hostname) ? 'live' : 'pratinjau'; };
  H.bersihWA = function (s) {
    var d = String(s || '').replace(/[^0-9]/g, '');
    if (/^628\d{7,12}$/.test(d)) return '0' + d.slice(2);
    if (/^8\d{8,12}$/.test(d)) return '0' + d;
    return d;
  };
  H.validWA = function (s) { return /^08\d{8,12}$/.test(H.bersihWA(s)); };
  H.ke62 = function (s) { var w = H.bersihWA(s); return /^08/.test(w) ? '62' + w.slice(1) : w; };
  var KWA = 'tka_wa_ref';
  // Tangkap parameter ?wa= dari link admin dan simpan menempel di perangkat
  (function () {
    try {
      var m = /[?&]wa=([^&]+)/i.exec(G.location && G.location.search || '');
      if (m) {
        var w = H.bersihWA(decodeURIComponent(m[1]));
        if (H.validWA(w)) G.localStorage.setItem(KWA, w);
      }
    } catch (e) {}
  })();
  H.waRef = function () {
    try { var w = G.localStorage.getItem(KWA); return H.validWA(w) ? w : ''; } catch (e) { return ''; }
  };
  H.simpanWA = function (s) {
    var w = H.bersihWA(s);
    if (H.validWA(w)) { try { G.localStorage.setItem(KWA, w); } catch (e) {} }
    return w;
  };

  function escH(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  H.kartuSertifikat = function (o) {
    var jenjang = o.jenjang === 'smp' ? 'SMP' : 'SD';
    var nama = escH(o.nama || 'Ananda'), kota = escH(o.kota || 'Indonesia');
    var mat = o.nilaiMat != null ? o.nilaiMat : '-', bi = o.nilaiBi != null ? o.nilaiBi : '-';
    return '<div class="kartu" style="background:linear-gradient(160deg,#fffdf7 0%,#fef3c7 100%);border:2px solid #d97706;position:relative;overflow:hidden">' +
      '<div style="text-align:center;border:1.5px dashed #d97706;border-radius:14px;padding:16px 14px;background:rgba(255,255,255,.86)">' +
      '<div style="font-size:.75rem;font-weight:900;letter-spacing:1.2px;color:#b45309;text-transform:uppercase">🏅 Sertifikat Sementara · Cek Kilat TKA ' + jenjang + '</div>' +
      '<div style="font-size:.82rem;color:#64748b;margin-top:8px">Diberikan kepada</div>' +
      '<div style="font-size:1.35rem;font-weight:900;color:#1e293b;margin-top:2px">' + nama + '</div>' +
      '<div style="font-size:.86rem;font-weight:700;color:#475569">Asal: ' + kota + '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0">' +
      '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px"><div style="font-size:.75rem;color:#64748b">Matematika</div><div style="font-size:1.35rem;font-weight:900;color:#1d4ed8">' + mat + '</div></div>' +
      '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px"><div style="font-size:.75rem;color:#64748b">B. Indonesia</div><div style="font-size:1.35rem;font-weight:900;color:#1d4ed8">' + bi + '</div></div>' +
      '</div>' +
      '<div style="font-size:.75rem;color:#64748b">Hasil Pemeriksaan Awal (12 dari 30 soal) · ' + escH(o.tgl || '') + ' · No. ' + escH(o.noLap || '') + '</div>' +
      '<div style="margin-top:10px;display:flex;flex-direction:column;align-items:center">' +
      '<img src="img/ttd-imam.png" alt="Tanda tangan Imam Upayanto" style="height:46px;width:auto;display:block;margin-bottom:2px" onerror="this.style.display=\'none\'">' +
      '<div style="font-size:.85rem;font-weight:900;color:#1e293b">Imam Upayanto, M.Pd.</div>' +
      '<div style="font-size:.72rem;color:#64748b">Penyusun Dokter TKA</div>' +
      '</div></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">' +
      '<button class="utama" type="button" data-act="unduhSertifikat">📥 Simpan Gambar</button>' +
      '<button class="tipis" type="button" data-act="bagiSertifikat">📲 Bagikan</button>' +
      '</div></div>';
  };

  H.buatCanvasSertifikat = function (o, cb) {
    var cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
    var ctx = cv.getContext('2d');
    var jenjang = o.jenjang === 'smp' ? 'SMP' : 'SD';
    // Background cream gradient
    var gr = ctx.createLinearGradient(0, 0, 1080, 1350);
    gr.addColorStop(0, '#fffdf7'); gr.addColorStop(1, '#fef3c7');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, 1080, 1350);
    // Outer & inner gold border
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 14; ctx.strokeRect(36, 36, 1008, 1278);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillRect(68, 68, 944, 1214);
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4; ctx.setLineDash([12, 8]); ctx.strokeRect(78, 78, 924, 1194); ctx.setLineDash([]);
    // Header ribbon
    ctx.fillStyle = '#1d4ed8'; ctx.fillRect(140, 130, 800, 74);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('DOKTER TKA ' + jenjang + ' · PERSIAPAN TKA 2027', 540, 178);
    // Title
    ctx.fillStyle = '#b45309'; ctx.font = 'bold 46px sans-serif';
    ctx.fillText('SERTIFIKAT SEMENTARA', 540, 290);
    ctx.fillStyle = '#475569'; ctx.font = '28px sans-serif';
    ctx.fillText('Hasil Cek Kilat Kemampuan Akademik', 540, 340);
    // Recipient
    ctx.fillStyle = '#64748b'; ctx.font = '26px sans-serif';
    ctx.fillText('Diberikan kepada:', 540, 430);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 58px sans-serif';
    ctx.fillText(o.nama || 'Siswa', 540, 505);
    ctx.fillStyle = '#334155'; ctx.font = 'bold 32px sans-serif';
    ctx.fillText('Asal: ' + (o.kota || 'Indonesia'), 540, 560);
    // Score cards
    function kotak(x, judul, nilai, rata) {
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(x, 625, 380, 210);
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3; ctx.strokeRect(x, 625, 380, 210);
      ctx.fillStyle = '#475569'; ctx.font = 'bold 28px sans-serif'; ctx.fillText(judul, x + 190, 675);
      ctx.fillStyle = '#1d4ed8'; ctx.font = 'bold 84px sans-serif'; ctx.fillText(nilai != null ? String(nilai) : '-', x + 190, 765);
      ctx.fillStyle = '#64748b'; ctx.font = '22px sans-serif'; ctx.fillText('Rata-rata nasional: ' + rata, x + 190, 812);
    }
    kotak(130, 'Matematika', o.nilaiMat, o.rataMat || 43);
    kotak(570, 'Bahasa Indonesia', o.nilaiBi, o.rataBi || 60);
    // Info note
    ctx.fillStyle = '#475569'; ctx.font = '24px sans-serif';
    ctx.fillText('Hasil Pemeriksaan Awal (12 dari 30 soal diagnosa lengkap)', 540, 895);
    ctx.fillStyle = '#64748b'; ctx.font = '22px sans-serif';
    ctx.fillText('Tanggal: ' + (o.tgl || '') + '  ·  No. ' + (o.noLap || ''), 540, 935);
    // Footer & signature
    function selesai() {
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 32px sans-serif'; ctx.fillText('Imam Upayanto, M.Pd.', 540, 1145);
      ctx.fillStyle = '#64748b'; ctx.font = '24px sans-serif'; ctx.fillText('Penyusun Dokter TKA', 540, 1182);
      ctx.fillStyle = '#1d4ed8'; ctx.font = 'bold 24px sans-serif'; ctx.fillText('tka.imamupayanto.web.id', 540, 1238);
      cb(cv);
    }
    var img = new Image();
    img.onload = function () {
      var th = 120, tw = Math.round(img.width * th / img.height);
      ctx.drawImage(img, 540 - tw / 2, 980, tw, th);
      selesai();
    };
    img.onerror = selesai;
    img.src = 'img/ttd-imam.png';
  };

  H.idPerangkat = function () {
    var k = 'tka_dev_id', id = '';
    try { id = G.localStorage.getItem(k) || ''; } catch (e) {}
    if (!/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
      var a = new Uint8Array(12);
      try { G.crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 12; i++) a[i] = Math.floor(Math.random() * 256); }
      id = 'D' + Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      try { G.localStorage.setItem(k, id); } catch (e) {}
    }
    return id;
  };
  H.aktivasiKode = function (hash, info) {
    var c = TKA.SUPABASE || {}; if (!c.URL || !c.KUNCI || typeof fetch !== 'function') return Promise.resolve({ ok: true, offline: true });
    var h = { apikey: c.KUNCI, 'Content-Type': 'application/json' };
    if (/^eyJ/.test(c.KUNCI)) h.Authorization = 'Bearer ' + c.KUNCI;
    var endpoint = c.URL.replace(/\/+$/, '') + '/rest/v1/rpc/aktivasi_kode';
    var base = { p_hash: hash, p_perangkat: H.idPerangkat() };
    var full = info ? Object.assign({}, base, {
      p_jenjang: info.jenjang || null, p_nama: info.nama || null, p_wa: info.wa || null, p_kota: info.kota || null
    }) : base;
    return fetch(endpoint, { method: 'POST', headers: h, body: JSON.stringify(full) })
      .then(function (r) {
        if (r.ok) return r.json();
        if (info) return fetch(endpoint, { method: 'POST', headers: h, body: JSON.stringify(base) }).then(function (r2) { return r2.ok ? r2.json() : { ok: true, offline: true }; });
        return { ok: true, offline: true };
      }).catch(function () { return { ok: true, offline: true }; });
  };
  H.simpan = function (d) {
    var c = TKA.SUPABASE || {}; if (!c.URL || !c.KUNCI || typeof fetch !== 'function') return Promise.resolve(false);
    var h = { apikey: c.KUNCI, 'Content-Type': 'application/json' };
    if (/^eyJ/.test(c.KUNCI)) h.Authorization = 'Bearer ' + c.KUNCI;
    var endpoint = c.URL.replace(/\/+$/, '') + '/rest/v1/rpc/kirim_hasil_tes';
    var base = {
      p_kode: d.kode, p_jenjang: d.jenjang, p_nilai_mat: d.nilaiMat, p_nilai_bi: d.nilaiBi, p_benar_mat: d.benarMat, p_soal_mat: d.soalMat,
      p_benar_bi: d.benarBi, p_soal_bi: d.soalBi, p_lemah: d.lemah, p_asal: H.asal()
    };
    var full = Object.assign({}, base, { p_nama: d.nama || null, p_kota: d.kota || null, p_wa: d.wa || null });
    return fetch(endpoint, { method: 'POST', headers: h, body: JSON.stringify(full) })
      .then(function (r) {
        if (r.ok) return true;
        return fetch(endpoint, { method: 'POST', headers: h, body: JSON.stringify(base) }).then(function (r2) { return r2.ok; });
      }).catch(function () { return false; });
  };
  var _lastSync = '';
  H.syncProgres = function (S, E, jenjang) {
    if (!S || !S.akses || !S.akses.h || !E) return;
    var c = TKA.SUPABASE || {}; if (!c.URL || !c.KUNCI || typeof fetch !== 'function') return;
    try {
      var harian = S.harian || {};
      var totalMisi = Object.keys(harian).filter(function (d) { return harian[d] && harian[d].dosis; }).length;
      var streak = typeof E.runtutan === 'function' ? E.runtutan() : 0;
      var tesList = (S.tes || []).slice();
      function ringkasMapel(m) {
        var st = typeof E.statusMapel === 'function' ? E.statusMapel(m) : null;
        var kini = st && st.p ? st.p.nilai : null;
        var awal = null;
        for (var i = 0; i < tesList.length; i++) {
          var t = tesList[i];
          var sm = t && t.skor ? t.skor[m] : null;
          if (sm && sm.n > 0) { awal = Math.round(sm.b * 100 / sm.n); break; }
        }
        if (awal == null) awal = kini;
        var kuat = 0, cukup = 0, lemah = 0, daftar = [];
        var urut = TKA.URUT_MATERI || Object.keys(TKA.MATERI || {});
        var M = urut.map(function (id) {
          var info = (TKA.MATERI || {})[id];
          return info ? { id: id, mapel: info.mapel, nama: info.nama } : null;
        }).filter(function (x) { return x && x.mapel === m; });
        M.forEach(function (x) {
          var s = typeof E.kesehatan === 'function' ? E.kesehatan(x.id) : null;
          var z = s && s.status && s.status !== 'abu' ? s.status : 'belum';
          if (z === 'hijau') kuat++; else if (z === 'kuning') cukup++; else if (z === 'merah') lemah++;
          if (z !== 'belum') daftar.push({ nama: x.nama, z: z });
        });
        return { awal: awal, kini: kini, kuat: kuat, cukup: cukup, lemah: lemah, total: M.length, daftar: daftar };
      }
      var mat = ringkasMapel('mat'), bi = ringkasMapel('bi');
      var fokus = [];
      ['mat', 'bi'].forEach(function (m) {
        var nm = m === 'mat' ? 'Matematika' : 'B. Indonesia';
        (m === 'mat' ? mat : bi).daftar.forEach(function (x) {
          if (x.z === 'merah' && fokus.length < 3) fokus.push({ mapel: nm, nama: x.nama });
        });
      });
      var riwayat = tesList.slice(-5).reverse().map(function (t) {
        var jenis = t.nama || (t.jenis === 'diag' ? 'Diagnosa' : (t.jenis === 'tryout' ? 'Try Out' : (t.jenis === 'dosis' ? 'Misi Harian' : 'Latihan')));
        var sm = t.skor && t.skor.mat ? t.skor.mat : { b: 0, n: 0 };
        var sb = t.skor && t.skor.bi ? t.skor.bi : { b: 0, n: 0 };
        var benar = t.benar != null ? t.benar : ((sm.b || 0) + (sb.b || 0));
        var total = t.total != null ? t.total : ((sm.n || 0) + (sb.n || 0));
        return { tgl: t.tgl || '', jenis: jenis, benar: benar, total: total };
      });
      var payload = {
        nama: (S.profil || {}).nama || 'Siswa',
        tglAktif: typeof E.hariIni === 'function' ? E.hariIni() : '',
        streak: streak,
        totalMisi: totalMisi,
        mat: mat,
        bi: bi,
        fokus: fokus,
        riwayat: riwayat
      };
      var sig = jenjang + '|' + JSON.stringify(payload);
      if (sig === _lastSync) return;
      _lastSync = sig;
      var h = { apikey: c.KUNCI, 'Content-Type': 'application/json' };
      if (/^eyJ/.test(c.KUNCI)) h.Authorization = 'Bearer ' + c.KUNCI;
      fetch(c.URL.replace(/\/+$/, '') + '/rest/v1/rpc/simpan_progres_anak', {
        method: 'POST', headers: h,
        body: JSON.stringify({ p_hash: S.akses.h, p_jenjang: jenjang, p_data: payload })
      }).catch(function () {});
    } catch (e) {}
  };
})(typeof window !== 'undefined' ? window : globalThis);
