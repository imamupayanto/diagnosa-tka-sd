/* Dokter TKA SD - paket try out siap cetak (bisa disimpan sebagai PDF lewat menu cetak) */
(function (G) {
  var TKA = G.TKA, U = TKA.util;
  var HURUF = 'ABCDEFGH';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var isiPar = function (p) { return /^</.test(p) ? '<div class="isi-html">' + p + '</div>' : '<p>' + p + '</p>'; };
  function seedDari(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // Satu paket: 30 soal Matematika (sebaran mirip TKA) + soal dari 5 teks bacaan.
  // Nomor paket yang sama selalu menghasilkan soal yang sama, jadi bisa dicetak ulang.
  TKA.buatPaket = function (no) {
    var r = U.rng(seedDari('paket-tka-' + no)), mat = [];
    var dist = [['pecahan', 6], ['operasi', 5], ['kpk', 4], ['geometri', 6], ['ukur', 5], ['data', 4]];
    dist.forEach(function (x) { for (var i = 0; i < x[1]; i++) { var it = TKA.soalMat(r, x[0], i % 3 === 2 ? 3 : i % 3 === 0 ? 1 : 2); if (it) mat.push(it); } });
    mat = U.shuffle(r, mat);
    // teks bacaan bergiliran: tiap 8 paket semua 40 teks terpakai sekali
    var ids = U.shuffle(U.rng(seedDari('urutan-teks')), TKA.BACAAN.map(function (b) { return b.id; }));
    var mulai = (((no - 1) % 8) + 8) % 8 * 5, teks = ids.slice(mulai, mulai + 5);
    var semua = TKA.semuaSoalBI(), bi = [];
    teks.forEach(function (id) { semua.forEach(function (it) { if (it.bacaan === id) bi.push(it); }); });
    return { no: no, mat: mat, bi: bi, teks: teks };
  };

  function opsiHtml(it) {
    if (it.tipe === 'bs') {
      return '<table class="c-bs"><tr><th>Pernyataan</th><th>Benar</th><th>Salah</th></tr>' + it.pernyataan.map(function (p) {
        return '<tr><td>' + p.t + '</td><td class="c-kotak">◯</td><td class="c-kotak">◯</td></tr>'; }).join('') + '</table>';
    }
    return '<ol class="c-opsi">' + it.opsi.map(function (o, i) { return '<li><b>' + HURUF[i] + '.</b> ' + o.t + '</li>'; }).join('') + '</ol>';
  }
  function soalHtml(it, n) {
    var ket = it.tipe === 'pgk' ? '<div class="c-ket">Jawaban bisa lebih dari satu.</div>' : '';
    return '<div class="c-soal"><div class="c-no">' + n + '.</div><div class="c-isi"><div class="c-teks">' + it.teks + '</div>' + ket + opsiHtml(it) + '</div></div>';
  }
  function kunci(it) {
    if (it.tipe === 'bs') return it.pernyataan.map(function (p, i) { return (i + 1) + ') ' + (p.ok ? 'B' : 'S'); }).join(', ');
    return it.opsi.map(function (o, i) { return o.ok ? HURUF[i] : ''; }).join('');
  }
  function lembarJawab(n0, items) {
    return items.map(function (it, i) {
      var n = n0 + i, isi;
      if (it.tipe === 'bs') isi = it.pernyataan.map(function (p, j) { return '<span class="c-lj-bs">' + (j + 1) + ') B / S</span>'; }).join('');
      else isi = it.opsi.map(function (o, j) { return '<span class="c-bul">' + HURUF[j] + '</span>'; }).join('');
      return '<div class="c-lj"><b>' + n + '.</b>' + isi + '</div>';
    }).join('');
  }

  TKA.htmlPaket = function (no, denganKunci, contoh) {
    var P = TKA.buatPaket(no), nM = P.mat.length, nB = P.bi.length, kode = ('0' + no).slice(-2);
    var h = '<section class="c-hal c-cover"><div class="c-pita">TRY OUT</div><div class="c-cv-atas">TKA SD 2027</div>' +
      '<div class="c-cv-judul">Paket ' + (contoh ? 'Contoh' : kode) + '</div>' +
      '<div class="c-cv-mapel"><span>🔢 Matematika</span><span>📖 Bahasa Indonesia</span></div>' +
      '<div class="c-cv-isi"><div><b>' + nM + '</b>soal Matematika</div><div><b>' + nB + '</b>soal B. Indonesia</div><div><b>2 × 75</b>menit</div></div>' +
      '<div class="c-cv-data"><div>Nama<i></i></div><div>Kelas<i></i></div><div>Sekolah<i></i></div><div>Nilai<i></i></div></div>' +
      '<div class="c-cv-kaki"><b class="c-merek"><img src="img/logo-putih.svg" alt="">Dokter TKA <i>SD</i></b><span>Disusun oleh Imam Upayanto dan tim' + (denganKunci ? ' · dilengkapi kunci dan pembahasan' : '') + '</span></div></section>';
    h += '<section class="c-hal"><h2>Petunjuk</h2><ol class="c-petunjuk"><li>Tulis nama, kelas, dan sekolah di sampul.</li><li>Kerjakan Matematika dulu selama 75 menit, istirahat, lalu Bahasa Indonesia 75 menit.</li>' +
      '<li>Tandai jawaban di lembar jawaban di halaman belakang.</li><li>Soal bertanda "Jawaban bisa lebih dari satu" boleh memilih beberapa jawaban.</li><li>Untuk soal Benar/Salah, tandai B atau S pada setiap pernyataan.</li></ol>' +
      '<h2 class="c-bagian">Bagian A · Matematika</h2>' + P.mat.map(function (it, i) { return soalHtml(it, i + 1); }).join('') + '</section>';
    h += '<section class="c-hal"><h2 class="c-bagian">Bagian B · Bahasa Indonesia</h2>';
    var n = nM, akhir = null;
    P.bi.forEach(function (it) {
      if (it.bacaan !== akhir) { akhir = it.bacaan; var bc = TKA.bacaan(it.bacaan); h += '<div class="c-bacaan"><h3>' + esc(bc.judul) + '</h3>' + bc.isi.map(isiPar).join('') + '</div>'; }
      n++; h += soalHtml(it, n);
    });
    h += '</section>';
    h += '<section class="c-hal"><h2>Lembar Jawaban · Paket ' + (contoh ? 'Contoh' : kode) + '</h2><div class="c-lj-nama">Nama: ......................................  Kelas: ........</div>' +
      '<h3>Matematika</h3><div class="c-lj-grid">' + lembarJawab(1, P.mat) + '</div><h3>Bahasa Indonesia</h3><div class="c-lj-grid">' + lembarJawab(nM + 1, P.bi) + '</div></section>';
    if (denganKunci) {
      h += '<section class="c-hal c-kunci"><h2>Kunci dan Pembahasan · Paket ' + (contoh ? 'Contoh' : kode) + '</h2><p class="c-ket">Untuk Ayah/Bunda. Lepas halaman ini sebelum diberikan ke anak.</p>' +
        P.mat.concat(P.bi).map(function (it, i) { return '<div class="c-kb"><b>' + (i + 1) + '. ' + kunci(it) + '</b> ' + (it.bahas || '') + '</div>'; }).join('') + '</section>';
    }
    return { html: h, jumlah: nM + nB };
  };
})(typeof window !== 'undefined' ? window : globalThis);
