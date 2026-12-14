/* Dokter TKA SD - bank soal Bahasa Indonesia (membaca teks informasi dan fiksi).
   Format soal ringkas: m = materi, l = level, q = pertanyaan, o = pilihan, k = kunci,
   s = label pola kesalahan untuk tiap pilihan salah, b = pembahasan.
   t:'pgk' = pilih semua yang benar (k berisi daftar), t:'bs' = benar/salah (p = pernyataan). */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var T = 'tekstual', I = 'inferensial', E = 'evaluasi';

  TKA.BACAAN = [
    {
      id: 't01', jenis: 'informasi', judul: 'Mangrove, Benteng Hijau di Tepi Pantai',
      isi: [
        'Mangrove adalah kelompok tumbuhan yang hidup di daerah pasang surut, yaitu tepi pantai yang kadang tergenang air laut dan kadang kering. Air di tempat itu payau. Air payau adalah campuran air tawar dari sungai dan air asin dari laut. Tidak semua tumbuhan tahan hidup di air seperti itu. Akarnya mencuat ke atas dan ke samping sehingga terlihat seperti kaki-kaki yang menopang batang. Akar ini juga membantu mangrove bernapas saat air surut.',
        'Akar yang rapat itu menahan lumpur agar tidak terbawa ombak. Karena itu, pantai yang ditumbuhi mangrove tidak mudah terkikis. Garis pantai pun tetap terjaga dari tahun ke tahun. Saat gelombang besar datang, barisan mangrove juga dapat meredam kekuatannya sebelum sampai ke permukiman.',
        'Selain melindungi pantai, hutan mangrove menjadi rumah bagi ikan kecil, kepiting, dan udang. Banyak nelayan mencari kepiting di sela-sela akarnya. Burung bangau juga datang untuk mencari makan. Sayangnya, sebagian hutan mangrove ditebang untuk dijadikan tambak. Akibatnya, pantai di beberapa tempat mulai terkikis ombak. Kini banyak sekolah dan kelompok warga menanam kembali bibit mangrove agar pantai tetap terlindungi.'
      ],
      soal: [
        { m: T, l: 1, q: 'Menurut teks, di manakah mangrove tumbuh?', o: ['Di daerah pasang surut di tepi pantai', 'Di hutan pegunungan yang sejuk', 'Di tengah laut yang dalam', 'Di sawah dekat permukiman'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'detail-tertukar'], b: 'Kalimat pertama menyebut mangrove hidup di daerah pasang surut, yaitu tepi pantai.' },
        { m: T, l: 2, q: 'Mengapa pantai yang ditumbuhi mangrove tidak mudah terkikis?', o: ['Karena akarnya yang rapat menahan lumpur', 'Karena air laut di sana tidak pernah pasang', 'Karena nelayan menjaga pantai setiap hari', 'Karena daunnya lebar dan menutupi pasir'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: akar yang rapat menahan lumpur agar tidak terbawa ombak.' },
        { m: I, l: 2, q: 'Ide pokok paragraf ketiga adalah ...', o: ['Hutan mangrove bermanfaat sebagai rumah hewan dan perlu dilestarikan', 'Nelayan mencari kepiting di sela-sela akar mangrove', 'Mangrove ditebang untuk dijadikan tambak', 'Sekolah menanam bibit mangrove'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'bukan-pokok'], b: 'Paragraf ketiga membahas manfaat mangrove bagi hewan dan upaya menjaganya. Pilihan lain hanya detail.' },
        { m: I, l: 3, q: 'Kata <b>meredam</b> pada paragraf kedua paling dekat maknanya dengan ...', o: ['mengurangi', 'menambah', 'membasahi', 'menenggelamkan'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Mangrove meredam kekuatan gelombang, artinya mengurangi kekuatannya sebelum sampai ke permukiman.' },
        { m: E, l: 2, t: 'bs', q: 'Tentukan apakah setiap pernyataan berikut <b>sesuai</b> dengan isi teks.', p: [['Mangrove dapat mengurangi kekuatan gelombang besar.', true, 'detail-tertukar'], ['Semua hutan mangrove di Indonesia sudah ditebang.', false, 'simpulan-lompat'], ['Kepiting dan udang hidup di hutan mangrove.', true, 'detail-tertukar'], ['Mangrove sebaiknya ditebang untuk dijadikan tambak.', false, 'simpulan-lompat']], b: 'Teks menyebut sebagian (bukan semua) mangrove ditebang, dan justru mengajak menanam kembali.' }
      ]
    },
    {
      id: 't02', jenis: 'fiksi', judul: 'Layang-Layang Raka',
      isi: [
        'Raka membuat layang-layang dari bambu dan kertas minyak. Ia ingin menerbangkannya saat musim angin tiba. Ia mengerjakannya sendiri selama tiga sore. Bambunya ia raut pelan-pelan dengan pisau kecil. Kertasnya ia potong mengikuti pola. Ia menempelkan semuanya dengan lem kanji buatan Ibu. Ketika diterbangkan di lapangan, layang-layangnya justru berputar-putar lalu jatuh. Teman-temannya tertawa melihatnya. Raka menunduk malu.',
        '"Ekornya terlalu pendek," kata Pak Harun, tetangganya, sambil tersenyum. Ia sudah sering membuat layang-layang sejak muda. Raka cemberut. Ia ingin membuang layang-layang itu. Namun, ia teringat tiga sore yang sudah ia habiskan. Sayang sekali kalau usahanya dibuang begitu saja. Ia pun membawa layang-layang itu pulang.',
        'Malam itu Raka menyambung ekor layang-layang dengan tali rafia. Ia juga memperbaiki ikatan benang yang miring. Ia menimbang kedua sisinya sampai seimbang. Esok harinya, layang-layang itu terbang tinggi dan tenang. Raka berlari ke rumah Pak Harun. "Terima kasih, Pak. Besok saya mau belajar membuat yang lebih besar," katanya. Pak Harun mengangguk senang.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa penyebab layang-layang Raka jatuh saat pertama diterbangkan?', o: ['Ekornya terlalu pendek', 'Kertasnya robek', 'Anginnya terlalu kencang', 'Benangnya putus'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Pak Harun berkata, "Ekornya terlalu pendek."' },
        { m: I, l: 2, q: 'Mengapa Raka tidak jadi membuang layang-layangnya?', o: ['Ia ingat sudah susah payah membuatnya selama tiga sore', 'Pak Harun melarangnya membuang sampah', 'Ia tidak punya uang untuk membeli yang baru', 'Teman-temannya ingin meminjam layang-layang itu'], k: 0, s: [null, 'luar-teks', 'simpulan-lompat', 'luar-teks'], b: 'Raka teringat tiga sore yang sudah ia habiskan. Artinya ia tidak mau usahanya sia-sia.' },
        { m: I, l: 3, q: 'Kata <b>cemberut</b> menunjukkan bahwa Raka sedang merasa ...', o: ['kesal', 'senang', 'takut', 'mengantuk'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Raka cemberut setelah layang-layangnya jatuh dan dikomentari. Ia merasa kesal.' },
        { m: E, l: 2, q: 'Watak Raka yang paling tampak dalam cerita adalah ...', o: ['pantang menyerah', 'sombong', 'penakut', 'pemalas'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Raka memperbaiki layang-layangnya sampai berhasil dan ingin belajar lagi. Ia pantang menyerah.' },
        { m: E, l: 3, q: 'Pesan yang paling sesuai dengan cerita tersebut adalah ...', o: ['Kegagalan bisa diperbaiki jika kita mau belajar dari kesalahan', 'Bermain layang-layang harus di lapangan yang luas', 'Kita harus selalu membeli barang yang bagus', 'Tetangga harus selalu membantu anak kecil'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Raka gagal, menerima saran, memperbaiki, lalu berhasil. Pesannya tentang belajar dari kesalahan.' }
      ]
    },
    {
      id: 't03', jenis: 'informasi', judul: 'Sarapan Sebelum Berangkat Sekolah',
      isi: [
        'Setelah tidur semalaman, tubuh kita tidak mendapat makanan selama berjam-jam. Saat bangun, perut kita kosong. Tubuh perlu bahan bakar baru. Sarapan memberi tubuh tenaga untuk memulai kegiatan pagi, termasuk belajar di kelas. Otak juga butuh tenaga untuk berpikir. Tanpa sarapan, tenaga cepat habis.',
        'Anak yang tidak sarapan sering merasa lemas dan mudah mengantuk menjelang siang. Perut yang lapar juga bisa terasa perih. Akibatnya, mereka sulit memusatkan perhatian pada pelajaran. Nilai ulangan pun bisa ikut menurun. Sebaliknya, sarapan yang cukup membantu anak tetap bersemangat sampai jam istirahat. Mereka lebih mudah mengikuti pelajaran dan bermain bersama teman.',
        'Sarapan tidak harus mewah. Nasi dengan telur dan sayur, roti dengan selai kacang, atau bubur kacang hijau sudah cukup baik. Bahan-bahan itu mudah didapat di pasar. Segelas air putih juga membantu tubuh segar kembali. Yang penting, sarapan dimakan setiap hari dan tidak terlalu banyak gula. Terlalu banyak gula membuat tubuh cepat lemas lagi. Menurut saya, sarapan adalah kebiasaan paling penting bagi pelajar.'
      ],
      soal: [
        { m: T, l: 1, q: 'Menurut teks, apa akibat jika anak tidak sarapan?', o: ['Mudah lemas dan mengantuk menjelang siang', 'Badannya menjadi lebih tinggi', 'Nilai ulangannya pasti nol', 'Tidak boleh masuk kelas'], k: 0, s: [null, 'luar-teks', 'simpulan-lompat', 'luar-teks'], b: 'Paragraf kedua: anak yang tidak sarapan sering merasa lemas dan mudah mengantuk.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> contoh sarapan yang disebutkan dalam teks.', o: ['Nasi dengan telur dan sayur', 'Roti dengan selai kacang', 'Mi instan dengan sosis', 'Bubur kacang hijau', 'Kue donat manis'], k: [0, 1, 3], s: [null, null, 'luar-teks', null, 'luar-teks'], b: 'Teks menyebut nasi dengan telur dan sayur, roti dengan selai kacang, dan bubur kacang hijau.' },
        { m: I, l: 2, q: 'Simpulan yang tepat dari teks tersebut adalah ...', o: ['Sarapan sederhana setiap hari membantu anak belajar dengan baik', 'Sarapan harus berupa makanan yang mahal', 'Anak yang sarapan pasti juara kelas', 'Gula adalah makanan terbaik untuk sarapan'], k: 0, s: [null, 'simpulan-lompat', 'simpulan-lompat', 'detail-tertukar'], b: 'Teks menjelaskan manfaat sarapan untuk belajar dan bahwa sarapan tidak harus mewah.' },
        { m: E, l: 2, q: 'Kalimat yang merupakan <b>opini</b> dalam teks adalah ...', o: ['Menurut saya, sarapan adalah kebiasaan paling penting bagi pelajar.', 'Sarapan memberi tubuh tenaga untuk memulai kegiatan pagi.', 'Setelah tidur, tubuh tidak mendapat makanan selama berjam-jam.', 'Roti dengan selai kacang sudah cukup baik.'], k: 0, s: [null, 'fakta-opini', 'fakta-opini', 'fakta-opini'], b: 'Kata "menurut saya" dan "paling penting" menandakan pendapat penulis.' },
        { m: E, l: 3, q: 'Tujuan penulis menulis teks tersebut adalah ...', o: ['Memberi tahu pentingnya sarapan dan mengajak pembaca membiasakannya', 'Menghibur pembaca dengan cerita lucu', 'Menjual roti dan selai kacang', 'Menceritakan pengalaman penulis saat sakit'], k: 0, s: [null, 'tujuan-teks', 'tujuan-teks', 'luar-teks'], b: 'Teks berisi informasi manfaat sarapan dan saran untuk melakukannya.' }
      ]
    },
    {
      id: 't04', jenis: 'fiksi', judul: 'Pipit yang Tergesa-gesa',
      isi: [
        'Di sebuah pohon jambu, tinggal seekor pipit bernama Piko. Piko selalu ingin menjadi yang pertama. Ia makan paling cepat, terbang paling cepat, dan menjawab paling cepat, meskipun sering keliru. Ia merasa paling hebat di antara teman-temannya. Teman-temannya sering menasihatinya agar lebih sabar.',
        'Suatu hari, Bu Gelatik mengumumkan bahwa ada kebun padi yang mulai menguning di seberang sungai. Para burung bersorak gembira. Sudah lama mereka menunggu musim panen. "Tunggu aba-aba dariku. Ada orang-orangan sawah di sana," pesannya. Piko tidak mendengarkan sampai selesai. Ia langsung terbang mendahului yang lain. Teman-temannya berteriak memanggilnya. Piko tidak menoleh sedikit pun.',
        'Begitu mendarat, Piko kaget melihat orang-orangan sawah bergerak tertiup angin. Kaleng-kaleng yang digantung berbunyi nyaring. Suaranya membuat Piko makin takut. Piko terbang panik dan sayapnya tersangkut ranting. Teman-temannya yang datang belakangan membantunya lepas. Bu Gelatik mengobati sayapnya dengan lembut. Piko menunduk dan meminta maaf. Sejak hari itu, Piko belajar mendengarkan sampai selesai. Ia tidak lagi terbang mendahului aba-aba.'
      ],
      soal: [
        { m: T, l: 1, q: 'Di manakah Piko tinggal?', o: ['Di pohon jambu', 'Di kebun padi', 'Di seberang sungai', 'Di atap rumah'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Kalimat pertama: di sebuah pohon jambu, tinggal seekor pipit bernama Piko.' },
        { m: T, l: 2, q: 'Apa pesan Bu Gelatik kepada para burung?', o: ['Menunggu aba-aba karena ada orang-orangan sawah', 'Terbang secepat mungkin ke kebun padi', 'Tidak boleh makan padi lagi', 'Pindah rumah ke seberang sungai'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Bu Gelatik berkata, "Tunggu aba-aba dariku. Ada orang-orangan sawah di sana."' },
        { m: I, l: 2, q: 'Mengapa sayap Piko tersangkut ranting?', o: ['Ia terbang panik karena kaget', 'Rantingnya terlalu banyak di pohon jambu', 'Teman-temannya mendorongnya', 'Ia sedang tidur di dahan'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Piko kaget melihat orang-orangan sawah dan mendengar kaleng, lalu terbang panik.' },
        { m: I, l: 3, q: 'Kalimat "Piko tidak mendengarkan sampai selesai" menunjukkan bahwa Piko ...', o: ['tergesa-gesa', 'pemberani', 'pelupa karena sudah tua', 'tidak bisa mendengar'], k: 0, s: [null, 'watak-salah', 'simpulan-lompat', 'makna-harfiah'], b: 'Piko langsung terbang sebelum pesan selesai karena selalu ingin menjadi yang pertama: tergesa-gesa.' },
        { m: E, l: 2, q: 'Amanat cerita tersebut adalah ...', o: ['Dengarkan petunjuk sampai selesai sebelum bertindak', 'Burung pipit harus terbang paling cepat', 'Jangan makan padi milik petani', 'Orang-orangan sawah itu menakutkan'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Piko celaka karena tidak mendengar sampai selesai, lalu belajar dari kejadian itu.' }
      ]
    },
    {
      id: 't05', jenis: 'informasi', judul: 'Candi Borobudur',
      isi: [
        'Candi Borobudur terletak di Kabupaten Magelang, Jawa Tengah. Candi Buddha ini dibangun sekitar abad ke-9 pada masa Wangsa Syailendra. Pembangunannya diperkirakan memakan waktu puluhan tahun. Bangunannya tersusun dari batu andesit yang ditumpuk tanpa semen. Batu-batu itu saling dikunci dengan pahatan khusus. Bentuk candi seperti punden berundak. Ada sepuluh tingkat dari bawah sampai puncak.',
        'Dinding Borobudur dihiasi 2.672 panel relief. Relief-relief itu bercerita tentang kehidupan sehari-hari dan ajaran Buddha. Pengunjung biasanya berjalan searah jarum jam untuk membaca relief secara berurutan. Selain itu, terdapat 504 arca Buddha. Arca-arca itu duduk menghadap ke berbagai arah. Sebagian arca berada di dalam stupa berlubang di bagian atas candi. Stupa paling besar berada di puncak candi.',
        'Pada tahun 1991, UNESCO menetapkan Borobudur sebagai Warisan Dunia. Artinya, Borobudur diakui sebagai milik bersama umat manusia. Kini Borobudur menjadi tempat wisata dan tempat ibadah. Pengunjung diminta tidak memanjat stupa dan tidak menyentuh relief agar batu-batunya tidak cepat rusak. Petugas juga menyediakan sandal khusus bagi pengunjung yang naik ke candi.'
      ],
      soal: [
        { m: T, l: 1, q: 'Candi Borobudur dibangun pada masa ...', o: ['Wangsa Syailendra', 'Kerajaan Majapahit', 'Kerajaan Sriwijaya', 'penjajahan Belanda'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf pertama: dibangun sekitar abad ke-9 pada masa Wangsa Syailendra.' },
        { m: T, l: 2, q: 'Berapa banyak panel relief di dinding Borobudur?', o: ['2.672 panel', '504 panel', '1991 panel', '9 panel'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf kedua: dinding Borobudur dihiasi 2.672 panel relief. Angka 504 adalah jumlah arca.' },
        { m: I, l: 2, q: 'Ide pokok paragraf kedua adalah ...', o: ['Hiasan relief dan arca di Candi Borobudur', 'Letak Candi Borobudur di Magelang', 'Penetapan Borobudur oleh UNESCO', 'Arca yang berada di dalam stupa'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'bukan-pokok'], b: 'Paragraf kedua membahas relief dan arca. Arca di dalam stupa hanya rinciannya.' },
        { m: I, l: 3, q: 'Mengapa pengunjung dilarang memanjat stupa?', o: ['Agar batu-batu candi tidak cepat rusak', 'Karena stupa berisi harta karun', 'Karena stupa terlalu panas', 'Agar pengunjung tidak lelah'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf ketiga: agar batu-batunya tidak cepat rusak.' },
        { m: E, l: 2, t: 'bs', q: 'Tentukan apakah setiap kalimat berikut merupakan <b>fakta</b> (Benar) atau bukan fakta (Salah) berdasarkan teks.', p: [['Borobudur terletak di Kabupaten Magelang.', true, 'fakta-opini'], ['Borobudur adalah candi paling indah di dunia.', false, 'fakta-opini'], ['Borobudur ditetapkan sebagai Warisan Dunia pada tahun 1991.', true, 'fakta-opini'], ['Semua wisatawan pasti senang berkunjung ke Borobudur.', false, 'fakta-opini']], b: '"Paling indah" dan "pasti senang" adalah pendapat, tidak bisa dibuktikan. Letak dan tahun penetapan adalah fakta.' }
      ]
    },
    {
      id: 't06', jenis: 'fiksi', judul: 'Hadiah untuk Nenek',
      isi: [
        'Minggu depan Nenek berulang tahun. Usianya genap tujuh puluh tahun. Sari ingin memberi hadiah, tetapi uang tabungannya tinggal sedikit. Ia melihat kakaknya membeli bros cantik untuk Nenek. Sari merasa hadiahnya tidak akan sebagus itu. Ia duduk termenung di teras rumah. Ia bingung harus memberi apa.',
        'Sari lalu teringat cerita Nenek tentang masa kecilnya di desa. Nenek suka bercerita tentang sungai, sawah, dan kerbau. Kata Nenek, ia sering bermain di pematang sawah bersama teman-temannya. Sari mengambil buku gambar dan pensil warna. Ia ingin membuat hadiah dengan tangannya sendiri. Setiap sore ia menggambar desa seperti yang diceritakan Nenek, lengkap dengan rumah panggung dan pohon kelapa. Ia menghapus dan mengulang bagian yang kurang rapi. Butuh lima sore sampai gambarnya selesai.',
        'Di hari ulang tahun, Sari menyerahkan gambarnya dengan malu-malu. Jantungnya berdebar kencang. Nenek memandanginya lama sekali. Matanya berkaca-kaca. "Ini desa Nenek dulu," katanya pelan, lalu memeluk Sari. Gambar itu dipasang Nenek di dinding ruang tamu. Setiap tamu yang datang selalu Nenek ajak melihatnya.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa yang dibeli kakak Sari untuk Nenek?', o: ['Bros cantik', 'Buku gambar', 'Pensil warna', 'Kue ulang tahun'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf pertama: kakaknya membeli bros cantik.' },
        { m: T, l: 2, q: 'Dari mana Sari mendapat gagasan untuk gambarnya?', o: ['Dari cerita Nenek tentang masa kecilnya di desa', 'Dari buku pelajaran di sekolah', 'Dari foto desa di televisi', 'Dari saran kakaknya'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'detail-tertukar'], b: 'Sari teringat cerita Nenek tentang masa kecilnya di desa.' },
        { m: I, l: 3, q: '"Matanya berkaca-kaca" menunjukkan bahwa Nenek merasa ...', o: ['terharu', 'marah', 'mengantuk', 'kesakitan'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Nenek memandangi gambar lama, berkaca-kaca, lalu memeluk Sari: ia terharu.' },
        { m: I, l: 2, q: 'Mengapa Sari menyerahkan gambarnya dengan malu-malu?', o: ['Ia khawatir hadiahnya kalah bagus dari bros kakaknya', 'Ia tidak suka menggambar', 'Nenek sedang marah kepadanya', 'Gambarnya belum selesai'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'simpulan-lompat'], b: 'Sejak awal Sari merasa hadiahnya tidak akan sebagus bros kakaknya.' },
        { m: E, l: 3, q: 'Pesan yang paling tepat dari cerita tersebut adalah ...', o: ['Hadiah yang dibuat dengan perhatian bisa sangat berarti', 'Hadiah harus dibeli dengan uang yang banyak', 'Kita tidak boleh memberi hadiah kepada nenek', 'Menggambar lebih mudah daripada menabung'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Gambar sederhana Sari membuat Nenek terharu karena dibuat dari cerita Nenek sendiri.' }
      ]
    },
    {
      id: 't07', jenis: 'informasi', judul: 'Menanam Sayur Tanpa Tanah',
      isi: [
        'Hidroponik adalah cara menanam tumbuhan tanpa tanah. Akar tanaman diletakkan di air yang sudah dicampur nutrisi, yaitu zat makanan yang dibutuhkan tanaman. Nutrisi ini biasanya dijual dalam bentuk cairan pekat. Sebagai penyangga, petani sering memakai rockwool atau sabut kelapa. Penyangga itu menjaga tanaman tetap tegak.',
        'Cara ini cocok untuk rumah di kota yang tidak memiliki halaman luas. Tanaman tidak perlu ditanam di kebun yang besar. Rak hidroponik bisa diletakkan di teras atau di atap rumah. Ada juga yang memakai pipa paralon yang disusun bertingkat. Sayuran seperti selada, kangkung, dan sawi dapat dipanen sekitar satu bulan setelah ditanam. Hasilnya bisa dimakan sendiri atau dijual ke tetangga.',
        'Meskipun begitu, hidroponik memerlukan perawatan teratur. Pemilik rak perlu memeriksanya setiap hari. Air harus diperiksa agar nutrisinya cukup, dan tanaman tetap perlu sinar matahari. Rak sebaiknya diletakkan di tempat yang terkena cahaya pagi. Jika air dibiarkan tergenang tanpa diganti, bisa muncul jentik nyamuk. Karena itu, air perlu diganti secara rutin.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa yang dimaksud dengan nutrisi dalam teks?', o: ['Zat makanan yang dibutuhkan tanaman', 'Air hujan yang ditampung', 'Sabut kelapa untuk penyangga', 'Sinar matahari untuk tanaman'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'detail-tertukar'], b: 'Teks menjelaskan nutrisi sebagai zat makanan yang dibutuhkan tanaman.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> sayuran yang disebutkan dalam teks.', o: ['Selada', 'Bayam', 'Kangkung', 'Sawi', 'Wortel'], k: [0, 2, 3], s: [null, 'luar-teks', null, null, 'luar-teks'], b: 'Teks menyebut selada, kangkung, dan sawi.' },
        { m: I, l: 2, q: 'Mengapa hidroponik cocok untuk rumah di kota?', o: ['Karena tidak memerlukan halaman yang luas', 'Karena tanah di kota sangat subur', 'Karena di kota tidak ada sinar matahari', 'Karena sayuran di kota mahal sekali'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'luar-teks'], b: 'Paragraf kedua: cocok untuk rumah yang tidak memiliki halaman luas.' },
        { m: I, l: 3, q: 'Kata <b>tergenang</b> pada paragraf ketiga artinya ...', o: ['diam dan tidak mengalir', 'mengalir dengan deras', 'menguap ke udara', 'membeku menjadi es'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Air yang tergenang adalah air yang diam di satu tempat, sehingga bisa menjadi tempat jentik nyamuk.' },
        { m: E, l: 2, q: 'Pernyataan yang <b>tidak sesuai</b> dengan isi teks adalah ...', o: ['Tanaman hidroponik tidak memerlukan sinar matahari', 'Hidroponik menanam tanpa tanah', 'Rak hidroponik bisa diletakkan di atap rumah', 'Air hidroponik perlu diperiksa secara teratur'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Teks justru menyebut tanaman tetap perlu sinar matahari.' }
      ]
    },
    {
      id: 't08', jenis: 'fiksi', judul: 'Rapat di Tepi Telaga',
      isi: [
        'Musim kemarau membuat telaga di tengah hutan mulai surut. Rumput di sekitarnya menguning. Lumpur di tepi telaga mulai retak-retak. Para hewan berkumpul untuk rapat. Rapat diadakan di bawah pohon beringin besar. Gajah yang besar mengusulkan agar setiap hewan minum sepuasnya sebelum air habis. Beberapa hewan setuju sambil bersorak. Mereka sudah haus sejak pagi.',
        'Kura-kura tua mengangkat tangannya. Semua hewan terdiam dan menoleh kepadanya. "Jika semua minum sepuasnya, telaga akan kering dalam tiga hari. Bagaimana kalau kita minum bergiliran dan secukupnya?" Rusa menambahkan bahwa mereka juga bisa menggali parit kecil dari sungai di kaki bukit. Jarak sungai itu tidak terlalu jauh. Airnya masih mengalir walau sedikit.',
        'Gajah berpikir sejenak, lalu mengangguk. "Usul kura-kura lebih bijak," katanya. Para hewan pun setuju. Para hewan pun bekerja sama menggali parit. Gajah mengeruk tanah dengan belalainya. Rusa dan kelinci menyingkirkan batu-batu kecil. Burung-burung bernyanyi menyemangati mereka. Beberapa minggu kemudian, ketika hujan belum juga turun, telaga itu masih menyimpan air. Semua hewan bisa minum setiap hari.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa usul gajah dalam rapat?', o: ['Setiap hewan minum sepuasnya sebelum air habis', 'Para hewan minum bergiliran', 'Menggali parit dari sungai', 'Pindah ke hutan lain'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf pertama: gajah mengusulkan setiap hewan minum sepuasnya.' },
        { m: T, l: 2, q: 'Siapa yang mengusulkan menggali parit kecil dari sungai?', o: ['Rusa', 'Kura-kura', 'Gajah', 'Semua hewan'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Rusa menambahkan usul menggali parit kecil dari sungai.' },
        { m: I, l: 2, q: 'Mengapa telaga masih menyimpan air beberapa minggu kemudian?', o: ['Para hewan minum secukupnya dan menggali parit dari sungai', 'Hujan turun setiap hari', 'Gajah menjaga telaga sendirian', 'Telaga itu sangat dalam'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Hujan belum turun. Air terjaga karena mereka minum secukupnya dan menggali parit.' },
        { m: E, l: 2, q: 'Sikap gajah yang patut dicontoh adalah ...', o: ['mau menerima usul yang lebih baik dari yang lain', 'selalu memaksakan pendapatnya', 'minum paling banyak', 'tidak mau ikut bekerja'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Gajah berkata usul kura-kura lebih bijak dan mengikutinya.' },
        { m: E, l: 3, q: 'Amanat cerita tersebut adalah ...', o: ['Gunakan sumber daya secukupnya dan bekerja sama saat menghadapi masalah', 'Hewan besar selalu benar', 'Rapat hanya membuang waktu', 'Kura-kura adalah hewan paling pintar'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Telaga selamat karena hewan berhemat air dan bekerja sama menggali parit.' }
      ]
    },
    {
      id: 't09', jenis: 'informasi', judul: 'Plastik yang Sampai ke Laut',
      isi: [
        'Sampah plastik yang dibuang sembarangan dapat terbawa air hujan ke selokan, lalu ke sungai, dan akhirnya ke laut. Laut menjadi tempat berkumpulnya sampah dari banyak sungai. Plastik sangat sulit terurai. Plastik tidak membusuk seperti daun atau sisa makanan. Sebuah kantong plastik bisa bertahan puluhan tahun. Lama-lama plastik hanya pecah menjadi potongan yang sangat kecil.',
        'Di laut, plastik dapat termakan oleh penyu dan ikan karena dikira makanan. Hewan-hewan itu tidak dapat membedakan plastik dan makanan. Penyu, misalnya, sering mengira kantong plastik yang melayang adalah ubur-ubur. Burung laut juga bisa memakan potongan plastik yang mengapung. Hewan yang menelan plastik bisa sakit atau mati. Plastik juga dapat menjerat leher dan sirip hewan laut.',
        'Kita dapat membantu mengurangi sampah plastik. Caranya cukup mudah dan bisa dimulai dari rumah. Bawalah botol minum sendiri ke sekolah. Gunakan tas kain saat berbelanja. Tas kain bisa dipakai berkali-kali. Buanglah sampah pada tempatnya dan pisahkan sampah plastik agar bisa didaur ulang. Sampah yang dipilah lebih mudah diolah kembali menjadi barang baru.'
      ],
      soal: [
        { m: T, l: 1, q: 'Menurut teks, penyu sering mengira kantong plastik sebagai ...', o: ['ubur-ubur', 'rumput laut', 'ikan kecil', 'batu karang'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: penyu mengira kantong plastik yang melayang adalah ubur-ubur.' },
        { m: I, l: 2, q: 'Urutan perjalanan sampah plastik sampai ke laut menurut teks adalah ...', o: ['selokan → sungai → laut', 'sungai → selokan → laut', 'laut → sungai → selokan', 'selokan → laut → sungai'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Plastik terbawa ke selokan, lalu ke sungai, dan akhirnya ke laut.' },
        { m: I, l: 2, q: 'Ide pokok paragraf ketiga adalah ...', o: ['Cara-cara mengurangi sampah plastik', 'Membawa botol minum ke sekolah', 'Menggunakan tas kain saat belanja', 'Sampah plastik bisa didaur ulang'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'bukan-pokok'], b: 'Kalimat pertama paragraf ketiga adalah kalimat utama: kita dapat membantu mengurangi sampah plastik.' },
        { m: E, l: 2, q: 'Tujuan penulis menulis paragraf ketiga adalah ...', o: ['Mengajak pembaca mengurangi sampah plastik', 'Menceritakan kehidupan penyu', 'Menjual tas kain', 'Menjelaskan cara membuat plastik'], k: 0, s: [null, 'tujuan-teks', 'tujuan-teks', 'tujuan-teks'], b: 'Paragraf ketiga berisi ajakan: bawalah, gunakan, buanglah.' },
        { m: E, l: 3, t: 'bs', q: 'Tentukan apakah setiap simpulan berikut <b>sesuai</b> dengan isi teks.', p: [['Membuang sampah sembarangan di darat dapat berakibat buruk bagi hewan laut.', true, 'simpulan-lompat'], ['Semua ikan di laut sudah memakan plastik.', false, 'simpulan-lompat'], ['Plastik cepat hancur dalam beberapa hari.', false, 'detail-tertukar'], ['Memilah sampah membantu proses daur ulang.', true, 'detail-tertukar']], b: 'Teks menyebut plastik bertahan puluhan tahun, dan tidak menyebut semua ikan memakan plastik.' }
      ]
    },
    {
      id: 't10', jenis: 'fiksi', judul: 'Sepatu Dimas',
      isi: [
        'Sepatu Dimas sudah robek di bagian ujung. Sepatu itu sudah ia pakai sejak kelas empat. Setiap kali hujan, kaus kakinya basah. Jari-jari kakinya menjadi dingin. Ayah berjanji membelikan sepatu baru setelah panen kopi. Kebun kopi itu satu-satunya sumber penghasilan keluarga mereka. Dimas menunggu dengan sabar. Ia tidak pernah merengek kepada Ayah.',
        'Saat panen tiba, harga kopi ternyata turun. Uang hasil panen tidak sebanyak tahun lalu. Dimas mendengar Ayah dan Ibu berbicara pelan di dapur tentang biaya sekolah adiknya. Malam itu, Dimas mengambil jarum dan benang milik Ibu. Ia pernah melihat Ibu menjahit baju yang sobek. Dengan hati-hati, ia menjahit bagian sepatunya yang robek. Jahitannya memang tidak rapi. Namun, lubang di ujung sepatu itu sudah tertutup.',
        'Keesokan paginya Ayah melihat sepatu yang sudah dijahit itu. Ayah memandanginya cukup lama. "Sepatumu nanti tetap Ayah belikan," kata Ayah. Dimas tersenyum. Ia menggoyangkan kakinya dengan riang. "Tidak apa-apa, Yah. Sepatu ini masih kuat sampai kenaikan kelas." Ayah mengusap kepala Dimas dengan bangga.'
      ],
      soal: [
        { m: T, l: 1, q: 'Kapan Ayah berjanji membelikan sepatu baru?', o: ['Setelah panen kopi', 'Saat kenaikan kelas', 'Ketika musim hujan tiba', 'Saat adiknya masuk sekolah'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf pertama: Ayah berjanji membelikan sepatu baru setelah panen kopi.' },
        { m: I, l: 2, q: 'Mengapa Dimas menjahit sendiri sepatunya?', o: ['Ia tahu keluarganya sedang butuh uang untuk keperluan lain', 'Ia ingin belajar menjadi penjahit', 'Ibu menyuruhnya menjahit', 'Sepatu barunya hilang'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Harga kopi turun dan Dimas mendengar orang tuanya membicarakan biaya sekolah adiknya.' },
        { m: I, l: 3, q: 'Kalimat "berbicara pelan di dapur" menunjukkan bahwa Ayah dan Ibu ...', o: ['sedang membicarakan hal yang serius', 'sedang memasak bersama', 'sedang marah kepada Dimas', 'sedang mengantuk'], k: 0, s: [null, 'makna-harfiah', 'luar-teks', 'makna-harfiah'], b: 'Mereka berbicara pelan tentang biaya sekolah, sebuah hal yang serius.' },
        { m: E, l: 2, q: 'Watak Dimas dalam cerita adalah ...', o: ['pengertian dan mandiri', 'manja dan suka menuntut', 'malas dan ceroboh', 'pemarah dan egois'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Dimas memahami keadaan keluarga dan memperbaiki sepatunya sendiri.' },
        { m: E, l: 3, q: 'Bagian cerita yang menunjukkan kepedulian Dimas kepada keluarganya adalah ...', o: ['Dimas menjahit sepatunya setelah mendengar soal biaya sekolah adiknya', 'Sepatu Dimas robek di bagian ujung', 'Kaus kaki Dimas basah saat hujan', 'Ayah berjanji membelikan sepatu baru'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'detail-tertukar'], b: 'Tindakan menjahit sepatu setelah memahami kesulitan keluarga menunjukkan kepeduliannya.' }
      ]
    },
    {
      id: 't11', jenis: 'informasi', judul: 'Lebah, Si Kecil yang Penting',
      isi: [
        'Lebah terbang dari satu bunga ke bunga lain untuk mengambil nektar, yaitu cairan manis di dalam bunga. Nektar adalah makanan utama bagi lebah. Saat hinggap, serbuk sari menempel di tubuh lebah yang berbulu. Bulu-bulu halus itu membuat serbuk sari mudah menempel.',
        'Ketika lebah hinggap di bunga berikutnya, sebagian serbuk sari itu jatuh ke kepala putik. Peristiwa ini disebut penyerbukan. Tanpa penyerbukan, banyak bunga tidak dapat menghasilkan buah. Setelah penyerbukan, bunga dapat berkembang menjadi buah. Banyak tanaman, seperti mentimun, semangka, dan apel, sangat terbantu oleh lebah. Petani buah pun ikut merasakan manfaatnya.',
        'Lebah juga menghasilkan madu dari nektar yang dikumpulkannya. Madu disimpan di dalam sarang yang berbentuk segi enam. Satu sarang dapat dihuni ribuan lebah. Namun, jumlah lebah di beberapa tempat berkurang karena pemakaian pestisida yang berlebihan dan hilangnya tanaman berbunga. Pestisida adalah obat pembasmi hama tanaman. Zat ini dapat ikut meracuni lebah. Menanam bunga di pekarangan dapat membantu lebah mendapatkan makanan. Bunga matahari dan bunga kertas disukai lebah.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa yang dimaksud dengan nektar?', o: ['Cairan manis di dalam bunga', 'Serbuk berwarna kuning', 'Bagian kepala putik', 'Obat pembasmi hama'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf pertama: nektar adalah cairan manis di dalam bunga.' },
        { m: T, l: 2, q: 'Menurut teks, apa penyebab jumlah lebah berkurang?', o: ['Pestisida berlebihan dan hilangnya tanaman berbunga', 'Lebah terlalu banyak makan madu', 'Bunga di pekarangan terlalu banyak', 'Lebah tidak bisa terbang jauh'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'luar-teks'], b: 'Paragraf ketiga menyebut pestisida berlebihan dan hilangnya tanaman berbunga.' },
        { m: I, l: 2, q: 'Apa yang kemungkinan terjadi pada kebun semangka jika tidak ada lebah sama sekali?', o: ['Buah semangka yang terbentuk menjadi lebih sedikit', 'Semangka tumbuh lebih besar', 'Semangka berubah menjadi bunga', 'Kebun dipenuhi madu'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Semangka sangat terbantu penyerbukan oleh lebah. Tanpa lebah, lebih sedikit bunga menjadi buah.' },
        { m: I, l: 3, q: 'Ide pokok paragraf kedua adalah ...', o: ['Peran lebah dalam penyerbukan sehingga bunga menjadi buah', 'Serbuk sari jatuh ke kepala putik', 'Mentimun dan apel dibantu lebah', 'Bunga dapat berkembang menjadi buah'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'bukan-pokok'], b: 'Seluruh paragraf kedua menjelaskan penyerbukan oleh lebah dan hasilnya.' },
        { m: E, l: 2, q: 'Kalimat dalam teks yang berisi <b>saran</b> adalah ...', o: ['Menanam bunga di pekarangan dapat membantu lebah mendapatkan makanan.', 'Lebah juga menghasilkan madu dari nektar.', 'Peristiwa ini disebut penyerbukan.', 'Serbuk sari menempel di tubuh lebah yang berbulu.'], k: 0, s: [null, 'tujuan-teks', 'tujuan-teks', 'tujuan-teks'], b: 'Kalimat terakhir menyarankan tindakan yang bisa dilakukan pembaca.' }
      ]
    },
    {
      id: 't12', jenis: 'fiksi', judul: 'Lomba Kebersihan Kelas',
      isi: [
        'Kelas 6B ingin memenangkan lomba kebersihan. Nisa, sang ketua kelas, membagi tugas: ada yang menyapu, mengepel, merapikan rak buku, dan menyiram tanaman. Fajar mendapat tugas menyiram tanaman di pojok kelas. Semua mendapat tugas, kecuali Tono yang izin karena sakit. Mereka berlatih bersih-bersih selama seminggu.',
        'Pada hari penilaian, Fajar lupa menyiram tanaman. Daun-daun di pot terlihat layu. Tim penilai sudah terlihat di ujung lorong. Fajar panik dan menyalahkan temannya yang memegang kunci kelas. Wajahnya merah karena cemas. "Kamu datang terlalu siang!" katanya. Nisa menenangkan mereka. "Sudah, kita siram sekarang saja. Masih ada sepuluh menit." Mereka bergegas mengambil ember berisi air.',
        'Kelas 6B akhirnya hanya meraih juara kedua. Juri mencatat ada tanaman yang kurang segar. Fajar meminta maaf kepada temannya. Temannya memaafkan dan menepuk bahunya. Sore itu mereka membuat jadwal piket baru yang ditempel di pintu, lengkap dengan daftar centang setiap hari. Setiap anak mencentang tugasnya setelah selesai. Sejak itu, tidak ada tugas yang terlupa lagi.'
      ],
      soal: [
        { m: T, l: 1, q: 'Mengapa Tono tidak mendapat tugas?', o: ['Ia izin karena sakit', 'Ia tidak mau bekerja', 'Ia sudah juara', 'Ia memegang kunci kelas'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'detail-tertukar'], b: 'Paragraf pertama: Tono izin karena sakit.' },
        { m: T, l: 2, q: 'Kelas 6B meraih juara ke berapa?', o: ['Juara kedua', 'Juara pertama', 'Juara ketiga', 'Tidak mendapat juara'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf ketiga: kelas 6B hanya meraih juara kedua.' },
        { m: I, l: 2, q: 'Mengapa mereka membuat jadwal piket baru dengan daftar centang?', o: ['Agar tidak ada lagi tugas yang terlupa', 'Agar Fajar dihukum', 'Karena lomba diulang besok', 'Karena pintu kelas kosong'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'makna-harfiah'], b: 'Masalahnya ada tugas yang terlupa. Daftar centang membantu memastikan semua tugas dikerjakan.' },
        { m: E, l: 2, q: 'Watak Nisa dalam cerita adalah ...', o: ['tenang dan bijaksana', 'mudah panik', 'suka menyalahkan orang lain', 'pemalas'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Nisa menenangkan teman-temannya dan mencari jalan keluar.' },
        { m: E, l: 3, t: 'pgk', q: 'Pilih <b>semua</b> sikap tokoh yang patut dicontoh.', o: ['Nisa membagi tugas kepada semua anggota kelas', 'Fajar menyalahkan temannya', 'Fajar meminta maaf kepada temannya', 'Kelas 6B membuat jadwal piket baru', 'Fajar lupa menyiram tanaman'], k: [0, 2, 3], s: [null, 'watak-salah', null, null, 'watak-salah'], b: 'Membagi tugas, meminta maaf, dan memperbaiki cara kerja adalah sikap yang baik.' }
      ]
    },
    {
      id: 't13', jenis: 'informasi', judul: 'Saat Gempa Terjadi',
      isi: [
        'Indonesia berada di wilayah pertemuan lempeng bumi sehingga sering terjadi gempa. Lempeng bumi adalah lapisan besar di bawah permukaan tanah. Lempeng ini bergerak sangat pelan. Saat lempeng bergeser tiba-tiba, tanah di atasnya berguncang. Gempa tidak dapat dicegah, tetapi kita dapat belajar mengurangi bahayanya. Karena itu, sekolah sering mengadakan latihan siaga gempa.',
        'Jika gempa terjadi saat berada di dalam kelas, segera berlindung di bawah meja yang kuat. Meja dapat melindungi tubuh dari benda yang jatuh. Lindungi kepala dan tengkuk dengan tangan, lalu pegang kaki meja sampai guncangan berhenti. Biasanya guncangan berlangsung beberapa detik saja. Jauhi jendela kaca dan lemari tinggi yang bisa roboh. Pecahan kaca dapat melukai tubuh.',
        'Setelah guncangan berhenti, keluarlah dengan tertib menuju lapangan terbuka. Lapangan terbuka jauh dari bangunan dan tiang listrik. Jangan berlari dan jangan saling dorong. Tangga dan pintu bisa menjadi sesak. Ikuti arahan guru dan tunggu di titik kumpul sampai keadaan dinyatakan aman. Guru akan menghitung jumlah murid untuk memastikan semua selamat.'
      ],
      soal: [
        { m: T, l: 1, q: 'Menurut teks, mengapa di Indonesia sering terjadi gempa?', o: ['Karena berada di wilayah pertemuan lempeng bumi', 'Karena banyak gedung tinggi', 'Karena sering turun hujan', 'Karena banyak gunung yang tinggi'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf pertama: Indonesia berada di wilayah pertemuan lempeng bumi.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> tindakan yang tepat <b>saat</b> guncangan gempa terjadi di kelas.', o: ['Berlindung di bawah meja yang kuat', 'Melindungi kepala dan tengkuk', 'Berlari keluar secepatnya', 'Berdiri di dekat jendela kaca', 'Memegang kaki meja'], k: [0, 1, 4], s: [null, null, 'detail-tertukar', 'detail-tertukar', null], b: 'Saat guncangan: berlindung di bawah meja, lindungi kepala dan tengkuk, pegang kaki meja. Keluar dilakukan setelah guncangan berhenti, tanpa berlari.' },
        { m: I, l: 2, q: 'Mengapa kita harus menjauhi lemari tinggi saat gempa?', o: ['Karena lemari bisa roboh dan menimpa', 'Karena lemari berisi buku penting', 'Karena lemari menghalangi pintu', 'Karena lemari terbuat dari kaca'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'detail-tertukar'], b: 'Teks menyebut lemari tinggi bisa roboh.' },
        { m: I, l: 3, q: 'Kata <b>tertib</b> pada paragraf ketiga artinya ...', o: ['teratur dan tidak berdesakan', 'cepat dan terburu-buru', 'diam di tempat', 'berteriak minta tolong'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Kalimat berikutnya menjelaskan: jangan berlari dan jangan saling dorong.' },
        { m: E, l: 2, q: 'Jenis teks tersebut dan tujuannya adalah ...', o: ['Teks petunjuk yang memberi tahu cara menyelamatkan diri saat gempa', 'Cerita fiksi untuk menghibur pembaca', 'Puisi tentang alam Indonesia', 'Iklan yang menjual meja kuat'], k: 0, s: [null, 'tujuan-teks', 'tujuan-teks', 'tujuan-teks'], b: 'Teks berisi langkah-langkah menyelamatkan diri, jadi bertujuan memberi petunjuk.' }
      ]
    },
    {
      id: 't14', jenis: 'fiksi', judul: 'Ikan Kecil dan Arus Sungai',
      isi: [
        'Di sebuah sungai jernih, tinggal seekor ikan kecil bernama Mina. Tubuhnya kecil dan sisiknya berwarna perak. Mina iri melihat ikan-ikan besar yang berenang di tengah sungai, tempat arusnya deras. "Aku juga ingin berenang di sana," katanya. Ia merasa ikan besar terlihat lebih hebat.',
        'Ibu Mina mengingatkan, "Siripmu belum cukup kuat, Nak. Berlatihlah dulu di tepi." Mina menurut, meskipun kadang bosan. Teman-temannya sering mengajaknya bermain di tempat lain. Setiap hari ia berenang melawan arus kecil di dekat bebatuan. Kadang ia terdorong mundur, tetapi ia terus mencoba. Lama-lama, siripnya bertambah kuat. Ia bisa berenang lebih jauh tanpa cepat lelah.',
        'Suatu hari, banjir kecil membuat arus di tepi sungai menjadi deras. Air sungai berubah keruh dan berwarna cokelat. Ikan-ikan kecil lain terseret, tetapi Mina mampu bertahan di balik batu. Ia bahkan menolong seekor ikan kecil masuk ke celah batu yang aman. Setelah air tenang, Ibu Mina memeluknya dengan bangga. Mina kini mengerti mengapa ibunya memintanya berlatih.'
      ],
      soal: [
        { m: T, l: 1, q: 'Di manakah Mina berlatih setiap hari?', o: ['Di tepi sungai dekat bebatuan', 'Di tengah sungai yang deras', 'Di danau yang tenang', 'Di laut yang luas'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: Mina berenang melawan arus kecil di dekat bebatuan, di tepi.' },
        { m: I, l: 2, q: 'Mengapa Mina mampu bertahan saat banjir kecil?', o: ['Karena siripnya sudah kuat setelah berlatih', 'Karena ia berenang di tengah sungai', 'Karena ibunya menggendongnya', 'Karena banjirnya tidak deras'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'detail-tertukar'], b: 'Latihan setiap hari membuat siripnya kuat, sehingga ia bisa bertahan.' },
        { m: I, l: 3, q: 'Kata <b>iri</b> pada paragraf pertama menunjukkan bahwa Mina ...', o: ['ingin memiliki kemampuan seperti ikan besar', 'takut kepada ikan besar', 'marah kepada ibunya', 'tidak suka berenang'], k: 0, s: [null, 'makna-harfiah', 'luar-teks', 'makna-harfiah'], b: 'Mina iri lalu berkata ingin berenang di sana seperti ikan-ikan besar.' },
        { m: E, l: 2, q: 'Sikap Mina terhadap nasihat ibunya adalah ...', o: ['menurut walaupun kadang bosan', 'membantah dan pergi ke tengah sungai', 'tidak peduli', 'mengadu kepada ikan besar'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Teks menyebut Mina menurut, meskipun kadang bosan.' },
        { m: E, l: 3, q: 'Amanat cerita tersebut adalah ...', o: ['Kemampuan didapat dari latihan yang tekun, dan bisa dipakai untuk menolong', 'Ikan kecil tidak boleh berenang', 'Banjir selalu berbahaya', 'Jangan berteman dengan ikan besar'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Mina berlatih tekun sehingga kuat, lalu menolong ikan lain.' }
      ]
    },
    {
      id: 't15', jenis: 'informasi', judul: 'Batik, Warisan Budaya Indonesia',
      isi: [
        'Batik adalah kain bergambar yang dibuat dengan cara menorehkan malam, yaitu lilin panas, pada kain. Malam dipanaskan sampai cair agar mudah dioleskan. Bagian kain yang tertutup malam tidak terkena pewarna. Setelah diwarnai, malam dilunturkan sehingga muncul motif. Proses ini bisa diulang beberapa kali untuk mendapatkan banyak warna.',
        'Alat untuk menorehkan malam disebut canting. Batik yang dibuat dengan canting disebut batik tulis. Setiap garisnya digambar dengan tangan. Ada juga batik cap yang dibuat dengan cetakan tembaga. Cetakan itu dicelupkan ke malam cair, lalu ditekan ke kain. Batik tulis biasanya memerlukan waktu lebih lama, bahkan bisa berminggu-minggu untuk satu kain.',
        'Setiap daerah memiliki motif khas, seperti mega mendung dari Cirebon dan parang dari Yogyakarta serta Surakarta. Motif mega mendung berbentuk awan yang bergulung-gulung. Pada 2 Oktober 2009, UNESCO menetapkan batik Indonesia sebagai Warisan Budaya Takbenda. Sejak itu, tanggal 2 Oktober diperingati sebagai Hari Batik Nasional. Pada hari itu, banyak orang memakai baju batik ke sekolah dan kantor.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa nama alat untuk menorehkan malam pada kain?', o: ['Canting', 'Cap tembaga', 'Kuas', 'Pewarna'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'detail-tertukar'], b: 'Paragraf kedua: alat untuk menorehkan malam disebut canting.' },
        { m: T, l: 2, q: 'Motif mega mendung berasal dari ...', o: ['Cirebon', 'Yogyakarta', 'Surakarta', 'Pekalongan'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf ketiga: mega mendung dari Cirebon. Parang dari Yogyakarta dan Surakarta.' },
        { m: I, l: 2, q: 'Mengapa bagian kain yang tertutup malam tidak berwarna?', o: ['Karena malam menghalangi pewarna masuk ke kain', 'Karena kain itu dicuci berkali-kali', 'Karena canting menyerap warna', 'Karena warnanya dijemur di matahari'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'luar-teks'], b: 'Bagian yang tertutup malam tidak terkena pewarna.' },
        { m: I, l: 3, q: 'Berdasarkan teks, mengapa harga batik tulis biasanya lebih mahal daripada batik cap?', o: ['Karena pembuatannya memerlukan waktu lebih lama', 'Karena batik tulis memakai tembaga', 'Karena batik tulis tidak memakai malam', 'Karena batik tulis hanya ada di Cirebon'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'simpulan-lompat'], b: 'Teks menyebut batik tulis memerlukan waktu lebih lama, bahkan berminggu-minggu. Pekerjaan yang lebih lama membuatnya lebih mahal.' },
        { m: E, l: 2, t: 'bs', q: 'Tentukan apakah setiap pernyataan berikut <b>sesuai</b> dengan isi teks.', p: [['Hari Batik Nasional diperingati setiap 2 Oktober.', true, 'detail-tertukar'], ['Batik cap dibuat dengan canting.', false, 'detail-tertukar'], ['Malam adalah lilin panas.', true, 'detail-tertukar'], ['Motif parang berasal dari Cirebon.', false, 'detail-tertukar']], b: 'Batik cap dibuat dengan cetakan tembaga. Motif parang dari Yogyakarta dan Surakarta.' }
      ]
    }
  ];

  // Soal Bahasa Indonesia tambahan yang dibuat acak: fakta atau opini, dan makna kata
  var FAKTA = ['Pasar itu buka setiap hari mulai pukul 06.00.', 'Indonesia memiliki lebih dari 17.000 pulau.', 'Upacara bendera diadakan setiap hari Senin di sekolah kami.', 'Air mendidih pada suhu 100 °C di permukaan laut.', 'Perpustakaan sekolah memiliki 1.200 buku cerita.', 'Bandung adalah ibu kota Provinsi Jawa Barat.', 'Lomba lari diikuti oleh 24 murid.', 'Kucing termasuk hewan mamalia.', 'Hari Kemerdekaan Indonesia diperingati setiap 17 Agustus.', 'Toko itu menjual sepatu ukuran 30 sampai 40.'];
  var OPINI = ['Menurut saya, nasi goreng adalah makanan paling enak.', 'Pemandangan di pantai itu sangat indah.', 'Sebaiknya semua murid membawa bekal dari rumah.', 'Film itu pasti disukai semua anak.', 'Matematika adalah pelajaran yang paling menyenangkan.', 'Sepertinya besok akan menjadi hari yang menyenangkan.', 'Lagu itu terdengar sangat merdu.', 'Kota ini adalah tempat terbaik untuk berlibur.', 'Seharusnya jam istirahat dibuat lebih lama.', 'Buku cerita itu terlalu tebal untuk anak kelas 6.'];
  var KATA = [
    ['Petani itu sangat <b>gigih</b> merawat sawahnya meskipun hujan jarang turun.', 'tekun dan pantang menyerah', ['mudah marah', 'cepat lelah', 'kaya raya']],
    ['Hasil panen tahun ini <b>melimpah</b> sehingga lumbung penuh.', 'sangat banyak', ['sangat sedikit', 'rusak semua', 'dijual murah']],
    ['Ia <b>bergegas</b> ke sekolah karena takut terlambat.', 'cepat-cepat', ['berjalan santai', 'berhenti sejenak', 'tertidur']],
    ['Wajah adik tampak <b>muram</b> setelah mainannya rusak.', 'sedih', ['gembira', 'bersih', 'merah']],
    ['Para relawan <b>sigap</b> membantu korban banjir.', 'cekatan dan siap bertindak', ['lambat dan ragu', 'takut dan cemas', 'lelah dan lapar']],
    ['Kakek menceritakan kisah itu dengan suara <b>lirih</b>.', 'pelan', ['keras', 'serak', 'cepat']],
    ['Air sungai itu sangat <b>jernih</b> sampai batu di dasarnya terlihat.', 'bening', ['keruh', 'dalam', 'dingin']],
    ['Penjual itu <b>jujur</b>, ia mengembalikan uang kembalian yang lebih.', 'tidak berbohong', ['pelit', 'pemalu', 'cerdik']],
    ['Kami <b>bermusyawarah</b> untuk memilih ketua kelas.', 'berunding bersama', ['bertengkar', 'bermain', 'berlomba']],
    ['Rumah itu sudah <b>usang</b> karena dibangun puluhan tahun lalu.', 'tua dan lapuk', ['baru dan megah', 'kecil dan sempit', 'bersih dan rapi']]
  ];
  function biFaktaOpini(r, lv) {
    var U = TKA.util, cariOpini = r() < 0.5;
    var benar = U.pick(r, cariOpini ? OPINI : FAKTA), salah = U.shuffle(r, cariOpini ? FAKTA : OPINI).slice(0, 3);
    return U.mk(r, {
      mapel: 'bi', materi: 'evaluasi', level: lv, gen: 'biFaktaOpini',
      teks: 'Manakah kalimat yang merupakan <b>' + (cariOpini ? 'opini' : 'fakta') + '</b>?', benar: benar,
      salah: salah.map(function (s) { return [s, 'fakta-opini']; }),
      bahas: cariOpini ? 'Opini berisi pendapat yang tidak bisa dibuktikan, sering memakai kata seperti "menurut saya", "paling", "sebaiknya", "indah". Jawabannya: "' + benar + '"' : 'Fakta dapat dibuktikan kebenarannya, misalnya dengan data, tanggal, atau jumlah. Jawabannya: "' + benar + '"'
    });
  }
  function biMaknaKata(r, lv) {
    var U = TKA.util, k = U.pick(r, KATA);
    return U.mk(r, {
      mapel: 'bi', materi: 'inferensial', level: lv, gen: 'biMaknaKata',
      teks: k[0] + '<br>Makna kata yang dicetak tebal adalah ...', benar: k[1],
      salah: k[2].map(function (s) { return [s, 'makna-harfiah']; }),
      bahas: 'Lihat petunjuk di kalimatnya. Makna yang paling sesuai: ' + k[1] + '.'
    });
  }
  TKA.GEN_BI = { evaluasi: [biFaktaOpini], inferensial: [biMaknaKata] };

  // Ubah format ringkas menjadi soal lengkap
  var CACHE = null;
  // urutan pilihan diacak tetap per soal, supaya kunci tidak selalu di pilihan pertama
  function hashId(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  TKA.semuaSoalBI = function () {
    if (CACHE) return CACHE;
    CACHE = [];
    TKA.BACAAN.forEach(function (bc) {
      bc.soal.forEach(function (s, i) {
        var it = { id: bc.id + '-' + (i + 1), mapel: 'bi', materi: s.m, level: s.l, teks: s.q, bahas: s.b, bacaan: bc.id };
        if (bc.sim) it.sim = true;
        if (s.t === 'bs') { it.tipe = 'bs'; it.pernyataan = s.p.map(function (p) { return { t: p[0], ok: p[1], lab: p[2] }; }); }
        else if (s.t === 'pgk') { it.tipe = 'pgk'; it.opsi = s.o.map(function (o, j) { return { t: o, ok: s.k.indexOf(j) >= 0, lab: s.s[j] }; }); }
        else { it.tipe = 'pg'; it.opsi = s.o.map(function (o, j) { return { t: o, ok: j === s.k, lab: s.s[j] }; }); }
        if (it.opsi) it.opsi = TKA.util.shuffle(TKA.util.rng(hashId(it.id)), it.opsi);
        CACHE.push(it);
      });
    });
    return CACHE;
  };
  TKA.bacaan = function (id) { for (var i = 0; i < TKA.BACAAN.length; i++) if (TKA.BACAAN[i].id === id) return TKA.BACAAN[i]; return null; };
})(typeof window !== 'undefined' ? window : globalThis);
