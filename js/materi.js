/* Dokter TKA SD - daftar materi, pola kesalahan ("penyakit") dan resepnya */
(function (G) {
  var TKA = G.TKA = G.TKA || {};

  TKA.MAPEL = {
    mat: { nama: 'Matematika', ikon: '🔢' },
    bi: { nama: 'Bahasa Indonesia', ikon: '📖' }
  };

  TKA.MATERI = {
    pecahan: { ikon: '🍕', mapel: 'mat', nama: 'Pecahan, desimal & persen', resep: 'Latih menyamakan penyebut, membandingkan pecahan, dan mengubah pecahan ke desimal atau persen.' },
    operasi: { ikon: '➗', mapel: 'mat', nama: 'Operasi hitung bilangan', resep: 'Latih urutan operasi (kali dan bagi dulu) dan soal cerita bilangan besar.' },
    kpk: { ikon: '🔗', mapel: 'mat', nama: 'KPK, FPB & faktor', resep: 'Bedakan soal "bertemu lagi" (KPK) dan "dibagi rata sebanyak-banyaknya" (FPB).' },
    geometri: { ikon: '📐', mapel: 'mat', nama: 'Bangun datar & bangun ruang', resep: 'Latih keliling, luas, volume, sifat-sifat bangun, dan gambar tampak depan, atas, serta samping.' },
    ukur: { ikon: '📏', mapel: 'mat', nama: 'Pengukuran (satuan, waktu, sudut)', resep: 'Latih tangga satuan, menghitung waktu (1 jam = 60 menit), kecepatan, dan sudut.' },
    data: { ikon: '📊', mapel: 'mat', nama: 'Membaca data', resep: 'Latih membaca diagram batang, tabel, dan piktogram dengan memperhatikan skala dan keterangannya.' },
    tekstual: { ikon: '🔎', mapel: 'bi', nama: 'Menemukan informasi di teks', resep: 'Biasakan mencari bukti di teks sebelum memilih jawaban.' },
    inferensial: { ikon: '💡', mapel: 'bi', nama: 'Ide pokok, simpulan & makna kata', resep: 'Latih menemukan ide pokok, menarik simpulan, dan menebak makna kata dari kalimatnya.' },
    evaluasi: { ikon: '⚖️', mapel: 'bi', nama: 'Fakta-opini, pesan & watak', resep: 'Latih membedakan fakta dan opini, menemukan amanat, dan menilai watak tokoh dari perbuatannya.' }
  };
  TKA.URUT_MATERI = ['pecahan', 'operasi', 'kpk', 'geometri', 'ukur', 'data', 'tekstual', 'inferensial', 'evaluasi'];

  // Pola kesalahan: nama untuk orang tua dan resep singkat untuk anak
  TKA.PENYAKIT = {
    'jumlah-penyebut': ['Menjumlahkan penyebut pecahan secara langsung', 'Samakan penyebut dulu, baru jumlahkan atau kurangkan pembilangnya.'],
    'penyebut-besar': ['Mengira penyebut besar berarti pecahan besar', 'Bandingkan pecahan dengan menyamakan penyebut atau mengubahnya ke desimal.'],
    'persen-salah': ['Salah mengubah pecahan ke persen atau desimal', 'Ubah penyebut menjadi 100, atau bagi pembilang dengan penyebut.'],
    'lupa-kali-pembilang': ['Lupa mengalikan pembilang pada soal "pecahan dari"', 'Untuk ¾ dari 40: bagi 40 dengan 4, lalu kali 3.'],
    'salah-kali-pecahan': ['Salah aturan perkalian atau pembagian pecahan', 'Kali: atas × atas, bawah × bawah. Bagi: kali dengan kebalikan pecahan kedua.'],
    'senilai-tambah': ['Mengira menambah angka yang sama menghasilkan pecahan senilai', 'Pecahan senilai didapat dengan mengali atau membagi atas dan bawah dengan angka yang sama.'],
    'urutan-operasi': ['Mengerjakan dari kiri tanpa mendahulukan kali dan bagi', 'Kerjakan kali dan bagi dulu, baru tambah dan kurang.'],
    'salah-operasi-cerita': ['Salah memilih operasi pada soal cerita', 'Garis bawahi kata kunci: "setiap", "dibagi rata", "sisa", "semuanya".'],
    'salah-hitung': ['Kurang teliti saat menghitung', 'Perkirakan dulu jawabannya kira-kira, lalu cek ulang hitunganmu.'],
    'pembulatan': ['Salah membulatkan bilangan', 'Angka 5 ke atas dibulatkan naik, di bawah 5 dibulatkan turun.'],
    'kpk-fpb-tertukar': ['KPK dan FPB tertukar', '"Bersamaan lagi" artinya KPK. "Dibagi rata sebanyak-banyaknya" artinya FPB.'],
    'kali-langsung': ['Langsung mengalikan dua bilangan untuk mencari KPK', 'KPK belum tentu hasil kali. Tulis kelipatannya dan cari yang sama paling kecil.'],
    'faktor-kelipatan': ['Faktor dan kelipatan tertukar', 'Faktor membagi habis bilangan itu (lebih kecil). Kelipatan hasil mengali (lebih besar).'],
    'keliling-luas': ['Keliling dan luas tertukar', 'Keliling = panjang tepi (ditambah). Luas = isi permukaan (dikali).'],
    'lupa-setengah': ['Lupa membagi dua pada luas segitiga', 'Luas segitiga = alas × tinggi : 2.'],
    'bangun-gabungan': ['Salah menghitung bangun gabungan', 'Pisahkan bangun menjadi bagian sederhana, hitung satu per satu.'],
    'volume-salah': ['Salah rumus volume', 'Volume balok = p × l × t. Volume kubus = s × s × s.'],
    // dua pola di bawah tidak lagi dipakai (materinya di luar kisi-kisi), disimpan agar riwayat lama tetap terbaca
    'lingkaran-rumus': ['Rumus luas dan keliling lingkaran tertukar', 'Luas = π × r × r. Keliling = π × diameter.'],
    'sifat-bangun': ['Belum hafal sifat-sifat bangun', 'Gambar bangunnya, lalu hitung sisi, sudut, dan rusuknya satu per satu.'],
    'konversi-satuan': ['Salah mengubah satuan', 'Pakai tangga satuan: turun satu anak tangga dikali 10, naik dibagi 10.'],
    'waktu-desimal': ['Menghitung waktu seperti bilangan biasa', 'Ingat 1 jam = 60 menit, bukan 100 menit.'],
    'kecepatan-rumus': ['Rumus kecepatan, jarak, dan waktu tertukar', 'Kecepatan = jarak : waktu. Jarak = kecepatan × waktu.'],
    'sudut': ['Salah menentukan besar sudut', 'Satu putaran = 360°, segitiga = 180°, jarak antarangka jam = 30°.'],
    'pandangan-tertukar': ['Tertukar antara tampak depan, atas, dan samping', 'Bayangkan matamu sejajar dengan sisi yang ditanya, lalu gambar hanya persegi yang terlihat dari arah itu.'],
    'taksir-ukuran': ['Belum punya patokan ukuran benda sehari-hari', 'Bandingkan dengan benda yang kamu kenal: pintu ±2 m, pensil ±18 cm.'],
    'skala-data': ['Salah membaca skala diagram atau piktogram', 'Lihat dulu nilai setiap garis atau setiap gambar sebelum menghitung.'],
    'baca-data': ['Salah mengambil informasi dari data', 'Baca judul, kolom, dan baris dengan teliti sebelum menjawab.'],
    'rata-rata': ['Salah menghitung rata-rata', 'Jumlahkan semua data, lalu bagi dengan banyaknya data.'],
    'luar-teks': ['Menjawab dari pengetahuan sendiri, bukan dari teks', 'Cari kalimat di teks yang menjadi bukti jawabanmu.'],
    'detail-tertukar': ['Kurang teliti membaca detail teks', 'Temukan kata kunci soal di teks, lalu baca ulang kalimat itu.'],
    'bukan-pokok': ['Memilih detail, bukan ide pokok', 'Ide pokok adalah yang dibahas seluruh paragraf, biasanya di kalimat pertama atau terakhir.'],
    'simpulan-lompat': ['Menarik simpulan yang tidak didukung teks', 'Simpulan harus sesuai dengan beberapa kalimat di teks, bukan tebakan.'],
    'makna-harfiah': ['Mengartikan kata tanpa melihat kalimatnya', 'Ganti kata itu dengan pilihan jawaban, lalu cek apakah kalimatnya tetap masuk akal.'],
    'fakta-opini': ['Fakta dan opini tertukar', 'Fakta bisa dibuktikan. Opini berisi pendapat, misalnya "menurut saya", "paling", "sebaiknya".'],
    'pesan-dangkal': ['Salah menangkap pesan atau amanat cerita', 'Amanat adalah pelajaran dari perbuatan tokoh dan akibatnya.'],
    'watak-salah': ['Salah menentukan watak tokoh', 'Lihat perbuatan dan ucapan tokoh, bukan penampilannya.'],
    'tujuan-teks': ['Salah menentukan tujuan penulis', 'Tanyakan: penulis ingin memberi tahu, mengajak, atau menghibur?'],
    'kompleks-sebagian': ['Hanya menemukan sebagian jawaban', 'Periksa setiap pilihan satu per satu. Jawaban benar bisa lebih dari satu.']
  };
})(typeof window !== 'undefined' ? window : globalThis);
