/* Dokter TKA SMP - daftar materi, pola kesalahan ("penyakit"), resep, dan setelan tes.
   Materi mengikuti kisi-kisi TKA SMP (Permendikdasmen No. 9 Tahun 2025):
   Matematika: Bilangan, Aljabar, Geometri dan Pengukuran, Data dan Peluang.
   Bahasa Indonesia: memahami teks informasi dan teks fiksi. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};

  TKA.JENJANG = 'SMP';
  TKA.MAPEL = {
    mat: { nama: 'Matematika', ikon: '🔢' },
    bi: { nama: 'Bahasa Indonesia', ikon: '📖' }
  };

  TKA.MATERI = {
    bilangan: { ikon: '🔢', mapel: 'mat', nama: 'Bilangan real, pangkat & akar', resep: 'Latih operasi bilangan bulat dan pecahan, sifat pangkat, bentuk akar, dan notasi ilmiah.' },
    rasio: { ikon: '⚖️', mapel: 'mat', nama: 'Perbandingan, skala & aritmetika sosial', resep: 'Bedakan perbandingan senilai dan berbalik nilai, latih skala, laju, diskon, untung-rugi, dan bunga.' },
    aljabar: { ikon: '🧮', mapel: 'mat', nama: 'Bentuk aljabar, persamaan & SPLDV', resep: 'Latih menyederhanakan bentuk aljabar, menyelesaikan persamaan dan pertidaksamaan linear, serta SPLDV dari soal cerita.' },
    fungsi: { ikon: '📈', mapel: 'mat', nama: 'Relasi, fungsi, barisan & deret', resep: 'Latih nilai fungsi, domain-kodomain-range, laju perubahan, serta pola barisan dan jumlah deret.' },
    geometri: { ikon: '📐', mapel: 'mat', nama: 'Sudut, Pythagoras & transformasi', resep: 'Latih hubungan sudut, teorema Pythagoras, kesebangunan, transformasi, dan jaring-jaring bangun ruang.' },
    ukur: { ikon: '📏', mapel: 'mat', nama: 'Luas & volume bangun', resep: 'Latih luas bangun gabungan, lingkaran, serta volume dan luas permukaan prisma, tabung, limas, kerucut, dan bola.' },
    data: { ikon: '📊', mapel: 'mat', nama: 'Statistika & peluang', resep: 'Latih membaca diagram, rata-rata, median, modus, jangkauan, serta peluang dan frekuensi relatif.' },
    tekstual: { ikon: '🔎', mapel: 'bi', nama: 'Informasi tersurat & ikhtisar', resep: 'Biasakan mencari bukti di teks, lalu latih menyusun ulang dan meringkas informasi penting.' },
    inferensial: { ikon: '💡', mapel: 'bi', nama: 'Ide pokok, simpulan & hubungan peristiwa', resep: 'Latih menemukan ide pokok, menarik simpulan, menjelaskan sebab-akibat, dan memprediksi peristiwa.' },
    evaluasi: { ikon: '🎭', mapel: 'bi', nama: 'Menilai teks, bahasa kias & tanggapan', resep: 'Latih membedakan fakta dan opini, memaknai bahasa kias, menilai relevansi, dan menanggapi tokoh.' }
  };
  TKA.URUT_MATERI = ['bilangan', 'rasio', 'aljabar', 'fungsi', 'geometri', 'ukur', 'data', 'tekstual', 'inferensial', 'evaluasi'];

  // Pola kesalahan: nama untuk orang tua dan resep singkat untuk anak
  TKA.PENYAKIT = {
    'bulat-negatif': ['Salah tanda pada operasi bilangan negatif', 'Negatif kali negatif hasilnya positif. Mengurangi bilangan negatif sama dengan menambah.'],
    'urutan-operasi': ['Mengerjakan dari kiri tanpa mendahulukan pangkat, kali, dan bagi', 'Urutannya: kurung, pangkat dan akar, kali dan bagi, lalu tambah dan kurang.'],
    'salah-hitung': ['Kurang teliti saat menghitung', 'Taksir dulu jawabannya, lalu cek ulang hitunganmu.'],
    'pangkat-kali': ['Mengira pangkat sama dengan perkalian biasa', '2³ artinya 2 × 2 × 2 = 8, bukan 2 × 3.'],
    'sifat-pangkat': ['Salah menerapkan sifat-sifat pangkat', 'Perkalian bilangan pokok sama: pangkat dijumlah. Pembagian: pangkat dikurang. Pangkat dipangkatkan: dikali.'],
    'akar-salah': ['Salah menyederhanakan bentuk akar', 'Pecah bilangan di dalam akar menjadi kuadrat sempurna × sisanya, misalnya √50 = √25 × √2 = 5√2.'],
    'notasi-ilmiah': ['Salah menulis notasi ilmiah', 'Bentuknya a × 10ⁿ dengan 1 ≤ a < 10. Hitung berapa kali koma digeser.'],
    'banding-rasional': ['Salah membandingkan bilangan pecahan, desimal, atau negatif', 'Ubah semua ke bentuk desimal. Pada bilangan negatif, yang angkanya lebih besar justru lebih kecil.'],
    'faktor-prima': ['Salah menentukan faktorisasi prima, KPK, atau FPB', 'Buat pohon faktor. KPK: semua faktor dengan pangkat terbesar. FPB: faktor yang sama dengan pangkat terkecil.'],
    'senilai-berbalik': ['Perbandingan senilai dan berbalik nilai tertukar', 'Tanyakan: jika yang satu bertambah, yang lain ikut bertambah (senilai) atau justru berkurang (berbalik nilai)?'],
    'skala-salah': ['Salah menghitung skala atau satuan jarak', 'Jarak sebenarnya = jarak peta × penyebut skala. Ubah cm ke km dengan membagi 100.000.'],
    'persen-dasar': ['Salah menentukan dasar persen (harga beli, harga jual, diskon)', 'Persen untung dan rugi dihitung dari harga beli. Diskon dihitung dari harga awal.'],
    'bunga-salah': ['Salah menghitung bunga, pajak, atau diskon bertingkat', 'Bunga per bulan = bunga setahun : 12. Diskon kedua dihitung dari harga setelah diskon pertama.'],
    'laju-salah': ['Salah menghitung laju (kecepatan, debit, harga satuan)', 'Laju = besaran : waktu (atau : banyaknya). Samakan satuannya dulu.'],
    'suku-tak-sejenis': ['Menjumlahkan suku yang tidak sejenis', 'Hanya suku dengan variabel dan pangkat yang sama yang bisa dijumlah. 3x + 2y tidak bisa menjadi 5xy.'],
    'distributif': ['Lupa mengalikan semua suku di dalam kurung', 'a(b + c) = ab + ac. Tanda minus di depan kurung mengubah tanda semua suku di dalamnya.'],
    'pindah-ruas': ['Salah memindahkan suku ke ruas lain', 'Lakukan operasi yang sama di kedua ruas. Ditambah di kiri berarti dikurang di kanan.'],
    'tanda-pertidaksamaan': ['Lupa membalik tanda pertidaksamaan', 'Jika kedua ruas dikali atau dibagi bilangan negatif, tanda < menjadi > dan sebaliknya.'],
    'model-cerita': ['Salah membuat model matematika dari soal cerita', 'Tulis dulu "misalkan x = ...", lalu terjemahkan kalimat soal menjadi persamaan satu per satu.'],
    'spldv-salah': ['Salah menyelesaikan sistem persamaan dua variabel', 'Samakan koefisien salah satu variabel, eliminasi, lalu substitusi hasilnya ke persamaan awal untuk dicek.'],
    'fungsi-substitusi': ['Salah memasukkan nilai ke rumus fungsi', 'Ganti setiap x dengan nilainya di dalam kurung, lalu hitung dengan urutan operasi yang benar.'],
    'domain-range': ['Domain, kodomain, dan range tertukar', 'Domain = himpunan asal. Kodomain = himpunan kawan. Range = anggota kodomain yang benar-benar mendapat pasangan.'],
    'bukan-fungsi': ['Salah menentukan apakah relasi merupakan fungsi', 'Fungsi: setiap anggota domain punya tepat satu pasangan. Satu x tidak boleh punya dua pasangan.'],
    'gradien-salah': ['Salah menghitung kemiringan (gradien) atau laju perubahan', 'Gradien = perubahan y : perubahan x. Perhatikan tanda: garis turun gradiennya negatif.'],
    'pola-barisan': ['Salah menemukan pola atau suku ke-n barisan', 'Cari beda atau rasio antarsuku. Barisan aritmetika: Un = a + (n − 1)b.'],
    'deret-salah': ['Salah menghitung jumlah deret', 'Jumlah n suku aritmetika = n : 2 × (suku pertama + suku terakhir).'],
    'sudut-garis': ['Salah menentukan hubungan sudut pada garis sejajar atau berpotongan', 'Sehadap dan berseberangan sama besar. Berpelurus jumlahnya 180°. Sudut dalam segitiga jumlahnya 180°.'],
    'pythagoras': ['Salah menerapkan teorema Pythagoras', 'Sisi miring (hipotenusa) selalu sisi terpanjang: c² = a² + b². Mencari sisi tegak: kurangkan.'],
    'sebangun': ['Salah memasangkan sisi bangun yang sebangun', 'Pasangkan sisi yang bersesuaian (yang menghadap sudut sama besar), lalu buat perbandingannya.'],
    'transformasi': ['Salah menentukan hasil transformasi (refleksi, translasi, rotasi, dilatasi)', 'Refleksi sumbu x: (x, −y). Sumbu y: (−x, y). Translasi: tambahkan pergeseran. Dilatasi: kalikan faktor skala.'],
    'jaring-jaring': ['Salah membayangkan jaring-jaring bangun ruang', 'Hitung sisinya dulu: kubus 6 persegi, prisma segitiga 2 segitiga + 3 persegi panjang. Lipat dalam pikiran satu sisi demi satu sisi.'],
    'keliling-luas': ['Keliling dan luas tertukar', 'Keliling = panjang tepi (ditambah). Luas = isi permukaan (dikali).'],
    'bangun-gabungan': ['Salah menghitung luas bangun gabungan', 'Pisahkan menjadi bangun sederhana. Bagian yang berlubang dikurangkan, bukan ditambahkan.'],
    'lingkaran-rumus': ['Rumus luas dan keliling lingkaran tertukar', 'Luas = πr². Keliling = 2πr = πd.'],
    'jari-diameter': ['Jari-jari dan diameter tertukar', 'Diameter = 2 × jari-jari. Rumus luas memakai jari-jari, bukan diameter.'],
    'lupa-sepertiga': ['Lupa mengalikan ⅓ pada volume limas atau kerucut', 'Volume limas dan kerucut = ⅓ × luas alas × tinggi. Volume prisma dan tabung tanpa ⅓.'],
    'volume-salah': ['Salah rumus volume bangun ruang', 'Volume prisma dan tabung = luas alas × tinggi. Bola = ⁴⁄₃πr³.'],
    'luas-permukaan': ['Salah menghitung luas permukaan', 'Gambar jaring-jaringnya, hitung luas setiap sisi, lalu jumlahkan. Tabung: 2 lingkaran + 1 persegi panjang.'],
    'skala-data': ['Salah membaca skala diagram', 'Lihat dulu nilai setiap garis atau satuan sumbu sebelum membaca angka.'],
    'baca-data': ['Salah mengambil informasi dari data', 'Baca judul, kolom, baris, dan keterangan dengan teliti sebelum menjawab.'],
    'rata-rata': ['Salah menghitung rata-rata', 'Jumlahkan semua data, lalu bagi dengan banyaknya data. Pada tabel frekuensi, kalikan dulu nilai dengan frekuensinya.'],
    'median-urut': ['Lupa mengurutkan data sebelum mencari median', 'Urutkan data dari terkecil. Median adalah nilai tengahnya; jika datanya genap, rata-ratakan dua nilai tengah.'],
    'pemusatan-tertukar': ['Rata-rata, median, dan modus tertukar', 'Modus = paling sering muncul. Median = nilai tengah. Rata-rata = jumlah dibagi banyak data. Jangkauan = terbesar − terkecil.'],
    'peluang-salah': ['Salah menentukan peluang', 'Peluang = banyak kejadian yang diinginkan : banyak semua kemungkinan. Hitung ruang sampelnya dengan teliti.'],
    'frek-relatif': ['Frekuensi relatif dan peluang teoretis tertukar', 'Frekuensi relatif = banyak muncul : banyak percobaan (dari hasil percobaan nyata).'],
    'luar-teks': ['Menjawab dari pengetahuan sendiri, bukan dari teks', 'Cari kalimat di teks yang menjadi bukti jawabanmu.'],
    'detail-tertukar': ['Kurang teliti membaca detail teks', 'Temukan kata kunci soal di teks, lalu baca ulang kalimat itu dan kalimat sesudahnya.'],
    'ikhtisar-salah': ['Salah menyusun ulang atau meringkas informasi', 'Ringkasan memuat hal penting saja, urutannya sesuai teks, dan tidak menambah informasi baru.'],
    'bukan-pokok': ['Memilih detail, bukan ide pokok', 'Ide pokok adalah yang dibahas seluruh paragraf. Kalimat lain hanya menjelaskannya.'],
    'simpulan-lompat': ['Menarik simpulan yang tidak didukung teks', 'Simpulan harus didukung beberapa kalimat di teks, bukan tebakan.'],
    'sebab-akibat': ['Salah menjelaskan hubungan sebab-akibat antarperistiwa', 'Tanyakan: peristiwa mana yang terjadi lebih dulu dan menyebabkan yang lain? Cari kata "karena", "akibatnya", "sehingga".'],
    'prediksi-lompat': ['Memprediksi peristiwa tanpa dasar dari teks', 'Prediksi yang baik melanjutkan watak tokoh dan arah cerita yang sudah ada.'],
    'makna-harfiah': ['Mengartikan kata tanpa melihat kalimatnya', 'Ganti kata itu dengan pilihan jawaban, lalu cek apakah kalimatnya tetap masuk akal.'],
    'kias-harfiah': ['Mengartikan bahasa kias secara harfiah', '"Banting tulang" bukan berarti membanting tulang, tetapi bekerja keras. Cari makna di balik kata-katanya.'],
    'fakta-opini': ['Fakta dan opini tertukar', 'Fakta bisa dibuktikan dengan data. Opini berisi penilaian, misalnya "sebaiknya", "sangat penting", "menurut saya".'],
    'pesan-dangkal': ['Salah menangkap amanat atau pesan teks', 'Amanat adalah pelajaran dari perbuatan tokoh dan akibatnya, bukan sekadar kejadian dalam cerita.'],
    'watak-salah': ['Salah menentukan watak atau perasaan tokoh', 'Lihat perbuatan, ucapan, dan pikiran tokoh, bukan penampilannya.'],
    'relevansi': ['Salah menilai kaitan isi teks dengan kehidupan sehari-hari', 'Pilih situasi yang punya masalah dan nilai yang sama dengan isi teks, bukan yang hanya mirip kata-katanya.'],
    'tujuan-teks': ['Salah menentukan tujuan atau sikap penulis', 'Tanyakan: penulis ingin memberi tahu, mengajak, mengkritik, atau menghibur? Lihat pilihan katanya.'],
    'kompleks-sebagian': ['Hanya menemukan sebagian jawaban', 'Periksa setiap pilihan satu per satu. Jawaban benar bisa lebih dari satu.']
  };

  // Setelan tes untuk jenjang ini (dipakai engine.js, app.js, dan cetak.js)
  TKA.KONFIG = {
    tkaTgl: '2027-03-29',  // TKA utama SMP/MTs 29 Maret - 1 April 2027
    ringan: [
      { dari: '2026-12-20', sampai: '2027-01-04', nama: 'Libur semester' },
      { dari: '2027-02-08', sampai: '2027-03-09', nama: 'Ramadhan' },
      { dari: '2027-03-10', sampai: '2027-03-16', nama: 'Lebaran' }
    ],
    rata: { mat: 40.34, bi: 60.83, tahun: 2026 },  // rata-rata nasional TKA SMP/MTs 2026
    MAT: ['bilangan', 'rasio', 'aljabar', 'fungsi', 'geometri', 'ukur', 'data'],
    BI: ['tekstual', 'inferensial', 'evaluasi'],
    // tes diagnosa: [materi, level, banyak] = 15 soal Matematika
    diag: [['bilangan', 3, 1], ['bilangan', 2, 1], ['rasio', 3, 1], ['rasio', 2, 1], ['aljabar', 3, 2], ['aljabar', 2, 1],
      ['fungsi', 3, 1], ['fungsi', 2, 1], ['geometri', 3, 1], ['geometri', 2, 1], ['ukur', 3, 1], ['ukur', 2, 1], ['data', 3, 1], ['data', 2, 1]],
    kilatMat: [0, 2, 4, 7, 9, 11, 13, 14],
    diagTeks: ['t01', 't02', 't03'],
    kilatBi: ['t02-1', 't02-2', 't02-3', 't02-4'],
    sim: [['bilangan', 4], ['rasio', 4], ['aljabar', 6], ['fungsi', 4], ['geometri', 4], ['ukur', 4], ['data', 4]],
    simKompleks: { bilangan: ['bilBs', 'bilPgk'], rasio: ['rasBs'], aljabar: ['aljBs', 'aljPgk'], fungsi: ['funBs', 'funRelasi'], geometri: ['geoBs', 'geoPgk'], ukur: ['ukBs'], data: ['datBs', 'datPgk'] },
    tryout: [['bilangan', 3], ['rasio', 3], ['aljabar', 4], ['fungsi', 3], ['geometri', 3], ['ukur', 2], ['data', 2]],
    tryoutKompleks: { bilangan: 'bilBs', rasio: 'rasBs', aljabar: 'aljBs', fungsi: 'funBs', geometri: 'geoBs', ukur: 'ukBs', data: 'datBs' },
    pendek: { bilangan: 'Bilangan', rasio: 'Perbandingan', aljabar: 'Aljabar', fungsi: 'Fungsi', geometri: 'Geometri', ukur: 'Luas & volume', data: 'Statistika', tekstual: 'Info teks', inferensial: 'Simpulan', evaluasi: 'Menilai teks' },
    petunjuk: {
      bilangan: 'Perhatikan tanda negatif dan urutan operasi: kurung, pangkat, kali-bagi, lalu tambah-kurang.',
      rasio: 'Tentukan dulu: senilai (sama-sama naik) atau berbalik nilai (satu naik, satu turun)? Untuk persen, apa dasarnya?',
      aljabar: 'Misalkan yang ditanya dengan x, tulis persamaannya, lalu lakukan operasi yang sama di kedua ruas.',
      fungsi: 'Ganti x dengan angkanya. Untuk barisan, cari dulu beda atau rasio antarsuku.',
      geometri: 'Gambar ulang, tandai sudut atau sisi yang diketahui, lalu ingat aturan sudut atau Pythagoras.',
      ukur: 'Tulis rumus luas atau volumenya dulu, cek apakah memakai jari-jari atau diameter, dan apakah ada ⅓.',
      data: 'Urutkan datanya dulu. Untuk peluang, hitung semua kemungkinan sebelum membagi.',
      tekstual: 'Cari kata kunci dari soal di dalam bacaan. Jawabannya tertulis di sana.',
      inferensial: 'Jawabannya tidak tertulis langsung. Cari kalimat yang menjadi petunjuk, lalu simpulkan.',
      evaluasi: 'Fakta bisa dibuktikan, opini berisi penilaian. Bahasa kias punya makna di balik kata-katanya.'
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
