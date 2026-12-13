/* Diagnosa TKA SD - Ruang Belajar: pelajaran singkat dengan contoh langkah demi langkah.
   Setiap pelajaran: inti (konsep), contoh terbimbing, kebiasaan salah (awas), tips, lalu latihan. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  function f(a, b) { return '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>'; }
  var L = [];
  function P(o) { L.push(o); }

  // ================= PECAHAN =================
  P({ id: 'pec-banding', m: 'pecahan', judul: 'Membandingkan pecahan', gen: ['pecBanding'], x: ['penyebut-besar'],
    inti: '<p>Pecahan menunjukkan <b>bagian dari keseluruhan</b>. ' + f(3, 4) + ' artinya keseluruhan dibagi 4 bagian sama besar, lalu diambil 3.</p>' +
      '<p>Semakin <b>besar penyebutnya</b>, semakin <b>kecil</b> tiap bagiannya. Kue yang dibagi 8 potongannya lebih kecil daripada kue yang dibagi 4. Jadi ' + f(1, 8) + ' lebih kecil dari ' + f(1, 4) + '.</p>' +
      '<p>Cara paling aman membandingkan dua pecahan: <b>samakan penyebutnya</b>, lalu bandingkan pembilangnya.</p>',
    contoh: [
      { s: 'Mana yang lebih besar, ' + f(2, 3) + ' atau ' + f(3, 5) + '?', l: ['Cari penyebut bersama: KPK dari 3 dan 5 adalah 15.', f(2, 3) + ' = ' + f(10, 15) + ' (kali 5 atas dan bawah).', f(3, 5) + ' = ' + f(9, 15) + ' (kali 3 atas dan bawah).', '10 lebih dari 9, jadi ' + f(10, 15) + ' lebih besar.'], j: f(2, 3) + ' lebih besar.' },
      { s: 'Urutkan dari yang terkecil: ' + f(1, 2) + ', ' + f(3, 8) + ', ' + f(3, 4), l: ['Penyebut bersama: 8.', f(1, 2) + ' = ' + f(4, 8) + ', ' + f(3, 4) + ' = ' + f(6, 8) + ', ' + f(3, 8) + ' tetap.', 'Bandingkan pembilang: 3, 4, 6.'], j: f(3, 8) + ', ' + f(1, 2) + ', ' + f(3, 4) }
    ],
    awas: 'Jangan mengira ' + f(1, 9) + ' lebih besar dari ' + f(1, 3) + ' hanya karena 9 lebih besar dari 3. Pikirkan: kue dibagi 9 potongannya lebih kecil.',
    tip: 'Trik cepat: kali silang. Untuk ' + f(2, 3) + ' dan ' + f(3, 5) + ': 2 × 5 = 10 dan 3 × 3 = 9. Hasil yang lebih besar ada di pecahan pertama.' });

  P({ id: 'pec-senilai', m: 'pecahan', judul: 'Pecahan senilai dan menyederhanakan', gen: ['pecSenilai'], x: ['senilai-tambah'],
    inti: '<p>Pecahan senilai adalah pecahan yang <b>nilainya sama</b> walau angkanya berbeda, misalnya ' + f(1, 2) + ' = ' + f(2, 4) + ' = ' + f(3, 6) + '.</p>' +
      '<p>Aturannya: pembilang dan penyebut <b>dikali atau dibagi dengan bilangan yang sama</b>. Bukan ditambah!</p>' +
      '<p>Menyederhanakan pecahan berarti membagi pembilang dan penyebut dengan <b>FPB</b> keduanya.</p>',
    contoh: [
      { s: 'Sederhanakan ' + f(18, 24) + '.', l: ['Cari FPB dari 18 dan 24: 6.', '18 : 6 = 3 dan 24 : 6 = 4.'], j: f(3, 4) },
      { s: 'Lengkapi: ' + f(3, 5) + ' = ' + f('...', 20), l: ['5 menjadi 20 karena dikali 4.', 'Pembilang juga dikali 4: 3 × 4 = 12.'], j: f(12, 20) }
    ],
    awas: f(2, 3) + ' tidak sama dengan ' + f(3, 4) + ' walaupun atas dan bawah sama-sama ditambah 1. Menambah mengubah nilai pecahan, mengali tidak.',
    tip: 'Kalau ragu, cek dengan kali silang: ' + f(3, 5) + ' dan ' + f(12, 20) + ' senilai karena 3 × 20 = 60 dan 5 × 12 = 60.' });

  P({ id: 'pec-jumlah', m: 'pecahan', judul: 'Menjumlah dan mengurang pecahan', gen: ['pecJumlah', 'pecCampuran'], x: ['jumlah-penyebut'],
    inti: '<p>Pecahan hanya bisa dijumlah atau dikurang jika <b>penyebutnya sama</b>.</p><ol><li>Samakan penyebut (pakai KPK).</li><li>Jumlahkan atau kurangkan <b>pembilangnya saja</b>. Penyebut tetap.</li><li>Sederhanakan jika bisa.</li></ol>' +
      '<p>Untuk pecahan campuran, ubah dulu menjadi pecahan biasa. Contoh: 2' + f(1, 3) + ' = ' + f(7, 3) + ' (2 × 3 + 1 = 7).</p>',
    contoh: [
      { s: f(1, 4) + ' + ' + f(2, 3) + ' = ...', l: ['KPK dari 4 dan 3 adalah 12.', f(1, 4) + ' = ' + f(3, 12) + ' dan ' + f(2, 3) + ' = ' + f(8, 12) + '.', '3 + 8 = 11, penyebut tetap 12.'], j: f(11, 12) },
      { s: '2' + f(1, 2) + ' − ' + f(3, 4) + ' = ...', l: ['Ubah ke pecahan biasa: 2' + f(1, 2) + ' = ' + f(5, 2) + '.', 'Penyebut bersama 4: ' + f(5, 2) + ' = ' + f(10, 4) + '.', '10 − 3 = 7, jadi ' + f(7, 4) + ' = 1' + f(3, 4) + '.'], j: '1' + f(3, 4) }
    ],
    awas: f(1, 4) + ' + ' + f(2, 3) + ' bukan ' + f(3, 7) + '. Penyebut tidak pernah dijumlahkan.',
    tip: 'Periksa kewajaran: ' + f(1, 4) + ' + ' + f(2, 3) + ' pasti lebih dari ' + f(2, 3) + '. Kalau hasilmu lebih kecil, pasti ada yang salah.' });

  P({ id: 'pec-kali', m: 'pecahan', judul: 'Mengali dan membagi pecahan', gen: ['pecKali'], x: ['salah-kali-pecahan'],
    inti: '<p><b>Mengali:</b> pembilang kali pembilang, penyebut kali penyebut. Tidak perlu menyamakan penyebut.</p>' +
      '<p><b>Membagi:</b> ubah menjadi kali, lalu <b>balik</b> pecahan pembaginya. Ingat: "bagi berarti kali kebalikannya".</p>',
    contoh: [
      { s: f(2, 3) + ' × ' + f(3, 5) + ' = ...', l: ['Pembilang: 2 × 3 = 6.', 'Penyebut: 3 × 5 = 15.', f(6, 15) + ' disederhanakan (bagi 3).'], j: f(2, 5) },
      { s: f(3, 4) + ' : ' + f(1, 2) + ' = ...', l: ['Ubah menjadi kali dan balik pembagi: ' + f(3, 4) + ' × ' + f(2, 1) + '.', '3 × 2 = 6 dan 4 × 1 = 4.', f(6, 4) + ' = 1' + f(1, 2) + '.'], j: '1' + f(1, 2) }
    ],
    awas: 'Saat membagi, yang dibalik adalah pecahan <b>kedua</b> (pembagi), bukan yang pertama.',
    tip: 'Membagi dengan ' + f(1, 2) + ' sama dengan mengali 2. Jadi hasilnya pasti lebih besar dari bilangan awal.' });

  P({ id: 'pec-dari', m: 'pecahan', judul: 'Pecahan dari suatu bilangan', gen: ['pecDari'], x: ['lupa-kali-pembilang'],
    inti: '<p>"' + f(3, 4) + ' dari 20" artinya 20 dibagi menjadi 4 bagian, lalu diambil 3 bagian.</p><ol><li>Bagi bilangan dengan <b>penyebut</b>.</li><li>Kalikan hasilnya dengan <b>pembilang</b>.</li></ol>' +
      '<p>Kata "dari" dalam soal pecahan berarti <b>kali</b>.</p>',
    contoh: [
      { s: 'Ibu membeli 24 butir telur. ' + f(3, 8) + ' bagian dipakai membuat kue. Berapa butir yang dipakai?', l: ['24 : 8 = 3 (satu bagian berisi 3 butir).', '3 × 3 = 9.'], j: '9 butir' },
      { s: 'Sisa telur dari soal di atas berapa?', l: ['Sisa bagian = 1 − ' + f(3, 8) + ' = ' + f(5, 8) + '.', '24 : 8 × 5 = 15. Atau: 24 − 9 = 15.'], j: '15 butir' }
    ],
    awas: 'Banyak yang berhenti di langkah pertama (24 : 8 = 3) lalu menjawab 3. Jangan lupa mengali dengan pembilang.',
    tip: 'Perhatikan pertanyaannya: yang ditanya bagian yang dipakai atau yang sisa?' });

  P({ id: 'pec-persen', m: 'pecahan', judul: 'Pecahan, desimal, dan persen', gen: ['pecPersen', 'pecPersenCerita', 'pecDesimal'], x: ['persen-salah'],
    inti: '<p>Persen artinya <b>per seratus</b>. 25% = ' + f(25, 100) + ' = 0,25.</p><ul><li>Pecahan ke persen: ubah penyebut menjadi 100, atau kali 100%.</li><li>Persen ke desimal: geser koma 2 angka ke kiri (40% = 0,40).</li><li>Desimal ke pecahan: 0,6 = ' + f(6, 10) + ' = ' + f(3, 5) + '.</li></ul>' +
      '<p>Hafalkan yang sering muncul: ' + f(1, 2) + ' = 50%, ' + f(1, 4) + ' = 25%, ' + f(3, 4) + ' = 75%, ' + f(1, 5) + ' = 20%, ' + f(1, 10) + ' = 10%.</p>',
    contoh: [
      { s: 'Ubah ' + f(3, 5) + ' menjadi persen.', l: ['Penyebut 5 dijadikan 100: kali 20.', '3 × 20 = 60, jadi ' + f(60, 100) + '.'], j: '60%' },
      { s: 'Harga tas Rp80.000 diskon 25%. Berapa harga setelah diskon?', l: ['25% dari 80.000 = ' + f(1, 4) + ' × 80.000 = 20.000.', '80.000 − 20.000 = 60.000.'], j: 'Rp60.000' }
    ],
    awas: '0,5 bukan 5%, tetapi 50%. Dan 0,05 = 5%. Hitung angka di belakang koma dengan teliti.',
    tip: 'Untuk soal diskon, cek kewajaran: harga setelah diskon pasti lebih murah dari harga awal.' });

  // ================= OPERASI HITUNG =================
  P({ id: 'op-urutan', m: 'operasi', judul: 'Urutan operasi hitung', gen: ['opUrutan', 'opBs'], x: ['urutan-operasi'],
    inti: '<p>Jika dalam satu soal ada beberapa operasi, kerjakan dengan urutan ini:</p><ol><li>Yang ada di dalam <b>kurung</b>.</li><li><b>Kali dan bagi</b>, dari kiri ke kanan.</li><li><b>Tambah dan kurang</b>, dari kiri ke kanan.</li></ol>' +
      '<p>Kali dan bagi "setingkat", jadi kerjakan yang lebih dulu muncul dari kiri. Begitu juga tambah dan kurang.</p>',
    contoh: [
      { s: '25 + 15 × 4 − 30 : 6 = ...', l: ['Kali dulu: 15 × 4 = 60.', 'Bagi: 30 : 6 = 5.', 'Sekarang 25 + 60 − 5 = 80.'], j: '80' },
      { s: '(48 − 12) : 4 × 3 = ...', l: ['Kurung dulu: 48 − 12 = 36.', 'Dari kiri: 36 : 4 = 9.', '9 × 3 = 27.'], j: '27' }
    ],
    awas: 'Mengerjakan 25 + 15 dulu (= 40), lalu × 4, hasilnya salah. Kali selalu lebih dulu daripada tambah.',
    tip: 'Sebelum menghitung, garis bawahi dulu bagian kali dan bagi di kertas coretan.' });

  P({ id: 'op-cerita', m: 'operasi', judul: 'Soal cerita: memilih operasi', gen: ['opCerita', 'opUang'], x: ['salah-operasi-cerita', 'salah-hitung'],
    inti: '<p>Soal cerita bisa dipecahkan dengan 4 langkah:</p><ol><li><b>Diketahui:</b> tulis angka-angka penting.</li><li><b>Ditanya:</b> apa yang dicari?</li><li><b>Pilih operasi:</b> digabung → tambah; diambil/dibandingkan → kurang; sama banyak berulang → kali; dibagi rata → bagi.</li><li><b>Hitung dan cek</b> apakah jawaban masuk akal.</li></ol>',
    contoh: [
      { s: 'Sekolah membeli 18 kardus buku. Setiap kardus berisi 24 buku. Buku dibagikan rata ke 9 kelas. Berapa buku setiap kelas?', l: ['Diketahui: 18 kardus, 24 buku per kardus, 9 kelas.', 'Jumlah buku: 18 × 24 = 432 (sama banyak berulang → kali).', 'Dibagi rata: 432 : 9 = 48.'], j: '48 buku' },
      { s: 'Tabungan Sinta Rp125.000. Ia membeli buku Rp37.500 dan pensil Rp8.500. Sisa tabungannya?', l: ['Total belanja: 37.500 + 8.500 = 46.000.', 'Sisa: 125.000 − 46.000 = 79.000.'], j: 'Rp79.000' }
    ],
    awas: 'Jangan langsung menghitung semua angka yang ada. Baca dulu apa yang ditanyakan.',
    tip: 'Selalu cek ulang dengan operasi kebalikannya. Contoh: 48 × 9 = 432, cocok.' });

  P({ id: 'op-taksir', m: 'operasi', judul: 'Pembulatan dan taksiran', gen: ['opTaksir'], x: ['pembulatan'],
    inti: '<p>Membulatkan ke puluhan terdekat: lihat angka <b>satuan</b>.</p><ul><li>0–4 → dibulatkan ke bawah (43 → 40).</li><li>5–9 → dibulatkan ke atas (47 → 50, 45 → 50).</li></ul>' +
      '<p>Ke ratusan terdekat, lihat angka puluhan (362 → 400, 349 → 300). Taksiran dipakai untuk memperkirakan hasil dengan cepat.</p>',
    contoh: [
      { s: 'Taksiran 84 × 32 dengan membulatkan ke puluhan terdekat.', l: ['84 → 80 (satuan 4, ke bawah).', '32 → 30 (satuan 2, ke bawah).', '80 × 30 = 2.400.'], j: '2.400' },
      { s: 'Bulatkan 1.250 ke ratusan terdekat.', l: ['Lihat angka puluhan: 5.', '5 dibulatkan ke atas, jadi 1.200 menjadi 1.300.'], j: '1.300' }
    ],
    awas: 'Angka 5 dibulatkan ke atas, bukan ke bawah.',
    tip: 'Pakai taksiran untuk mengecek hitunganmu. Jika 84 × 32 kamu hitung 268, jelas salah karena taksirannya sekitar 2.400.' });

  // ================= KPK, FPB, FAKTOR =================
  P({ id: 'kpk-faktor', m: 'kpk', judul: 'Faktor, kelipatan, dan bilangan prima', gen: ['faktorPgk', 'faktorPrima'], x: ['faktor-kelipatan'],
    inti: '<ul><li><b>Faktor</b> 12: bilangan yang membagi 12 habis → 1, 2, 3, 4, 6, 12. Faktor selalu <b>lebih kecil atau sama</b>.</li><li><b>Kelipatan</b> 4: hasil 4 × 1, 4 × 2, ... → 4, 8, 12, 16, ... Kelipatan selalu <b>lebih besar atau sama</b>.</li><li><b>Bilangan prima</b>: tepat punya 2 faktor (1 dan dirinya sendiri): 2, 3, 5, 7, 11, 13, ... Angka 1 bukan prima.</li></ul>' +
      '<p><b>Faktorisasi prima</b>: tulis bilangan sebagai perkalian bilangan prima, pakai pohon faktor.</p>',
    contoh: [
      { s: 'Faktorisasi prima dari 48.', l: ['48 = 2 × 24', '24 = 2 × 12', '12 = 2 × 6', '6 = 2 × 3', 'Kumpulkan: 2 × 2 × 2 × 2 × 3.'], j: '2<sup>4</sup> × 3' },
      { s: 'Apakah 51 bilangan prima?', l: ['Coba bagi dengan prima kecil: 51 : 3 = 17, habis.', 'Jadi 51 punya faktor 3 dan 17.'], j: 'Bukan prima (51 = 3 × 17).' }
    ],
    awas: 'Faktor dan kelipatan sering tertukar. Ingat: faktor itu "pembagi", kelipatan itu "hasil kali".',
    tip: 'Ciri habis dibagi 3: jumlah angkanya habis dibagi 3. Contoh 51 → 5 + 1 = 6, habis dibagi 3.' });

  P({ id: 'kpk-cara', m: 'kpk', judul: 'Mencari KPK dan FPB', gen: ['kpkCerita', 'fpbCerita'], x: ['kali-langsung'],
    inti: '<p>Tulis faktorisasi prima kedua bilangan, lalu:</p><ul><li><b>KPK</b>: ambil <b>semua</b> faktor prima, pilih pangkat yang <b>terbesar</b>.</li><li><b>FPB</b>: ambil faktor prima yang <b>sama</b> saja, pilih pangkat yang <b>terkecil</b>.</li></ul>',
    contoh: [
      { s: 'KPK dan FPB dari 12 dan 18.', l: ['12 = 2<sup>2</sup> × 3', '18 = 2 × 3<sup>2</sup>', 'KPK = 2<sup>2</sup> × 3<sup>2</sup> = 36.', 'FPB = 2 × 3 = 6.'], j: 'KPK 36, FPB 6' },
      { s: 'KPK dari 6 dan 8.', l: ['Kelipatan 6: 6, 12, 18, <b>24</b>, ...', 'Kelipatan 8: 8, 16, <b>24</b>, ...', 'Kelipatan sama yang terkecil: 24.'], j: '24' }
    ],
    awas: 'KPK 6 dan 8 bukan 6 × 8 = 48. Mengali langsung hanya benar jika kedua bilangan tidak punya faktor sama.',
    tip: 'Cek: KPK × FPB = hasil kali kedua bilangan. 36 × 6 = 216 = 12 × 18. Cocok!' });

  P({ id: 'kpk-cerita', m: 'kpk', judul: 'Soal cerita: KPK atau FPB?', gen: ['kpkCerita', 'fpbCerita', 'kpkTiga', 'fpbTiga', 'kpkTanggal'], x: ['kpk-fpb-tertukar'],
    inti: '<p>Kenali kata kuncinya:</p><ul><li><b>KPK</b>: "bersamaan lagi", "bertemu lagi", "berbunyi bersama", "jadwal sama lagi". Jawabannya biasanya <b>lebih besar</b> dari bilangan di soal.</li><li><b>FPB</b>: "dibagi sama banyak", "sebanyak-banyaknya", "kantong terbanyak", "potongan terpanjang". Jawabannya <b>lebih kecil</b> dari bilangan di soal.</li></ul>',
    contoh: [
      { s: 'Lampu merah berkedip setiap 6 detik, lampu hijau setiap 9 detik. Keduanya berkedip bersama pada detik ke-0. Kapan bersama lagi?', l: ['Kata kunci "bersama lagi" → KPK.', 'KPK 6 dan 9 = 18.'], j: 'Detik ke-18' },
      { s: 'Ada 24 apel dan 36 jeruk dibagi ke kantong sama banyak. Berapa kantong terbanyak?', l: ['Kata kunci "sama banyak, terbanyak" → FPB.', 'FPB 24 dan 36 = 12.', 'Setiap kantong: 24 : 12 = 2 apel dan 36 : 12 = 3 jeruk.'], j: '12 kantong' }
    ],
    awas: 'Jika jawaban "bertemu lagi" lebih kecil dari angka di soal, kamu mungkin memakai FPB. Cek ulang.',
    tip: 'Untuk soal tanggal: jika bertemu tanggal 3 dan KPK-nya 12 hari, bertemu lagi tanggal 3 + 12 = 15.' });

  // ================= GEOMETRI =================
  P({ id: 'geo-luas', m: 'geometri', judul: 'Keliling dan luas bangun datar', gen: ['geoPersegiPanjang', 'geoGabungan'], x: ['keliling-luas', 'bangun-gabungan'],
    inti: '<ul><li><b>Keliling</b> = panjang garis tepi (seperti pagar). Satuannya cm, m.</li><li><b>Luas</b> = besar daerah di dalamnya (seperti karpet). Satuannya cm², m².</li></ul>' +
      '<table class="tb"><tr><th>Bangun</th><th>Keliling</th><th>Luas</th></tr><tr><td>Persegi (sisi s)</td><td>4 × s</td><td>s × s</td></tr><tr><td>Persegi panjang</td><td>2 × (p + l)</td><td>p × l</td></tr><tr><td>Jajargenjang</td><td>jumlah sisi</td><td>alas × tinggi</td></tr><tr><td>Trapesium</td><td>jumlah sisi</td><td>(a + b) × t : 2</td></tr></table>' +
      '<p><b>Bangun gabungan</b>: pecah menjadi beberapa bangun sederhana, hitung luas masing-masing, lalu jumlahkan.</p>',
    contoh: [
      { s: 'Kebun berbentuk persegi panjang 12 m × 8 m akan dipagari. Berapa panjang pagar?', l: ['Pagar → keliling.', '2 × (12 + 8) = 2 × 20 = 40.'], j: '40 m' },
      { s: 'Lantai 5 m × 4 m dipasang ubin. Berapa luasnya?', l: ['Ubin menutup daerah → luas.', '5 × 4 = 20.'], j: '20 m²' }
    ],
    awas: 'Baca konteksnya: pagar, bingkai, lari mengelilingi → keliling. Cat, ubin, karpet, rumput → luas.',
    tip: 'Satuan membantu: jika jawabannya m², itu luas.' });

  P({ id: 'geo-segitiga', m: 'geometri', judul: 'Luas segitiga', gen: ['geoSegitiga'], x: ['lupa-setengah'],
    inti: '<p>Segitiga adalah <b>setengah</b> dari persegi panjang atau jajargenjang. Jadi:</p><p class="rumus">Luas segitiga = alas × tinggi : 2</p>' +
      '<p><b>Tinggi</b> harus <b>tegak lurus</b> (membentuk sudut siku-siku) dengan alas. Sisi miring bukan tinggi.</p>',
    contoh: [
      { s: 'Segitiga dengan alas 14 cm dan tinggi 9 cm. Luasnya?', l: ['14 × 9 = 126.', '126 : 2 = 63.'], j: '63 cm²' },
      { s: 'Luas segitiga 48 cm², alasnya 12 cm. Berapa tingginya?', l: ['Luas × 2 = alas × tinggi → 96 = 12 × tinggi.', 'Tinggi = 96 : 12 = 8.'], j: '8 cm' }
    ],
    awas: 'Lupa membagi 2 adalah kesalahan paling sering. Ingat gambar: segitiga itu setengah persegi panjang.',
    tip: 'Bagi dulu bilangan yang genap supaya hitungan lebih mudah: 14 : 2 = 7, lalu 7 × 9 = 63.' });

  P({ id: 'geo-lingkaran', m: 'geometri', judul: 'Lingkaran', gen: ['geoLingkaran', 'geoRoda'], x: ['lingkaran-rumus'],
    inti: '<ul><li><b>Jari-jari (r)</b>: dari titik pusat ke tepi. <b>Diameter (d)</b> = 2 × r.</li><li>π (pi) ≈ ' + f(22, 7) + ' (pakai jika angkanya kelipatan 7) atau 3,14.</li><li><b>Keliling</b> = π × d = 2 × π × r</li><li><b>Luas</b> = π × r × r</li></ul>',
    contoh: [
      { s: 'Lingkaran berjari-jari 14 cm. Hitung luasnya.', l: ['Jari-jari 14, kelipatan 7 → pakai ' + f(22, 7) + '.', f(22, 7) + ' × 14 × 14 = 22 × 2 × 14 = 616.'], j: '616 cm²' },
      { s: 'Roda berdiameter 70 cm. Berapa kelilingnya?', l: ['Keliling = π × d.', f(22, 7) + ' × 70 = 22 × 10 = 220.'], j: '220 cm' }
    ],
    awas: 'Luas memakai r × r (dua kali jari-jari). Keliling hanya satu kali (dengan d). Jika soal memberi diameter, bagi 2 dulu untuk menghitung luas.',
    tip: 'Ingat: Luas → "pi r r" (ada kuadrat, satuan cm²). Keliling → "pi d" (satuan cm).' });

  P({ id: 'geo-ruang', m: 'geometri', judul: 'Bangun ruang: volume dan kerangka', gen: ['geoVolume', 'geoKawat', 'geoKubusSatuan'], x: ['volume-salah'],
    inti: '<ul><li><b>Volume kubus</b> = s × s × s</li><li><b>Volume balok</b> = p × l × t</li><li>Satuan volume: cm³, m³. Ingat 1 liter = 1 dm³ = 1.000 cm³.</li></ul>' +
      '<p><b>Kerangka</b> kubus dan balok punya <b>12 rusuk</b>. Panjang kerangka kubus = 12 × s. Balok = 4 × (p + l + t).</p>',
    contoh: [
      { s: 'Akuarium balok 50 cm × 30 cm × 40 cm. Berapa liter airnya jika penuh?', l: ['Volume = 50 × 30 × 40 = 60.000 cm³.', '60.000 cm³ : 1.000 = 60 liter.'], j: '60 liter' },
      { s: 'Kerangka kubus dengan rusuk 21 cm dibuat dari kawat. Panjang kawat?', l: ['Kubus punya 12 rusuk.', '12 × 21 = 252.'], j: '252 cm' }
    ],
    awas: 'Volume adalah tiga ukuran dikali, bukan dijumlahkan. Dan kerangka (panjang kawat) bukan volume.',
    tip: 'Volume kubus 64 cm³? Cari bilangan yang dikali tiga kali hasilnya 64 → 4. Jadi rusuknya 4 cm.' });

  P({ id: 'geo-sifat', m: 'geometri', judul: 'Sifat-sifat bangun', gen: ['geoSifat'], x: ['sifat-bangun'],
    inti: '<table class="tb"><tr><th>Bangun</th><th>Sifat penting</th></tr><tr><td>Persegi</td><td>4 sisi sama, 4 sudut siku-siku</td></tr><tr><td>Persegi panjang</td><td>sisi berhadapan sama, 4 sudut siku-siku</td></tr><tr><td>Belah ketupat</td><td>4 sisi sama, diagonal tegak lurus</td></tr><tr><td>Layang-layang</td><td>2 pasang sisi berdekatan sama</td></tr><tr><td>Jajargenjang</td><td>sisi berhadapan sejajar dan sama</td></tr><tr><td>Trapesium</td><td>tepat sepasang sisi sejajar</td></tr></table>' +
      '<table class="tb"><tr><th>Bangun ruang</th><th>Sisi</th><th>Rusuk</th><th>Titik sudut</th></tr><tr><td>Kubus / balok</td><td>6</td><td>12</td><td>8</td></tr><tr><td>Prisma segitiga</td><td>5</td><td>9</td><td>6</td></tr><tr><td>Limas segiempat</td><td>5</td><td>8</td><td>5</td></tr><tr><td>Tabung</td><td>3</td><td>2</td><td>0</td></tr><tr><td>Kerucut</td><td>2</td><td>1</td><td>1 (puncak)</td></tr></table>',
    contoh: [
      { s: 'Bangun datar memiliki 4 sisi sama panjang, tetapi sudutnya tidak siku-siku. Bangun apakah itu?', l: ['4 sisi sama → persegi atau belah ketupat.', 'Sudut tidak siku-siku → bukan persegi.'], j: 'Belah ketupat' },
      { s: 'Berapa banyak rusuk prisma segitiga?', l: ['Alas segitiga: 3 rusuk. Tutup: 3 rusuk.', 'Rusuk tegak: 3.', '3 + 3 + 3 = 9.'], j: '9 rusuk' }
    ],
    awas: 'Persegi juga termasuk persegi panjang dan belah ketupat, karena memenuhi sifat keduanya.',
    tip: 'Bayangkan benda nyata: kotak kardus (balok), kaleng (tabung), topi ulang tahun (kerucut).' });

  // ================= PENGUKURAN =================
  P({ id: 'uk-satuan', m: 'ukur', judul: 'Tangga satuan', gen: ['ukSatuan', 'ukVolume', 'ukTaksir', 'ukBerat'], x: ['konversi-satuan', 'taksir-ukuran'],
    inti: '<p>Tangga satuan panjang: <b>km – hm – dam – m – dm – cm – mm</b>.</p><ul><li>Turun 1 tangga → <b>kali 10</b>. (1 m = 10 dm = 100 cm)</li><li>Naik 1 tangga → <b>bagi 10</b>.</li></ul>' +
      '<p>Berat juga sama: kg – hg – dag – g. Untuk luas, setiap tangga kali/bagi <b>100</b>. Untuk volume, kali/bagi <b>1.000</b>.</p>' +
      '<p>Penting: 1 liter = 1 dm³ = 1.000 ml = 1.000 cm³. 1 ton = 1.000 kg. 1 kuintal = 100 kg.</p>' +
      '<p><b>Patokan ukuran</b>: pintu ±2 m, galon ±19 liter, buku tulis ±20 cm, gelas ±250 ml.</p>',
    contoh: [
      { s: '2,5 km = ... m', l: ['km ke m turun 3 tangga.', '2,5 × 1.000 = 2.500.'], j: '2.500 m' },
      { s: '1,5 liter sirup dituang ke gelas 250 ml. Berapa gelas?', l: ['Samakan satuan: 1,5 liter = 1.500 ml.', '1.500 : 250 = 6.'], j: '6 gelas' }
    ],
    awas: 'Sebelum menjumlah atau membagi, satuannya harus sama dulu.',
    tip: 'Hitung berapa tangga yang dilewati, lalu tambahkan nol sebanyak itu (atau geser koma).' });

  P({ id: 'uk-waktu', m: 'ukur', judul: 'Menghitung waktu', gen: ['ukWaktu'], x: ['waktu-desimal'],
    inti: '<p>1 jam = <b>60 menit</b>, 1 menit = 60 detik. Jadi waktu <b>tidak</b> dihitung seperti bilangan biasa (per 100).</p>' +
      '<p>Cara aman menghitung lama waktu: hitung loncat. Dari jam mulai, lompat ke jam bulat berikutnya, lalu lanjutkan.</p>',
    contoh: [
      { s: 'Rina berangkat 07.45 dan sampai 09.20. Berapa lama perjalanannya?', l: ['07.45 → 08.00 = 15 menit.', '08.00 → 09.00 = 1 jam.', '09.00 → 09.20 = 20 menit.', 'Total 1 jam 35 menit.'], j: '1 jam 35 menit' },
      { s: 'Film mulai 13.50 dan berlangsung 1 jam 25 menit. Kapan selesai?', l: ['13.50 + 1 jam = 14.50.', '14.50 + 10 menit = 15.00, sisa 15 menit.', '15.00 + 15 menit = 15.15.'], j: '15.15' }
    ],
    awas: '09.20 − 07.45 bukan 1,75 atau 1 jam 75 menit. Menit tidak boleh lebih dari 59.',
    tip: '1,5 jam = 1 jam 30 menit, bukan 1 jam 50 menit.' });

  P({ id: 'uk-kecepatan', m: 'ukur', judul: 'Kecepatan, jarak, dan waktu', gen: ['ukKecepatan', 'ukTiba'], x: ['kecepatan-rumus'],
    inti: '<p>Ingat segitiga <b>J – K × W</b>:</p><ul><li>Jarak = Kecepatan × Waktu</li><li>Kecepatan = Jarak : Waktu</li><li>Waktu = Jarak : Kecepatan</li></ul><p>Satuan harus cocok: km/jam dengan jam, m/menit dengan menit.</p>',
    contoh: [
      { s: 'Mobil melaju 60 km/jam selama 2,5 jam. Berapa jarak tempuhnya?', l: ['Jarak = K × W.', '60 × 2,5 = 150.'], j: '150 km' },
      { s: 'Jarak 180 km ditempuh dalam 3 jam. Kecepatannya?', l: ['K = J : W.', '180 : 3 = 60.'], j: '60 km/jam' }
    ],
    awas: 'Jika waktu dalam menit tetapi kecepatan per jam, ubah menit ke jam dulu (30 menit = 0,5 jam).',
    tip: 'Tutup yang dicari di segitiga J di atas, K dan W di bawah. Yang tersisa menunjukkan rumusnya.' });

  P({ id: 'uk-sudut', m: 'ukur', judul: 'Sudut', gen: ['ukSudut'], x: ['sudut'],
    inti: '<ul><li>Sudut <b>lancip</b>: kurang dari 90°. <b>Siku-siku</b>: tepat 90°. <b>Tumpul</b>: antara 90° dan 180°. <b>Lurus</b>: 180°.</li><li>Jumlah sudut dalam <b>segitiga = 180°</b>.</li><li>Jumlah sudut dalam <b>segiempat = 360°</b>.</li><li>Satu putaran penuh = 360°.</li></ul>' +
      '<p>Pada jam: setiap angka berjarak 30° (360° : 12).</p>',
    contoh: [
      { s: 'Dua sudut segitiga 65° dan 45°. Berapa sudut ketiga?', l: ['65 + 45 = 110.', '180 − 110 = 70.'], j: '70°' },
      { s: 'Sudut terkecil jarum jam pukul 04.00?', l: ['Jarum pendek di 4, jarum panjang di 12.', 'Jaraknya 4 angka × 30° = 120°.'], j: '120°' }
    ],
    awas: 'Jangan mengukur sudut dari panjang garisnya. Besar sudut ditentukan oleh bukaannya.',
    tip: 'Sudut 90° mirip pojok buku. Bandingkan sudut lain dengan pojok buku untuk menebak jenisnya.' });

  // ================= DATA =================
  P({ id: 'dat-baca', m: 'data', judul: 'Membaca diagram, tabel, dan piktogram', gen: ['datBatang', 'datTabel', 'datPikto', 'datGaris', 'datTabelDua'], x: ['skala-data', 'baca-data'],
    inti: '<ol><li>Baca <b>judul</b> dan <b>keterangan</b> dulu: data tentang apa?</li><li>Perhatikan <b>skala</b> sumbu diagram batang (naik 2, 5, atau 10?).</li><li>Pada piktogram, cek nilai <b>satu gambar</b>. Setengah gambar = setengah nilainya.</li><li>Cari baris atau batang yang ditanya dengan teliti.</li></ol>',
    contoh: [
      { s: 'Pada piktogram, 1 gambar buku = 10 buku. Kelas 6A punya 3½ gambar. Berapa buku?', l: ['3 gambar = 3 × 10 = 30.', '½ gambar = 5.', '30 + 5 = 35.'], j: '35 buku' },
      { s: 'Diagram batang: Senin 40, Selasa 25, Rabu 35. Selisih tertinggi dan terendah?', l: ['Tertinggi: Senin 40.', 'Terendah: Selasa 25.', '40 − 25 = 15.'], j: '15' }
    ],
    awas: 'Jangan menghitung jumlah gambar saja tanpa mengalikan dengan nilai satu gambar.',
    tip: 'Tandai dengan jari atau pensil batang yang sedang kamu baca supaya tidak tertukar.' });

  P({ id: 'dat-rata', m: 'data', judul: 'Rata-rata, modus, dan median', gen: ['datRata', 'datMedian'], x: ['rata-rata'],
    inti: '<ul><li><b>Rata-rata</b> = jumlah semua data : banyak data.</li><li><b>Modus</b> = data yang paling sering muncul.</li><li><b>Median</b> = nilai tengah setelah data <b>diurutkan</b>.</li></ul>',
    contoh: [
      { s: 'Nilai 5 siswa: 70, 80, 75, 90, 85. Rata-ratanya?', l: ['Jumlah: 70 + 80 + 75 + 90 + 85 = 400.', 'Banyak data: 5.', '400 : 5 = 80.'], j: '80' },
      { s: 'Rata-rata 4 ulangan Dimas 75. Berapa nilai ulangan ke-5 agar rata-ratanya 78?', l: ['Jumlah 4 nilai: 4 × 75 = 300.', 'Jumlah 5 nilai yang dibutuhkan: 5 × 78 = 390.', '390 − 300 = 90.'], j: '90' }
    ],
    awas: 'Hitung banyak data dengan teliti, termasuk data yang nilainya sama.',
    tip: 'Rata-rata pasti berada di antara data terkecil dan terbesar. Jika tidak, hitunganmu salah.' });

  // ================= BAHASA INDONESIA =================
  P({ id: 'bi-info', m: 'tekstual', judul: 'Menemukan informasi di teks', gen: null, x: ['luar-teks', 'detail-tertukar'],
    inti: '<p>Soal "menurut teks" jawabannya <b>pasti tertulis</b> di teks. Strateginya:</p><ol><li>Baca pertanyaan dulu, cari <b>kata kunci</b>nya (siapa, kapan, di mana, berapa).</li><li>Cari kata kunci itu di teks.</li><li>Baca kalimat itu dan kalimat di sekitarnya dengan teliti.</li><li>Pilih jawaban yang <b>sesuai teks</b>, bukan yang menurutmu benar.</li></ol>',
    contoh: [
      { s: '<i>"Mangrove tumbuh di pantai berlumpur. Akarnya menahan ombak sehingga pantai tidak mudah terkikis."</i><br>Menurut teks, apa manfaat akar mangrove?', l: ['Kata kunci: "akar".', 'Kalimat kedua: "Akarnya menahan ombak sehingga pantai tidak mudah terkikis."'], j: 'Menahan ombak agar pantai tidak terkikis.' },
      { s: 'Pilihan "Mangrove menghasilkan oksigen" benar secara ilmu, apakah bisa jadi jawaban?', l: ['Cek teks: tidak ada kalimat tentang oksigen.', 'Soal bertanya "menurut teks".'], j: 'Tidak, karena tidak tertulis di teks.' }
    ],
    awas: 'Pilihan yang "benar di dunia nyata" tetapi tidak ada di teks adalah jebakan.',
    tip: 'Untuk soal benar-salah, cocokkan setiap pernyataan satu per satu dengan kalimat di teks.' });

  P({ id: 'bi-pokok', m: 'inferensial', judul: 'Ide pokok paragraf', gen: null, x: ['bukan-pokok'],
    inti: '<p>Ide pokok adalah <b>hal yang dibahas seluruh paragraf</b>. Biasanya ada di kalimat <b>pertama</b> atau <b>terakhir</b>.</p><p>Uji pilihanmu: apakah semua kalimat lain menjelaskan ide itu? Jika ya, itu ide pokok. Jika hanya satu kalimat yang membahasnya, itu hanya <b>detail</b>.</p>',
    contoh: [
      { s: '<i>"Sarapan penting bagi anak sekolah. Sarapan memberi tenaga untuk belajar. Anak yang sarapan lebih mudah berkonsentrasi. Mereka juga tidak mudah mengantuk di kelas."</i><br>Ide pokoknya?', l: ['Kalimat 1: sarapan penting.', 'Kalimat 2–4 menjelaskan alasannya.'], j: 'Pentingnya sarapan bagi anak sekolah.' },
      { s: 'Mengapa "Sarapan membuat tidak mengantuk" bukan ide pokok?', l: ['Hanya dibahas di satu kalimat.', 'Itu salah satu alasan, bukan pokok bahasan.'], j: 'Karena itu detail pendukung.' }
    ],
    awas: 'Pilihan yang terlalu sempit (satu detail) atau terlalu luas (di luar paragraf) bukan ide pokok.',
    tip: 'Coba beri judul paragraf itu dengan 3–5 kata. Judul itulah ide pokoknya.' });

  P({ id: 'bi-simpulan', m: 'inferensial', judul: 'Menarik simpulan', gen: null, x: ['simpulan-lompat'],
    inti: '<p>Simpulan adalah hal yang <b>pasti benar</b> berdasarkan teks, walau tidak ditulis langsung.</p><p>Simpulan yang baik: didukung beberapa informasi di teks, tidak berlebihan, dan tidak menambah hal baru.</p>',
    contoh: [
      { s: '<i>"Raka menabung setiap hari. Ia tidak jajan agar bisa membeli layang-layang sendiri. Setelah tiga minggu, uangnya cukup."</i><br>Simpulan yang tepat?', l: ['Info: menabung setiap hari, menahan jajan, berhasil.', 'Simpulan: Raka tekun dan sabar menabung sampai berhasil.'], j: 'Raka berhasil membeli layang-layang karena tekun menabung.' },
      { s: 'Apakah "Raka anak orang miskin" simpulan yang tepat?', l: ['Teks tidak menyebut keadaan keluarga Raka.', 'Ini menambah hal baru.'], j: 'Tidak tepat, karena tidak didukung teks.' }
    ],
    awas: 'Simpulan yang memakai kata "selalu", "semua", "pasti" sering berlebihan. Cek apakah teks benar-benar mendukungnya.',
    tip: 'Tanyakan: "Kalimat mana di teks yang membuktikan simpulan ini?" Jika tidak ada, coret pilihan itu.' });

  P({ id: 'bi-makna', m: 'inferensial', judul: 'Makna kata dari kalimatnya', gen: null, x: ['makna-harfiah'],
    inti: '<p>Satu kata bisa punya beberapa arti. Arti yang benar ditentukan oleh <b>kalimatnya</b> (konteks).</p><ol><li>Baca kalimat yang memuat kata itu.</li><li>Ganti kata itu dengan setiap pilihan jawaban.</li><li>Pilih yang membuat kalimat tetap masuk akal dan artinya sama.</li></ol>',
    contoh: [
      { s: '<i>"Hatinya <b>panas</b> mendengar ejekan temannya."</i> Kata "panas" berarti ...', l: ['Coba ganti: "Hatinya bersuhu tinggi" → tidak masuk akal.', '"Hatinya marah" → masuk akal.'], j: 'marah' },
      { s: '<i>"Ayah <b>membanting tulang</b> untuk keluarga."</i> Artinya ...', l: ['Ayah tidak benar-benar membanting tulang.', 'Ini ungkapan: bekerja sangat keras.'], j: 'bekerja keras' }
    ],
    awas: 'Jangan langsung memilih arti yang paling umum. Selalu cek dengan kalimatnya.',
    tip: 'Ungkapan seperti "buah tangan" (oleh-oleh) dan "ringan tangan" (suka menolong) sering muncul. Kenali maknanya.' });

  P({ id: 'bi-fakta', m: 'evaluasi', judul: 'Fakta dan opini', gen: null, x: ['fakta-opini'],
    inti: '<ul><li><b>Fakta</b>: bisa dibuktikan kebenarannya. Sering memuat angka, tanggal, tempat, atau kejadian.</li><li><b>Opini</b>: pendapat atau perasaan seseorang. Bisa berbeda antar orang.</li></ul>' +
      '<p>Kata-kata penanda opini: <b>sebaiknya, menurut saya, indah, menarik, paling, sangat, pasti</b>, seharusnya.</p>',
    contoh: [
      { s: '"Candi Borobudur terletak di Magelang, Jawa Tengah." Fakta atau opini?', l: ['Bisa dicek di peta atau buku.', 'Tidak ada kata perasaan.'], j: 'Fakta' },
      { s: '"Borobudur adalah candi paling indah di dunia." Fakta atau opini?', l: ['Ada kata "paling indah".', 'Orang lain bisa berpendapat berbeda.'], j: 'Opini' }
    ],
    awas: 'Kalimat dengan angka bisa saja opini, misalnya "Harga Rp5.000 itu terlalu mahal". Ada kata "terlalu mahal" (pendapat).',
    tip: 'Tanyakan: "Apakah semua orang pasti setuju?" Jika tidak, itu opini.' });

  P({ id: 'bi-cerita', m: 'evaluasi', judul: 'Watak, amanat, dan tujuan penulis', gen: null, x: ['pesan-dangkal', 'watak-salah', 'tujuan-teks'],
    inti: '<ul><li><b>Watak tokoh</b> dilihat dari <b>perbuatan, ucapan, dan pikirannya</b>, bukan dari penampilan.</li><li><b>Amanat</b> adalah pesan yang bisa kita tiru dalam kehidupan. Biasanya berbentuk "Kita harus..." atau "Jangan...". Lihat bagaimana akhir cerita.</li><li><b>Tujuan penulis</b>: menginformasikan (teks informasi), menghibur (cerita), mengajak (iklan, ajakan), atau menjelaskan cara (petunjuk).</li></ul>',
    contoh: [
      { s: '<i>"Dimas menemukan dompet di jalan. Ia segera membawanya ke pos satpam walau tidak ada yang melihat."</i> Watak Dimas?', l: ['Perbuatan: mengembalikan dompet.', '"Walau tidak ada yang melihat" → ia melakukannya karena hatinya.'], j: 'Jujur' },
      { s: '<i>Pipit terburu-buru membuat sarang sehingga sarangnya roboh diterpa angin. Burung lain yang sabar sarangnya kuat.</i> Amanatnya?', l: ['Akibat tergesa-gesa: gagal.', 'Yang sabar: berhasil.'], j: 'Kerjakan sesuatu dengan sabar dan teliti, jangan tergesa-gesa.' }
    ],
    awas: 'Amanat bukan ringkasan cerita. "Pipit membuat sarang" adalah isi cerita, bukan amanat.',
    tip: 'Untuk watak, cari bukti di teks: "Saya memilih jujur karena kalimat ... ".' });

  // ================= UMUM =================
  P({ id: 'umum-kompleks', m: null, judul: 'Mengerjakan pilihan ganda kompleks dan benar-salah', gen: ['faktorPgk', 'opBs', 'geoSifat'], x: ['kompleks-sebagian'],
    inti: '<p>TKA punya bentuk soal dengan <b>lebih dari satu jawaban benar</b>. Nilainya hanya didapat jika <b>semua</b> pilihan tepat.</p><ol><li>Periksa <b>setiap</b> pilihan satu per satu. Jangan berhenti setelah menemukan satu yang benar.</li><li>Beri tanda ✓ atau ✗ di setiap pilihan.</li><li>Pada soal benar-salah, tentukan setiap pernyataan, lalu cek ulang dengan teks atau hitunganmu.</li></ol>',
    contoh: [
      { s: 'Pilih semua bilangan prima: 9, 11, 15, 17.', l: ['9 = 3 × 3 → ✗', '11 → ✓', '15 = 3 × 5 → ✗', '17 → ✓'], j: '11 dan 17' },
      { s: 'Pernyataan: "Semua persegi adalah persegi panjang." Benar atau salah?', l: ['Persegi panjang: sisi berhadapan sama, sudut siku-siku.', 'Persegi memenuhi keduanya.'], j: 'Benar' }
    ],
    awas: 'Kesalahan paling sering: hanya memilih satu jawaban padahal ada dua atau tiga yang benar.',
    tip: 'Hitung tanda ✓ di akhir. Jika hanya satu, cek lagi apakah ada yang terlewat.' });

  TKA.PELAJARAN = L;
  TKA.pelajaran = function (id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; };
  TKA.pelajaranMateri = function (m) { return L.filter(function (p) { return p.m === m; }); };
  TKA.pelajaranUntukPola = function (x) { for (var i = 0; i < L.length; i++) if (L[i].x.indexOf(x) >= 0) return L[i]; return null; };
})(typeof window !== 'undefined' ? window : globalThis);
