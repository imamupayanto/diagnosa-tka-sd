/* Dokter TKA SMP - Ruang Belajar: pelajaran singkat dengan contoh langkah demi langkah.
   Setiap pelajaran: inti (konsep), contoh terbimbing, kebiasaan salah (awas), tips, lalu latihan. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  function f(a, b) { return '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>'; }
  var L = [];
  function P(o) { L.push(o); }

  // ================= BILANGAN =================
  P({ id: 'bil-bulat', m: 'bilangan', judul: 'Bilangan bulat, pecahan, dan urutan operasi', gen: ['bilNegatif', 'bilBanding'], x: ['bulat-negatif', 'urutan-operasi', 'salah-hitung', 'banding-rasional'],
    inti: '<p>Aturan tanda pada perkalian dan pembagian: <b>sama tanda hasilnya positif</b>, <b>beda tanda hasilnya negatif</b>.</p>' +
      '<p>Pada penjumlahan, bayangkan garis bilangan: menambah bilangan negatif sama dengan mundur. −5 + 3 = −2, sedangkan −5 − 3 = −8.</p>' +
      '<p>Urutan operasi: <b>kurung</b>, lalu <b>pangkat dan akar</b>, lalu <b>kali dan bagi</b> dari kiri, terakhir <b>tambah dan kurang</b> dari kiri.</p>' +
      '<p>Untuk membandingkan pecahan, desimal, dan persen, ubah semuanya ke bentuk yang sama, misalnya desimal.</p>',
    contoh: [
      { s: '−12 + 8 × (−3) : 6 = ...', l: ['Kali dan bagi dulu dari kiri: 8 × (−3) = −24.', '−24 : 6 = −4.', 'Lalu −12 + (−4) = −16.'], j: '−16' },
      { s: 'Urutkan dari terkecil: 0,7; ' + f(2, 3) + '; 72%', l: [f(2, 3) + ' = 0,666...', '72% = 0,72.', 'Bandingkan: 0,666 < 0,7 < 0,72.'], j: f(2, 3) + '; 0,7; 72%' }
    ],
    awas: '−3² = −9, sedangkan (−3)² = 9. Tanpa kurung, yang dipangkatkan hanya angka 3.',
    tip: 'Suhu adalah contoh bilangan bulat yang paling mudah dibayangkan: dari −4 °C naik 7 derajat menjadi 3 °C.' });

  P({ id: 'bil-pangkat', m: 'bilangan', judul: 'Pangkat dan akar', gen: ['bilPangkat', 'bilAkar'], x: ['pangkat-kali', 'sifat-pangkat', 'akar-salah'],
    inti: '<p>a<sup>n</sup> artinya a dikalikan dengan dirinya sendiri sebanyak n kali. 2<sup>4</sup> = 2 × 2 × 2 × 2 = 16, <b>bukan</b> 2 × 4.</p>' +
      '<ul><li>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></li><li>a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup></li><li>(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup></li><li>a<sup>0</sup> = 1 dan a<sup>−n</sup> = ' + f(1, 'a<sup>n</sup>') + '</li></ul>' +
      '<p>Menyederhanakan akar: cari faktor yang merupakan bilangan kuadrat. √50 = √(25 × 2) = 5√2.</p>',
    contoh: [
      { s: '3<sup>5</sup> × 3<sup>2</sup> : 3<sup>4</sup> = ...', l: ['Basis sama, jadi pangkat dijumlah dan dikurang.', '5 + 2 − 4 = 3.', '3<sup>3</sup> = 27.'], j: '27' },
      { s: '√72 + √8 = ...', l: ['√72 = √(36 × 2) = 6√2.', '√8 = √(4 × 2) = 2√2.', '6√2 + 2√2 = 8√2.'], j: '8√2' }
    ],
    awas: '√9 + √16 = 3 + 4 = 7, sedangkan √(9 + 16) = √25 = 5. Akar tidak boleh dipisah pada penjumlahan.',
    tip: 'Hafalkan kuadrat 1 sampai 15 dan pangkat 2 sampai 2<sup>10</sup>. Banyak soal jadi jauh lebih cepat.' });

  P({ id: 'bil-ilmiah', m: 'bilangan', judul: 'Notasi ilmiah, FPB, dan KPK', gen: ['bilIlmiah', 'bilFaktor'], x: ['notasi-ilmiah', 'faktor-prima'],
    inti: '<p>Notasi ilmiah ditulis a × 10<sup>n</sup> dengan <b>1 ≤ a &lt; 10</b>. Bilangan besar punya n positif, bilangan sangat kecil punya n negatif.</p>' +
      '<p>FPB dan KPK paling aman dicari dengan <b>faktorisasi prima</b>:</p><ul><li>FPB: ambil faktor yang <b>sama</b>, pangkat <b>terkecil</b>.</li><li>KPK: ambil <b>semua</b> faktor, pangkat <b>terbesar</b>.</li></ul>',
    contoh: [
      { s: 'Tulis 0,00042 dalam notasi ilmiah.', l: ['Geser koma ke kanan sampai di belakang angka 4: 4,2.', 'Koma bergeser 4 tempat ke kanan, jadi pangkatnya −4.'], j: '4,2 × 10<sup>−4</sup>' },
      { s: 'FPB dan KPK dari 36 dan 60.', l: ['36 = 2² × 3².', '60 = 2² × 3 × 5.', 'FPB = 2² × 3 = 12.', 'KPK = 2² × 3² × 5 = 180.'], j: 'FPB 12, KPK 180' }
    ],
    awas: '42 × 10<sup>3</sup> bukan notasi ilmiah karena 42 lebih dari 10. Bentuk yang benar: 4,2 × 10<sup>4</sup>.',
    tip: 'Soal cerita "dibagi rata sebanyak-banyaknya" biasanya FPB. Soal "bersamaan lagi" biasanya KPK.' });

  // ================= RASIO =================
  P({ id: 'bil-estimasi', m: 'bilangan', judul: 'Estimasi hasil perhitungan', gen: ['bilEstimasi'], x: ['salah-hitung'],
    inti: '<p>Estimasi artinya memperkirakan hasil hitungan dengan cepat. Caranya: <b>bulatkan</b> setiap bilangan ke puluhan, ratusan, atau ribuan terdekat, lalu hitung bilangan bulatnya.</p><p>Estimasi dipakai untuk memeriksa apakah jawaban masuk akal dan untuk menyiapkan uang belanja.</p>',
    contoh: [
      { s: 'Perkirakan 49 × 21.', l: ['49 ≈ 50 dan 21 ≈ 20.', '50 × 20 = 1.000.', 'Hasil tepatnya 1.029, dekat dengan 1.000.'], j: '± 1.000' },
      { s: 'Tanpa menghitung, apakah 398 × 52 lebih atau kurang dari 400 × 50?', l: ['398 hanya kurang 2 dari 400, jadi berkurang 2 × 50 = 100.', '52 lebih 2 dari 50, jadi bertambah 2 × 400 = 800.', 'Tambahan lebih besar daripada kekurangan.'], j: 'Lebih dari 20.000' }
    ],
    awas: 'Hati-hati dengan banyaknya nol. 30 × 40 = 1.200, bukan 120 atau 12.000. Hitung angka depannya dulu (3 × 4 = 12), lalu tambahkan semua nolnya.',
    tip: 'Sebelum memilih jawaban soal hitungan apa pun, buat estimasi kasar dulu. Pilihan yang jauh dari estimasi bisa langsung dicoret.' });

  P({ id: 'ras-banding', m: 'rasio', judul: 'Perbandingan senilai, berbalik nilai, dan skala', gen: ['rasSenilai', 'rasSkala'], x: ['senilai-berbalik', 'skala-salah'],
    inti: '<ul><li><b>Senilai</b>: satu naik, yang lain ikut naik. Contoh: banyak buku dan harga.</li><li><b>Berbalik nilai</b>: satu naik, yang lain turun. Contoh: banyak pekerja dan lama pekerjaan.</li></ul>' +
      '<p>Skala 1 : 200.000 artinya 1 cm di peta mewakili 200.000 cm atau 2 km sebenarnya.</p>',
    contoh: [
      { s: 'Sebuah rumah dibangun 12 pekerja dalam 30 hari. Jika dikerjakan 18 pekerja, berapa hari?', l: ['Pekerja bertambah, waktu berkurang: berbalik nilai.', 'Hasil kali tetap: 12 × 30 = 360.', '360 : 18 = 20.'], j: '20 hari' },
      { s: 'Jarak dua kota pada peta 6 cm dengan skala 1 : 1.500.000. Jarak sebenarnya?', l: ['6 × 1.500.000 = 9.000.000 cm.', '9.000.000 cm = 90 km.'], j: '90 km' }
    ],
    awas: 'Sebelum menghitung, tanyakan dulu: kalau yang satu bertambah, yang lain bertambah atau berkurang? Salah memilih jenis perbandingan membuat seluruh hitungan salah.',
    tip: 'Ingat urutan satuan panjang: km, hm, dam, m, dm, cm, mm. Dari cm ke km dibagi 100.000.' });

  P({ id: 'ras-persen', m: 'rasio', judul: 'Persen: diskon, untung-rugi, dan bunga', gen: ['rasDiskon', 'rasUntung', 'rasBunga'], x: ['persen-dasar', 'bunga-salah'],
    inti: '<p>Selalu tanyakan: <b>persen dari apa?</b></p><ul><li>Diskon dihitung dari harga awal.</li><li>Persen untung atau rugi dihitung dari <b>harga beli</b>.</li><li>Bunga tunggal per tahun: bunga = modal × persen × lama (tahun). Untuk bulan, kalikan ' + f('bulan', 12) + '.</li></ul>',
    contoh: [
      { s: 'Baju Rp240.000 didiskon 25%, lalu didiskon lagi 10%. Harga akhir?', l: ['Diskon pertama: 25% × 240.000 = 60.000, harga 180.000.', 'Diskon kedua dari harga baru: 10% × 180.000 = 18.000.', '180.000 − 18.000 = 162.000.'], j: 'Rp162.000' },
      { s: 'Tabungan Rp2.000.000 dengan bunga 6% per tahun. Bunga selama 8 bulan?', l: ['Bunga setahun: 6% × 2.000.000 = 120.000.', 'Delapan bulan: ' + f(8, 12) + ' × 120.000 = 80.000.'], j: 'Rp80.000' }
    ],
    awas: 'Diskon 25% lalu 10% tidak sama dengan diskon 35%. Diskon kedua dihitung dari harga setelah diskon pertama.',
    tip: 'Hitung 10% dulu (geser koma satu tempat), lalu gunakan untuk 5%, 20%, atau 15%.' });

  P({ id: 'ras-laju', m: 'rasio', judul: 'Kecepatan, jarak, dan waktu', gen: ['rasLaju'], x: ['laju-salah'],
    inti: '<p>Jarak = kecepatan × waktu. Dari rumus itu: kecepatan = jarak : waktu, dan waktu = jarak : kecepatan.</p><p>Pastikan satuan cocok. Jika kecepatan dalam km/jam, waktu harus dalam jam. 30 menit = 0,5 jam, 45 menit = 0,75 jam.</p>',
    contoh: [
      { s: 'Bus menempuh 150 km dengan kecepatan 60 km/jam. Berapa lama perjalanannya?', l: ['Waktu = 150 : 60 = 2,5 jam.', '0,5 jam = 30 menit.'], j: '2 jam 30 menit' },
      { s: 'Rafi bersepeda 18 km dalam 1 jam 30 menit. Kecepatannya?', l: ['1 jam 30 menit = 1,5 jam.', '18 : 1,5 = 12.'], j: '12 km/jam' }
    ],
    awas: '2,5 jam bukan 2 jam 50 menit. Bagian 0,5 jam sama dengan 30 menit.',
    tip: 'Gambar segitiga J di atas, K dan W di bawah. Tutup yang dicari untuk melihat rumusnya.' });

  // ================= ALJABAR =================
  P({ id: 'alj-bentuk', m: 'aljabar', judul: 'Bentuk aljabar', gen: ['aljSederhana'], x: ['suku-tak-sejenis', 'distributif'],
    inti: '<p>Hanya <b>suku sejenis</b> yang bisa dijumlah atau dikurang. 3x + 5x = 8x, tetapi 3x + 5y tetap 3x + 5y, dan 3x + 2x² juga tidak bisa digabung.</p>' +
      '<p>Sifat distributif: a(b + c) = ab + ac. Angka di luar kurung dikalikan ke <b>setiap</b> suku di dalam kurung, termasuk tandanya.</p>',
    contoh: [
      { s: 'Sederhanakan 4(2x − 3) − 3(x − 5).', l: ['4(2x − 3) = 8x − 12.', '−3(x − 5) = −3x + 15. Perhatikan: −3 × −5 = +15.', '8x − 3x = 5x dan −12 + 15 = 3.'], j: '5x + 3' },
      { s: '(x + 4)(x − 2) = ...', l: ['x × x = x².', 'x × (−2) + 4 × x = 2x.', '4 × (−2) = −8.'], j: 'x² + 2x − 8' }
    ],
    awas: '−2(x − 3) = −2x + 6, bukan −2x − 6. Tanda negatif ikut dikalikan.',
    tip: 'Uji hasilmu dengan mengganti x = 1 pada soal dan jawaban. Nilainya harus sama.' });

  P({ id: 'alj-persamaan', m: 'aljabar', judul: 'Persamaan dan pertidaksamaan linear', gen: ['aljPersamaan', 'aljPertidaksamaan'], x: ['pindah-ruas', 'tanda-pertidaksamaan'],
    inti: '<p>Prinsipnya: lakukan operasi yang <b>sama</b> di kedua ruas. Sesuatu yang "pindah ruas" berganti operasi: tambah menjadi kurang, kali menjadi bagi.</p>' +
      '<p>Pada pertidaksamaan, aturannya sama, kecuali: jika kedua ruas <b>dikali atau dibagi bilangan negatif</b>, tanda ketidaksamaan <b>dibalik</b>.</p>',
    contoh: [
      { s: '5x − 7 = 2x + 11', l: ['Kurangi kedua ruas dengan 2x: 3x − 7 = 11.', 'Tambah 7: 3x = 18.', 'Bagi 3: x = 6.'], j: 'x = 6' },
      { s: '4 − 3x > 19', l: ['Kurangi 4: −3x > 15.', 'Bagi −3 dan balik tanda: x < −5.'], j: 'x < −5' }
    ],
    awas: 'Lupa membalik tanda saat membagi dengan bilangan negatif adalah kesalahan pertidaksamaan yang paling sering.',
    tip: 'Selalu cek jawaban dengan memasukkannya kembali ke soal. Untuk pertidaksamaan, coba satu angka dari himpunan jawaban.' });

  P({ id: 'alj-cerita', m: 'aljabar', judul: 'Soal cerita dan sistem persamaan dua variabel', gen: ['aljCerita', 'aljSpldv'], x: ['model-cerita', 'spldv-salah'],
    inti: '<ol><li>Tentukan apa yang dimisalkan, misalnya x = harga buku, y = harga pensil.</li><li>Terjemahkan setiap kalimat menjadi persamaan.</li><li>Selesaikan dengan <b>eliminasi</b> (hilangkan satu variabel) atau <b>substitusi</b> (masukkan satu persamaan ke yang lain).</li><li>Jawab yang <b>ditanyakan</b>, bukan sekadar nilai x.</li></ol>',
    contoh: [
      { s: '2 buku dan 3 pensil Rp21.000. 1 buku dan 2 pensil Rp12.000. Harga 1 buku?', l: ['2x + 3y = 21.000 dan x + 2y = 12.000.', 'Kalikan persamaan kedua dengan 2: 2x + 4y = 24.000.', 'Kurangkan: y = 3.000.', 'x = 12.000 − 6.000 = 6.000.'], j: 'Rp6.000' },
      { s: 'Keliling persegi panjang 56 cm. Panjangnya 4 cm lebih dari lebarnya. Lebarnya?', l: ['Misal lebar = l, panjang = l + 4.', '2(l + 4 + l) = 56, jadi 2l + 4 = 28.', 'l = 12.'], j: '12 cm' }
    ],
    awas: 'Setelah menemukan x dan y, baca lagi pertanyaannya. Soal sering meminta gabungan, misalnya harga 3 buku dan 1 pensil.',
    tip: 'Kata "lebih dari" berarti ditambah, "kurang dari" berarti dikurang, "dua kali" berarti dikali 2.' });

  // ================= FUNGSI =================
  P({ id: 'fun-fungsi', m: 'fungsi', judul: 'Relasi dan fungsi', gen: ['funNilai', 'funDomain', 'funRelasi'], x: ['fungsi-substitusi', 'domain-range', 'bukan-fungsi'],
    inti: '<p>Fungsi adalah relasi yang memasangkan <b>setiap</b> anggota daerah asal dengan <b>tepat satu</b> anggota daerah kawan.</p>' +
      '<ul><li>Daerah asal (domain): semua nilai x.</li><li>Daerah hasil (range): nilai f(x) yang benar-benar muncul.</li></ul>' +
      '<p>Mencari f(a): ganti setiap x dengan a, lalu hitung dengan urutan operasi.</p>',
    contoh: [
      { s: 'f(x) = 3x − 5. Nilai f(−2)?', l: ['3 × (−2) = −6.', '−6 − 5 = −11.'], j: '−11' },
      { s: 'Apakah {(1, a), (2, b), (1, c)} sebuah fungsi?', l: ['Angka 1 dipasangkan dengan a dan c.', 'Satu anggota domain punya dua pasangan.'], j: 'Bukan fungsi' }
    ],
    awas: 'Dua x berbeda boleh punya f(x) yang sama, misalnya (1, 5) dan (2, 5). Itu tetap fungsi. Yang tidak boleh adalah satu x punya dua pasangan.',
    tip: 'Jika f(a) = b diketahui dan a dicari, buat persamaan: ganti f(x) dengan b, lalu selesaikan x.' });

  P({ id: 'fun-gradien', m: 'fungsi', judul: 'Gradien dan persamaan garis lurus', gen: ['funGradien'], x: ['gradien-salah'],
    inti: '<p>Gradien m menunjukkan kemiringan garis: m = ' + f('y₂ − y₁', 'x₂ − x₁') + '.</p><ul><li>Pada y = mx + c, gradiennya m.</li><li>Pada ax + by + c = 0, gradiennya m = ' + f('−a', 'b') + '.</li><li>Garis sejajar: gradien sama. Garis tegak lurus: hasil kali gradien = −1.</li></ul>',
    contoh: [
      { s: 'Gradien garis melalui (2, 3) dan (6, 11)?', l: ['Selisih y: 11 − 3 = 8.', 'Selisih x: 6 − 2 = 4.', '8 : 4 = 2.'], j: '2' },
      { s: 'Gradien garis yang tegak lurus 2x + 3y = 6?', l: ['Ubah: 3y = −2x + 6, jadi m = ' + f('−2', 3) + '.', 'Tegak lurus: m × m₂ = −1, jadi m₂ = ' + f(3, 2) + '.'], j: f(3, 2) }
    ],
    awas: 'Urutan pengurangan harus sama di atas dan di bawah. Jika atas y₂ − y₁, bawah juga x₂ − x₁.',
    tip: 'Garis naik dari kiri ke kanan bergradien positif, garis turun bergradien negatif. Cek tanda jawabanmu dengan gambar.' });

  P({ id: 'fun-barisan', m: 'fungsi', judul: 'Pola, barisan, dan deret', gen: ['funBarisan', 'funDeret'], x: ['pola-barisan', 'deret-salah'],
    inti: '<ul><li>Barisan aritmetika: beda tetap. U<sub>n</sub> = a + (n − 1)b.</li><li>Barisan geometri: rasio tetap. U<sub>n</sub> = a × r<sup>n−1</sup>.</li><li>Deret aritmetika: S<sub>n</sub> = ' + f('n', 2) + '(a + U<sub>n</sub>).</li></ul>',
    contoh: [
      { s: 'Suku ke-20 dari 5, 8, 11, 14, ...?', l: ['a = 5, b = 3.', 'U₂₀ = 5 + 19 × 3 = 62.'], j: '62' },
      { s: 'Jumlah 20 suku pertama barisan itu?', l: ['S₂₀ = ' + f(20, 2) + '(5 + 62).', '= 10 × 67 = 670.'], j: '670' }
    ],
    awas: 'Pada suku ke-n, beda dikali (n − 1), bukan n. Suku pertama belum ditambah beda sama sekali.',
    tip: 'Cek dulu selisih antarsuku. Jika selisihnya sama, aritmetika. Jika hasil baginya sama, geometri.' });

  // ================= GEOMETRI =================
  P({ id: 'geo-sudut', m: 'geometri', judul: 'Sudut dan garis sejajar', gen: ['geoSudut'], x: ['sudut-garis'],
    inti: '<ul><li>Sudut berpelurus jumlahnya 180°, sudut berpenyiku 90°.</li><li>Sudut bertolak belakang besarnya sama.</li><li>Dua garis sejajar dipotong garis lain: sudut <b>sehadap</b> dan <b>dalam berseberangan</b> sama besar, sudut <b>dalam sepihak</b> jumlahnya 180°.</li><li>Jumlah sudut segitiga 180°.</li></ul>',
    contoh: [
      { s: 'Dua sudut berpelurus besarnya (3x + 20)° dan (2x + 10)°. Nilai x?', l: ['3x + 20 + 2x + 10 = 180.', '5x + 30 = 180, jadi x = 30.'], j: 'x = 30' },
      { s: 'Sudut dalam sepihak 115°. Pasangannya?', l: ['Dalam sepihak berjumlah 180°.', '180 − 115 = 65.'], j: '65°' }
    ],
    awas: 'Dalam berseberangan sama besar, dalam sepihak berjumlah 180°. Kedua istilah ini sering tertukar.',
    tip: 'Tandai sudut lancip dan tumpul pada gambar. Di garis sejajar, semua sudut lancip sama besar dan semua sudut tumpul sama besar.' });

  P({ id: 'geo-pythagoras', m: 'geometri', judul: 'Teorema Pythagoras', gen: ['geoPythagoras'], x: ['pythagoras'],
    inti: '<p>Pada segitiga siku-siku, <b>sisi miring</b> (di depan sudut siku-siku) adalah sisi terpanjang: c² = a² + b².</p><ul><li>Mencari sisi miring: jumlahkan kuadrat.</li><li>Mencari sisi siku-siku: <b>kurangkan</b> kuadrat.</li></ul><p>Tripel yang sering muncul: 3-4-5, 5-12-13, 8-15-17, 7-24-25, dan kelipatannya.</p>',
    contoh: [
      { s: 'Tangga 13 m bersandar di dinding. Kakinya 5 m dari dinding. Tinggi ujung tangga?', l: ['Tangga adalah sisi miring.', 't² = 13² − 5² = 169 − 25 = 144.', 't = 12.'], j: '12 m' },
      { s: 'Apakah segitiga 6, 8, 11 siku-siku?', l: ['6² + 8² = 36 + 64 = 100.', '11² = 121. Tidak sama.'], j: 'Bukan (tumpul, karena 121 > 100)' }
    ],
    awas: 'Jika yang dicari sisi siku-siku, jangan menjumlahkan kuadrat. Hasilnya pasti lebih besar dari sisi miring, dan itu mustahil.',
    tip: 'Cek tripel dulu: 10 dan 24 adalah 2 × (5, 12), jadi sisi miringnya 2 × 13 = 26 tanpa menghitung kuadrat.' });

  P({ id: 'geo-sebangun', m: 'geometri', judul: 'Kekongruenan dan kesebangunan', gen: ['geoSebangun'], x: ['sebangun'],
    inti: '<p>Dua bangun <b>kongruen</b> jika bentuk dan ukurannya sama persis: sudut yang bersesuaian sama besar dan sisi yang bersesuaian sama panjang.</p><p>Dua bangun sebangun jika sudut-sudut yang bersesuaian sama besar dan sisi-sisi yang bersesuaian <b>sebanding</b>.</p><p>Kunci soal: pasangkan sisi yang bersesuaian dengan benar, yaitu sisi yang berada di depan sudut yang sama.</p>',
    contoh: [
      { s: 'Tiang setinggi 2 m punya bayangan 1,5 m. Pada saat sama, bayangan gedung 12 m. Tinggi gedung?', l: ['Tinggi : bayangan sama untuk keduanya.', '2 : 1,5 = t : 12.', 't = 2 × 12 : 1,5 = 16.'], j: '16 m' }
    ],
    awas: 'Pada segitiga dalam segitiga, sisi kecil dibandingkan dengan sisi besar yang <b>utuh</b>, bukan dengan potongan sisanya.',
    tip: 'Gambar ulang kedua bangun terpisah dengan arah yang sama. Sisi yang bersesuaian jadi lebih mudah terlihat.' });

  P({ id: 'geo-transformasi', m: 'geometri', judul: 'Transformasi geometri', gen: ['geoTransformasi'], x: ['transformasi'],
    inti: '<ul><li>Translasi (a, b): (x, y) → (x + a, y + b).</li><li>Refleksi sumbu x: (x, y) → (x, −y). Sumbu y: (x, y) → (−x, y).</li><li>Refleksi y = x: (x, y) → (y, x).</li><li>Rotasi 90° berlawanan jarum jam terhadap O: (x, y) → (−y, x). Rotasi 180°: (x, y) → (−x, −y).</li><li>Dilatasi faktor k terhadap O: (x, y) → (kx, ky).</li></ul>',
    contoh: [
      { s: 'Titik A(3, −2) dicerminkan terhadap sumbu y, lalu ditranslasi (−1, 4). Bayangannya?', l: ['Cermin sumbu y: (−3, −2).', 'Translasi: (−3 − 1, −2 + 4) = (−4, 2).'], j: '(−4, 2)' }
    ],
    awas: 'Cermin terhadap sumbu x mengubah tanda <b>y</b>, bukan x. Bayangkan titik melompat ke atas atau ke bawah garis sumbu x.',
    tip: 'Kalau ragu, gambar titik pada kertas berpetak kecil dan lakukan transformasinya.' });

  P({ id: 'geo-jaring', m: 'geometri', judul: 'Bangun ruang dan jaring-jaring', gen: ['geoJaring'], x: ['jaring-jaring'],
    inti: '<ul><li>Kubus dan balok: 6 sisi, 12 rusuk, 8 titik sudut.</li><li>Prisma segi-n: n + 2 sisi, 3n rusuk, 2n titik sudut.</li><li>Limas segi-n: n + 1 sisi, 2n rusuk, n + 1 titik sudut.</li></ul><p>Jaring-jaring kubus terdiri atas 6 persegi. Jika dilipat, tidak boleh ada dua persegi yang menumpuk.</p>',
    contoh: [
      { s: 'Berapa banyak rusuk prisma segi enam?', l: ['Rumus prisma segi-n: 3n.', '3 × 6 = 18.'], j: '18 rusuk' }
    ],
    awas: 'Empat persegi berderet dengan dua persegi menempel di sisi yang sama bukan jaring-jaring kubus, karena dua persegi itu akan menumpuk.',
    tip: 'Pada jaring-jaring kubus, sisi yang berhadapan tidak pernah bersentuhan. Ini cara cepat menentukan sisi atas-bawah.' });

  // ================= PENGUKURAN =================
  P({ id: 'uk-lingkaran', m: 'ukur', judul: 'Lingkaran dan bangun gabungan', gen: ['ukLingkaran', 'ukGabungan'], x: ['lingkaran-rumus', 'jari-diameter', 'keliling-luas', 'bangun-gabungan'],
    inti: '<ul><li>Keliling lingkaran = 2πr = πd.</li><li>Luas lingkaran = πr².</li><li>Diameter = 2 × jari-jari.</li></ul><p>Pakai π = ' + f(22, 7) + ' jika r kelipatan 7, selain itu π = 3,14.</p><p>Bangun gabungan: pecah menjadi bangun sederhana, hitung masing-masing, lalu jumlahkan atau kurangkan.</p>',
    contoh: [
      { s: 'Luas lingkaran berdiameter 28 cm?', l: ['Jari-jari = 28 : 2 = 14 cm.', 'L = ' + f(22, 7) + ' × 14 × 14 = 616.'], j: '616 cm²' },
      { s: 'Persegi bersisi 14 cm, di atasnya setengah lingkaran berdiameter 14 cm. Luas seluruhnya?', l: ['Persegi: 14 × 14 = 196.', 'Setengah lingkaran: ½ × ' + f(22, 7) + ' × 7 × 7 = 77.', '196 + 77 = 273.'], j: '273 cm²' }
    ],
    awas: 'Jika yang diketahui diameter, bagi 2 dulu sebelum memakai rumus luas. Memakai diameter langsung membuat luas empat kali lebih besar.',
    tip: 'Keliling satuannya cm, luas satuannya cm². Cek satuan pilihan jawaban untuk menghindari tertukar rumus.' });

  P({ id: 'uk-volume', m: 'ukur', judul: 'Volume dan luas permukaan bangun ruang', gen: ['ukVolume', 'ukPermukaan', 'ukTuang'], x: ['lupa-sepertiga', 'volume-salah', 'luas-permukaan'],
    inti: '<ul><li>Prisma dan tabung: V = luas alas × tinggi.</li><li>Limas dan kerucut: V = <b>⅓</b> × luas alas × tinggi.</li><li>Bola: V = ' + f(4, 3) + 'πr³, luas permukaan 4πr².</li><li>Luas permukaan tabung = 2πr² + 2πrt. Kerucut = πr² + πrs (s = garis pelukis).</li></ul><p>1 liter = 1 dm³ = 1.000 cm³.</p>',
    contoh: [
      { s: 'Kerucut dengan jari-jari 7 cm dan tinggi 12 cm. Volumenya?', l: ['Luas alas = ' + f(22, 7) + ' × 7 × 7 = 154.', 'V = ⅓ × 154 × 12 = 616.'], j: '616 cm³' },
      { s: 'Air dari balok 30 × 20 × 15 cm dituang ke tabung berjari-jari 10 cm. Tinggi air di tabung? (π = 3,14)', l: ['Volume air = 9.000 cm³.', 'Luas alas tabung = 3,14 × 100 = 314.', 't = 9.000 : 314 ≈ 28,7.'], j: 'sekitar 28,7 cm' }
    ],
    awas: 'Limas dan kerucut selalu dikali ⅓. Tanpa ⅓ hasilnya menjadi volume prisma atau tabung.',
    tip: 'Pada soal menuang air, volumenya tetap. Tulis "volume wadah 1 = volume wadah 2" lalu cari yang ditanya.' });

  // ================= DATA DAN PELUANG =================
  P({ id: 'dat-pemusatan', m: 'data', judul: 'Rata-rata, median, modus, dan jangkauan', gen: ['datPemusatan', 'datTambah'], x: ['rata-rata', 'median-urut', 'pemusatan-tertukar'],
    inti: '<ul><li><b>Rata-rata</b> = jumlah data : banyak data.</li><li><b>Median</b> = nilai tengah setelah data <b>diurutkan</b>. Jika banyak data genap, rata-rata dua nilai tengah.</li><li><b>Modus</b> = nilai yang paling sering muncul.</li><li><b>Jangkauan</b> = data terbesar − data terkecil. Jangkauan adalah ukuran <b>penyebaran</b>: makin besar jangkauan, makin tersebar datanya.</li></ul><p>Membandingkan dua kelompok: rata-rata bisa sama, tetapi jangkauannya berbeda. Kelompok dengan jangkauan kecil nilainya lebih merata.</p><p>Jika satu data ditambahkan: jumlah baru = rata-rata baru × banyak data baru.</p>',
    contoh: [
      { s: 'Median dari 7, 3, 9, 5, 8, 4?', l: ['Urutkan: 3, 4, 5, 7, 8, 9.', 'Dua nilai tengah: 5 dan 7.', '(5 + 7) : 2 = 6.'], j: '6' },
      { s: 'Rata-rata nilai 24 siswa 70. Setelah nilai Andi masuk, rata-ratanya 71. Nilai Andi?', l: ['Jumlah awal: 24 × 70 = 1.680.', 'Jumlah baru: 25 × 71 = 1.775.', 'Nilai Andi = 1.775 − 1.680 = 95.'], j: '95' }
    ],
    awas: 'Median harus dicari dari data yang sudah diurutkan. Mengambil nilai tengah dari data acak adalah kesalahan paling sering.',
    tip: 'Pada tabel frekuensi, median ada di data ke-' + f('n + 1', 2) + '. Jumlahkan frekuensi dari atas sampai mencapai urutan itu.' });

  P({ id: 'dat-diagram', m: 'data', judul: 'Membaca tabel dan diagram', gen: ['datDiagram', 'datBatang', 'datGaris'], x: ['skala-data', 'baca-data'],
    inti: '<ul><li>Diagram batang: perhatikan <b>skala sumbu tegak</b>. Satu garis bantu belum tentu bernilai 1.</li><li>Diagram garis: dipakai untuk melihat <b>perubahan dari waktu ke waktu</b>. Garis yang paling curam naik berarti kenaikan terbesar.</li><li>Diagram lingkaran: bagian = ' + f('sudut', '360°') + ' × total, atau persen × total.</li><li>Baca judul dan keterangan sebelum menghitung.</li></ul>',
    contoh: [
      { s: 'Dari 720 siswa, sudut sektor "futsal" 80°. Banyak siswa futsal?', l: [f(80, 360) + ' × 720.', '= 160.'], j: '160 siswa' }
    ],
    awas: 'Soal sering bertanya "selisih" atau "jumlah dua kategori". Baca kalimat terakhir soal dua kali sebelum memilih.',
    tip: 'Pada diagram lingkaran, cari satu sektor yang nilai dan sudutnya diketahui. Dari situ, hitung nilai per 1°.' });

  P({ id: 'dat-peluang', m: 'data', judul: 'Peluang dan frekuensi relatif', gen: ['datPeluang', 'datFrekRel'], x: ['peluang-salah', 'frek-relatif'],
    inti: '<p>Peluang teoretis = ' + f('banyak hasil yang diharapkan', 'banyak semua hasil yang mungkin') + '. Nilainya antara 0 dan 1.</p><p>Frekuensi relatif (peluang empirik) = ' + f('banyak kejadian', 'banyak percobaan') + ', diambil dari hasil percobaan nyata.</p><p>Frekuensi harapan = peluang × banyak percobaan.</p>',
    contoh: [
      { s: 'Dua dadu dilempar. Peluang jumlah mata dadu 8?', l: ['Semua kemungkinan: 6 × 6 = 36.', 'Pasangan berjumlah 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5.'], j: f(5, 36) },
      { s: 'Koin dilempar 80 kali, muncul angka 36 kali. Frekuensi relatif muncul gambar?', l: ['Gambar muncul 80 − 36 = 44 kali.', f(44, 80) + ' = ' + f(11, 20) + '.'], j: f(11, 20) }
    ],
    awas: 'Frekuensi relatif dihitung dari hasil percobaan, bukan dari teori. Pada soal percobaan, jangan langsung menjawab ½ untuk koin.',
    tip: 'Untuk dua dadu, buat tabel 6 × 6 di pojok kertas. Menghitung pasangan jadi tidak terlewat.' });

  // ================= BAHASA INDONESIA =================
  P({ id: 'bi-tersurat', m: 'tekstual', judul: 'Informasi tersurat, ide pokok, dan ikhtisar', gen: null, x: ['luar-teks', 'detail-tertukar', 'ikhtisar-salah', 'bukan-pokok'],
    inti: '<ul><li><b>Informasi tersurat</b>: jawabannya tertulis jelas di teks. Cari kata kunci dari pertanyaan, lalu baca kalimat di sekitarnya.</li><li><b>Ide pokok</b>: gagasan utama satu paragraf. Biasanya ada di kalimat pertama atau terakhir. Kalimat lain berupa contoh atau rincian.</li><li><b>Ikhtisar</b>: ringkasan seluruh teks. Harus mencakup gagasan utama semua bagian, bukan satu detail saja.</li></ul>',
    contoh: [
      { s: '<i>"Gempa belum dapat diramalkan. Karena itu, kita perlu bersiap. Berlindunglah di bawah meja. Jauhi kaca."</i> Ide pokoknya?', l: ['Kalimat 3 dan 4 adalah contoh cara bersiap.', 'Kalimat yang merangkum semuanya: kita perlu bersiap karena gempa tak dapat diramalkan.'], j: 'Perlunya bersiap menghadapi gempa' }
    ],
    awas: 'Pilihan yang terdengar benar tetapi tidak ada di teks tetap salah. Jawab berdasarkan teks, bukan pengetahuan umum.',
    tip: 'Pada teks bertabel, baca judul kolom dan baris dulu. Banyak kesalahan terjadi karena mengambil angka dari kolom sebelahnya.' });

  P({ id: 'bi-tersirat', m: 'inferensial', judul: 'Menyimpulkan, sebab-akibat, dan memprediksi', gen: null, x: ['simpulan-lompat', 'sebab-akibat', 'prediksi-lompat'],
    inti: '<ul><li><b>Simpulan</b> harus didukung oleh teks. Hindari pilihan yang memakai kata mutlak seperti "semua", "pasti", "satu-satunya", jika teks tidak mengatakannya.</li><li><b>Sebab-akibat</b>: cari kata penghubung seperti karena, sehingga, akibatnya, oleh karena itu.</li><li><b>Prediksi</b>: kelanjutan yang paling wajar dari petunjuk terakhir dalam teks, bukan kejutan yang tidak ada dasarnya.</li></ul>',
    contoh: [
      { s: '<i>"Dampak mikroplastik bagi kesehatan manusia masih terus diteliti."</i> Simpulan yang tepat?', l: ['"Masih diteliti" berarti belum ada kepastian.', 'Pilihan "mikroplastik terbukti menyebabkan penyakit" melompat terlalu jauh.'], j: 'Dampaknya bagi manusia belum dapat dipastikan' }
    ],
    awas: 'Simpulan yang terlalu jauh terdengar meyakinkan, tetapi tidak didukung teks. Tanyakan: kalimat mana di teks yang membuktikannya?',
    tip: 'Untuk soal sebab-akibat bertingkat, tulis rantainya dengan panah: A → B → C. Pilihan dengan urutan terbalik pasti salah.' });

  P({ id: 'bi-makna', m: 'inferensial', judul: 'Makna kata, ungkapan, majas, dan citraan', gen: null, x: ['makna-harfiah', 'kias-harfiah'],
    inti: '<ul><li>Makna kata ditentukan oleh <b>konteks kalimat</b>. Ganti kata itu dengan pilihan jawaban, lalu cek apakah kalimatnya masuk akal.</li><li><b>Majas</b>: personifikasi (benda bersifat manusia), simile (memakai "seperti, bagai"), metafora (perbandingan langsung tanpa kata pembanding), hiperbola (melebih-lebihkan).</li><li><b>Citraan</b>: penglihatan, pendengaran, penciuman, perabaan, pengecapan, gerak.</li></ul>',
    contoh: [
      { s: '<i>"Tangannya adalah peta panjang yang menyimpan garis-garis waktu."</i> Maknanya?', l: ['Tangan tidak benar-benar berupa peta.', 'Garis-garis waktu = kerut karena usia dan kerja keras.'], j: 'Tangannya berkerut karena bekerja bertahun-tahun' }
    ],
    awas: 'Dalam puisi dan cerita, ungkapan hampir selalu bermakna kias. Pilihan yang mengartikan kata demi kata biasanya jebakan.',
    tip: 'Hafalkan ungkapan yang sering muncul: banting tulang, besar kepala, ringan tangan, buah bibir, buah tangan, naik daun.' });

  P({ id: 'bi-fakta', m: 'evaluasi', judul: 'Fakta dan opini', gen: null, x: ['fakta-opini'],
    inti: '<ul><li><b>Fakta</b>: dapat dibuktikan, misalnya dengan data, tanggal, tempat, jumlah, atau kejadian.</li><li><b>Opini</b>: pendapat, penilaian, atau saran. Bisa berbeda antara satu orang dan lainnya.</li></ul><p>Penanda opini: menurut saya, sebaiknya, seharusnya, sangat, terlalu, paling, pasti, tampaknya, menilai, mengkhawatirkan.</p>',
    contoh: [
      { s: '"Ketua OSIS menilai hasil survei ini mengkhawatirkan." Fakta atau opini?', l: ['Kata "menilai" dan "mengkhawatirkan" berisi penilaian.', 'Orang lain mungkin menilai berbeda.'], j: 'Opini' }
    ],
    awas: 'Kalimat berangka bisa saja opini: "Harga Rp10.000 terlalu mahal untuk pelajar." Kata "terlalu mahal" adalah penilaian.',
    tip: 'Tanyakan: "Apakah semua orang pasti setuju dan bisa memeriksanya?" Jika tidak, itu opini.' });

  P({ id: 'bi-cerita', m: 'evaluasi', judul: 'Unsur cerita: watak, alur, sudut pandang, dan amanat', gen: null, x: ['watak-salah', 'pesan-dangkal', 'tujuan-teks'],
    inti: '<ul><li><b>Watak</b> dilihat dari perbuatan, ucapan, dan pikiran tokoh. <b>Tokoh bulat</b> wataknya berubah atau punya sisi baik dan buruk.</li><li><b>Alur campuran</b>: cerita bergerak maju, tetapi ada <b>kilas balik</b> ke masa lalu. Penandanya: "teringat", "enam bulan lalu", "waktu itu".</li><li><b>Sudut pandang orang ketiga</b>: tokoh disebut nama atau "ia/dia". Orang pertama memakai "aku/saya".</li><li><b>Amanat</b>: pelajaran hidup dari keseluruhan cerita, terutama dari konflik dan penyelesaiannya.</li><li><b>Tujuan teks</b>: menginformasikan, menjelaskan proses, meyakinkan, atau menghibur.</li></ul>',
    contoh: [
      { s: 'Bu Darmi awalnya menolak memakai ponsel, lalu di akhir cerita minta diajari. Termasuk tokoh apa?', l: ['Wataknya berubah dari awal ke akhir cerita.'], j: 'Tokoh bulat' }
    ],
    awas: 'Amanat bukan ringkasan dan bukan detail cerita. "Jangan bersepeda menjelang lomba" hanya menyentuh detail, bukan pesan utama.',
    tip: 'Untuk amanat, lihat masalah utama tokoh dan cara masalah itu selesai. Pesannya biasanya ada di sana.' });

  P({ id: 'bi-relevansi', m: 'evaluasi', judul: 'Relevansi dan menanggapi isi teks', gen: null, x: ['relevansi'],
    inti: '<p>Soal relevansi meminta kita menghubungkan isi teks dengan situasi lain, data tambahan, atau tindakan nyata.</p><ul><li>Tentukan dulu <b>gagasan utama</b> teks.</li><li>Pilih situasi atau data yang <b>langsung</b> berkaitan dengan gagasan itu.</li><li>Untuk "memperkuat" atau "melemahkan" pendapat, cari bukti yang menyentuh <b>alasan utama</b> penulis.</li></ul>',
    contoh: [
      { s: 'Penulis berpendapat PR membantu siswa belajar. Data apa yang paling melemahkan pendapat itu?', l: ['Alasan utama penulis: PR meningkatkan pemahaman.', 'Data yang menunjukkan nilai tidak berbeda dengan atau tanpa PR langsung membantahnya.'], j: 'Penelitian bahwa nilai siswa sama saja dengan atau tanpa PR' }
    ],
    awas: 'Pilihan yang benar secara umum tetapi tidak berhubungan dengan gagasan teks tetap salah.',
    tip: 'Rumuskan gagasan utama teks dalam satu kalimat pendek, lalu uji setiap pilihan: apakah berhubungan langsung dengan kalimat itu?' });

  // ================= UMUM =================
  P({ id: 'umum-kompleks', m: null, judul: 'Mengerjakan pilihan ganda kompleks dan benar-salah', gen: ['bilPgk', 'geoPgk', 'datBs'], x: ['kompleks-sebagian'],
    inti: '<p>TKA SMP punya soal dengan <b>lebih dari satu jawaban benar</b> dan soal <b>benar-salah</b> untuk beberapa pernyataan. Nilainya hanya didapat jika <b>semua</b> pilihan tepat.</p><ol><li>Periksa setiap pilihan satu per satu. Jangan berhenti setelah menemukan satu yang benar.</li><li>Beri tanda ✓ atau ✗ di setiap pilihan.</li><li>Pada soal benar-salah, cek setiap pernyataan dengan teks atau hitunganmu.</li></ol>',
    contoh: [
      { s: 'Pilih semua bilangan prima: 21, 23, 27, 29.', l: ['21 = 3 × 7 → ✗', '23 → ✓', '27 = 3 × 9 → ✗', '29 → ✓'], j: '23 dan 29' }
    ],
    awas: 'Kesalahan paling sering: hanya memilih satu jawaban padahal ada dua atau tiga yang benar.',
    tip: 'Hitung tanda ✓ di akhir. Jika hanya satu, cek lagi apakah ada yang terlewat.' });

  TKA.PELAJARAN = L;
  TKA.pelajaran = function (id) { for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; };
  TKA.pelajaranMateri = function (m) { return L.filter(function (p) { return p.m === m; }); };
  TKA.pelajaranUntukPola = function (x) { for (var i = 0; i < L.length; i++) if (L[i].x.indexOf(x) >= 0) return L[i]; return null; };
})(typeof window !== 'undefined' ? window : globalThis);
