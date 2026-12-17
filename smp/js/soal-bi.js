/* Dokter TKA SMP - bank soal Bahasa Indonesia (membaca teks informasi dan fiksi tingkat SMP).
   Format soal ringkas: m = materi, l = level, q = pertanyaan, o = pilihan, k = kunci,
   s = label pola kesalahan untuk tiap pilihan salah, b = pembahasan.
   t:'pgk' = pilih semua yang benar (k berisi daftar), t:'bs' = benar/salah (p = pernyataan).
   t01-t03 dipakai tes diagnosa. Teks lain ada di soal-bi2.js. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var T = 'tekstual', I = 'inferensial', E = 'evaluasi';
  function tabel(kepala, baris) {
    return '<table class="tb"><tr>' + kepala.map(function (k) { return '<th>' + k + '</th>'; }).join('') + '</tr>' +
      baris.map(function (b) { return '<tr>' + b.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }
  function puisi(bait) { return '<div class="puisi">' + bait.map(function (b) { return '<p>' + b.join('<br>') + '</p>'; }).join('') + '</div>'; }
  TKA.biUtil = { tabel: tabel, puisi: puisi };
  var BS = 'Tentukan apakah setiap pernyataan berikut <b>sesuai</b> dengan isi teks.';

  TKA.BACAAN = [
    {
      id: 't01', jenis: 'informasi', judul: 'Mikroplastik, Sampah yang Tak Terlihat',
      isi: [
        'Plastik dikenal sebagai bahan yang murah, ringan, dan tahan lama. Sayangnya, sifat tahan lama itu justru menjadi masalah. Masalah muncul ketika plastik dibuang sembarangan. Sebuah kantong plastik dapat bertahan puluhan hingga ratusan tahun di alam. Selama itu, plastik tidak benar-benar hilang. Sinar matahari memanaskannya. Ombak menggesek dan membenturkannya. Suhu juga berubah setiap hari. Semua itu memecah plastik menjadi kepingan yang makin lama makin kecil.',
        'Kepingan plastik yang ukurannya kurang dari lima milimeter disebut mikroplastik. Ukurannya kira-kira sebesar butir beras. Ada juga yang lebih kecil lagi. Mikroplastik dapat berasal dari sampah plastik yang hancur. Mikroplastik juga dapat berasal dari serat pakaian sintetis. Serat itu terlepas saat pakaian dicuci. Karena sangat kecil, mikroplastik mudah terbawa air. Dari selokan, ia masuk ke sungai. Dari sungai, ia terbawa hingga ke laut.',
        'Di laut, mikroplastik sering dikira makanan. Plankton, kerang, dan ikan kecil menelannya. Hewan-hewan itu kemudian dimakan oleh hewan yang lebih besar. Dengan cara ini, mikroplastik berpindah dari satu makhluk ke makhluk lain. Perpindahan itu terjadi dalam rantai makanan. Para peneliti telah menemukan mikroplastik dalam garam laut. Mereka juga menemukannya pada beberapa jenis ikan di pasar. Dampaknya bagi kesehatan manusia masih terus diteliti.',
        'Mikroplastik yang sudah tersebar di laut sangat sulit dikumpulkan kembali. Ukurannya terlalu kecil untuk disaring. Oleh karena itu, cara paling masuk akal adalah mencegahnya sejak awal. Kita dapat mengurangi pemakaian plastik sekali pakai. Kita dapat membawa botol minum sendiri. Kita juga dapat membawa tas belanja dari rumah. Selain itu, sampah perlu dipilah agar plastik dapat didaur ulang.'
      ],
      soal: [
        { m: T, l: 1, q: 'Berdasarkan teks, mikroplastik adalah ...', o: ['kepingan plastik berukuran kurang dari lima milimeter', 'plastik yang dapat terurai dalam waktu singkat', 'serat pakaian yang terbuat dari kapas', 'sampah plastik berukuran besar di pantai'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf kedua menyebut mikroplastik sebagai kepingan plastik yang ukurannya kurang dari lima milimeter.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> sumber mikroplastik yang disebutkan dalam teks.', o: ['Sampah plastik yang hancur', 'Serat pakaian sintetis yang terlepas saat dicuci', 'Pasir pantai yang terkikis ombak', 'Garam laut yang diolah di pabrik'], k: [0, 1], s: [null, null, 'luar-teks', 'detail-tertukar'], b: 'Teks menyebut dua sumber: sampah plastik yang hancur dan serat pakaian sintetis. Garam laut disebut sebagai tempat ditemukannya mikroplastik, bukan sumbernya.' },
        { m: I, l: 2, q: 'Bagaimana mikroplastik dapat sampai ke tubuh ikan yang lebih besar?', o: ['Ikan besar memakan hewan kecil yang sudah menelan mikroplastik', 'Ikan besar sengaja mencari sampah plastik di dasar laut', 'Mikroplastik masuk melalui kulit ikan saat berenang', 'Nelayan memberi makan ikan dengan sisa plastik'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf ketiga menjelaskan rantai makanan: hewan kecil menelan mikroplastik, lalu dimakan hewan yang lebih besar.' },
        { m: I, l: 3, q: 'Simpulan yang paling tepat berdasarkan paragraf terakhir adalah ...', o: ['Mencegah plastik masuk ke alam lebih efektif daripada membersihkan mikroplastik di laut', 'Mikroplastik di laut dapat dengan mudah dikumpulkan kembali', 'Semua jenis plastik sebaiknya dilarang oleh pemerintah', 'Daur ulang adalah satu-satunya cara mengatasi sampah plastik'], k: 0, s: [null, 'detail-tertukar', 'simpulan-lompat', 'simpulan-lompat'], b: 'Teks menyebut mikroplastik sulit dikumpulkan, sehingga cara paling masuk akal adalah mencegah sejak awal. Larangan total dan "satu-satunya cara" tidak disebutkan.' },
        { m: E, l: 2, t: 'bs', q: BS, p: [['Kantong plastik dapat bertahan puluhan hingga ratusan tahun di alam.', true, 'detail-tertukar'], ['Mikroplastik sudah terbukti menyebabkan penyakit berat pada manusia.', false, 'simpulan-lompat'], ['Mikroplastik pernah ditemukan dalam garam laut.', true, 'detail-tertukar'], ['Plastik hilang sepenuhnya setelah terkena sinar matahari.', false, 'detail-tertukar']], b: 'Teks menyebut dampak bagi kesehatan manusia masih diteliti, jadi belum terbukti. Plastik tidak hilang, tetapi pecah menjadi kepingan kecil.' }
      ]
    },
    {
      id: 't02', jenis: 'fiksi', judul: 'Panggung yang Tertunda',
      isi: [
        'Aula sekolah sudah penuh ketika nama Laras dipanggil. Ia melangkah ke panggung dengan map biru di tangan. Langkahnya pelan dan hati-hati. Lampu sorot terasa panas di wajahnya. Ratusan pasang mata menatapnya. Dari barisan kursi depan, Bu Wening mengangguk pelan. Laras menarik napas panjang. Tiba-tiba ingatannya terbang ke kejadian enam bulan lalu.',
        'Waktu itu, Laras dan Dinda seharusnya maju bersama. Mereka akan tampil dalam lomba pidato antarkelas. Mereka berlatih setiap sore di teras rumah Dinda. Dinda mencatat semua saran dari Bu Wening. Laras menghafal naskah sampai larut malam. Namun, dua hari sebelum lomba, Laras jatuh dari sepeda. Kakinya terkilir dan bengkak. Dinda tampil sendirian dan kalah. Sejak itu Dinda jarang menyapanya. Laras mengira sahabatnya kecewa kepadanya. Ia pun memilih diam dan menjauh.',
        'Seminggu yang lalu, Bu Wening mengumumkan lomba pidato tingkat kabupaten. Laras ragu mendaftar. Ia takut kegagalan dulu terulang. Formulir pendaftaran hanya ia simpan di laci. Sore itu, sebuah pesan masuk ke ponselnya. "Kamu harus daftar. Aku sudah menyiapkan catatan latihan kita yang dulu," tulis Dinda. Laras membaca pesan itu berulang-ulang. Malamnya mereka bertelepon cukup lama. Ternyata, selama ini Dinda menjauh karena merasa bersalah. Dinda merasa sudah tampil tanpa menunggu Laras sembuh.',
        'Kini Laras berdiri di panggung. Tangannya masih sedikit gemetar. Ia membuka map birunya. Di halaman pertama ada tulisan tangan Dinda: "Bicara pelan, tatap penonton, dan tersenyum." Laras melirik ke barisan belakang. Dinda duduk di sana sambil mengacungkan jempol. Laras tersenyum. Lalu ia mulai berbicara dengan suara yang mantap.'
      ],
      soal: [
        { m: T, l: 1, q: 'Mengapa Laras tidak ikut tampil dalam lomba pidato antarkelas enam bulan lalu?', o: ['Kakinya terkilir karena jatuh dari sepeda', 'Ia bertengkar dengan Dinda', 'Ia lupa naskah pidatonya', 'Bu Wening tidak mengizinkannya'], k: 0, s: [null, 'sebab-akibat', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: dua hari sebelum lomba, Laras jatuh dari sepeda dan kakinya terkilir.' },
        { m: I, l: 2, q: 'Alur cerita tersebut adalah alur campuran. Bagian yang menunjukkan kilas balik (peristiwa masa lalu) adalah ...', o: ['Paragraf kedua', 'Paragraf pertama', 'Paragraf ketiga bagian akhir', 'Paragraf keempat'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf pertama berakhir dengan "ingatannya terbang ke kejadian enam bulan lalu", lalu paragraf kedua menceritakan peristiwa masa lalu itu.' },
        { m: I, l: 3, q: 'Apa penyebab sebenarnya Dinda menjauhi Laras?', o: ['Dinda merasa bersalah karena tampil tanpa menunggu Laras sembuh', 'Dinda kecewa karena Laras tidak ikut lomba', 'Dinda marah karena kalah dalam lomba', 'Dinda sibuk berlatih untuk lomba kabupaten'], k: 0, s: [null, 'watak-salah', 'simpulan-lompat', 'luar-teks'], b: 'Paragraf ketiga mengungkap bahwa Dinda menjauh karena merasa bersalah. Dugaan Laras bahwa Dinda kecewa ternyata keliru.' },
        { m: I, l: 2, q: 'Sudut pandang yang digunakan dalam cerita tersebut adalah ...', o: ['Orang ketiga, pengarang menceritakan tokoh dengan nama dan kata "ia"', 'Orang pertama pelaku utama, memakai kata "aku"', 'Orang pertama pelaku sampingan', 'Orang kedua, memakai kata "kamu"'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Tokoh disebut dengan nama Laras dan kata "ia". Kata "aku" dan "kamu" hanya muncul dalam dialog atau pesan.' },
        { m: E, l: 3, q: 'Pesan yang paling sesuai dengan cerita tersebut adalah ...', o: ['Kesalahpahaman sebaiknya diselesaikan dengan berbicara terbuka', 'Lomba pidato harus diikuti berdua', 'Kita harus selalu menang dalam setiap lomba', 'Jangan bersepeda menjelang lomba'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Laras dan Dinda saling menjauh karena salah sangka. Hubungan mereka pulih setelah Dinda menyampaikan perasaannya. Pilihan lain hanya menyentuh detail cerita.' }
      ]
    },
    {
      id: 't03', jenis: 'informasi', judul: 'Survei Kebiasaan Membaca Siswa',
      isi: [
        'OSIS sebuah SMP melakukan survei tentang kebiasaan membaca. Sebanyak 200 siswa dari kelas 7 sampai kelas 9 mengisi angket. Angket dibagikan pada jam wali kelas. Siswa menjawab dua pertanyaan. Pertanyaan pertama tentang lama membaca setiap hari. Yang dihitung hanya membaca di luar jam pelajaran. Pertanyaan kedua tentang bacaan yang paling sering dibaca. Hasilnya disajikan pada tabel berikut.',
        tabel(['Lama membaca per hari', 'Kelas 7', 'Kelas 8', 'Kelas 9', 'Jumlah'], [['Kurang dari 15 menit', '20', '28', '34', '82'], ['15 sampai 30 menit', '30', '24', '20', '74'], ['Lebih dari 30 menit', '18', '14', '12', '44'], ['Jumlah', '68', '66', '66', '200']]),
        'Bacaan yang paling sering dibaca adalah komik dan cerita daring. Jumlahnya mencapai 45%. Urutan kedua adalah berita dan artikel di media sosial, yaitu 30%. Novel dibaca oleh 15% siswa. Buku pengetahuan berada di urutan terakhir dengan 10%. Sebagian besar siswa mengaku lebih banyak membaca melalui ponsel. Hanya sedikit yang lebih sering membaca buku cetak. Banyak siswa juga jarang meminjam buku di perpustakaan.',
        'Ketua OSIS menilai hasil ini cukup mengkhawatirkan. Menurutnya, makin tinggi kelas, makin banyak siswa yang membaca kurang dari 15 menit sehari. Ia menduga siswa kelas 9 sibuk dengan les dan tugas. Ia lalu mengusulkan program "Lima Belas Menit Membaca". Program itu dilakukan sebelum pelajaran pertama dimulai. Setiap siswa boleh memilih bacaannya sendiri. Bacaan boleh berupa buku cetak atau bacaan di ponsel. Usulan itu akan dibahas bersama kepala sekolah bulan depan. OSIS berharap usulan itu disetujui. Dengan begitu, kebiasaan membaca siswa dapat tumbuh sedikit demi sedikit.'
      ],
      soal: [
        { m: T, l: 1, q: 'Berapa jumlah siswa yang membaca lebih dari 30 menit per hari?', o: ['44 siswa', '74 siswa', '82 siswa', '12 siswa'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Lihat baris "Lebih dari 30 menit" pada kolom Jumlah: 44 siswa.' },
        { m: T, l: 2, q: 'Kelas yang paling banyak memiliki siswa dengan waktu membaca kurang dari 15 menit adalah ...', o: ['Kelas 9', 'Kelas 8', 'Kelas 7', 'Kelas 7 dan kelas 8 sama banyak'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Baris "Kurang dari 15 menit": kelas 7 = 20, kelas 8 = 28, kelas 9 = 34. Kelas 9 paling banyak.' },
        { m: I, l: 2, q: 'Pendapat ketua OSIS bahwa "makin tinggi kelas, makin banyak siswa yang membaca kurang dari 15 menit sehari" ...', o: ['didukung oleh data pada tabel', 'bertentangan dengan data pada tabel', 'tidak dapat diperiksa karena tabel tidak memuat data per kelas', 'hanya benar untuk kelas 7'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'detail-tertukar'], b: 'Angkanya naik dari 20 (kelas 7) ke 28 (kelas 8) ke 34 (kelas 9). Jadi pendapat itu sesuai data.' },
        { m: E, l: 2, q: 'Kalimat berikut yang merupakan <b>opini</b> adalah ...', o: ['Ketua OSIS menilai hasil ini cukup mengkhawatirkan.', 'Sebanyak 200 siswa dari kelas 7 sampai kelas 9 mengisi angket.', 'Novel dibaca oleh 15% siswa.', 'Usulan itu akan dibahas bersama kepala sekolah bulan depan.'], k: 0, s: [null, 'fakta-opini', 'fakta-opini', 'fakta-opini'], b: 'Kata "menilai" dan "mengkhawatirkan" menunjukkan pendapat. Pilihan lain dapat dibuktikan dengan data atau jadwal.' },
        { m: E, l: 3, q: 'Manakah usul tambahan yang paling relevan dengan hasil survei tersebut?', o: ['Menyediakan bacaan digital yang bermutu karena siswa lebih banyak membaca lewat ponsel', 'Melarang siswa membawa ponsel ke rumah', 'Menambah jam pelajaran olahraga', 'Mengurangi jumlah buku di perpustakaan'], k: 0, s: [null, 'relevansi', 'relevansi', 'relevansi'], b: 'Survei menunjukkan siswa banyak membaca melalui ponsel. Menyediakan bacaan digital bermutu memanfaatkan kebiasaan itu untuk menambah minat baca.' }
      ]
    },
    {
      id: 't04', jenis: 'fiksi', judul: 'Surat yang Tak Pernah Sampai',
      isi: [
        'Surabaya, November 1945. Asap hitam membubung dari arah pelabuhan. Suara tembakan terdengar dari kejauhan. Karim, anak penjual koran berusia empat belas tahun, berlari menyusuri gang sempit. Ia mendekap sepucuk surat di dadanya. Pak Darmo, guru mengajinya, menitipkan surat itu pagi tadi. "Antarkan ke pos palang merah di dekat jembatan. Jangan berhenti di mana pun," pesannya. Karim mengangguk tanpa banyak bertanya.',
        'Di ujung gang, Karim melihat seorang nenek. Nenek itu terduduk di depan rumah yang setengah runtuh. Kakinya berdarah. Ia merintih pelan. Karim berhenti sejenak. Ia teringat pesan Pak Darmo. Jangan berhenti di mana pun. Namun, ia juga tidak tega meninggalkan nenek itu. Karim merobek ujung sarungnya. Dengan sobekan sarung itu, ia membalut luka sang nenek. Lalu ia memapahnya pelan-pelan menuju jembatan.',
        'Perjalanan terasa sangat lama. Setibanya di pos, seorang perawat menyambut mereka. Karim menyerahkan surat itu dengan napas terengah. Perawat itu membacanya. Lalu ia tersenyum tipis. "Surat ini meminta kami mengirim tandu ke gang tempatmu datang. Ada orang terluka di sana," katanya. Ia memandang nenek di samping Karim. "Sepertinya kamu sudah membawanya sendiri." Dua orang petugas segera membawa nenek itu ke dalam.',
        'Karim terdiam. Ia duduk di tangga pos sambil mengatur napas. Ia tidak pernah tahu isi surat itu. Ia juga tidak tahu siapa nama nenek itu. Yang ia tahu, hari itu ia memilih untuk berhenti, dan pilihan itu ternyata tidak salah.'
      ],
      soal: [
        { m: T, l: 1, q: 'Siapa yang menitipkan surat kepada Karim?', o: ['Pak Darmo, guru mengajinya', 'Seorang perawat palang merah', 'Nenek yang terluka', 'Ayah Karim'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf pertama: Pak Darmo, guru mengajinya, menitipkan surat itu.' },
        { m: I, l: 2, q: 'Konflik batin yang dialami Karim di ujung gang adalah ...', o: ['Memilih antara menaati pesan untuk tidak berhenti atau menolong nenek yang terluka', 'Takut dimarahi Pak Darmo karena terlambat', 'Bingung mencari jalan menuju jembatan', 'Ingin membaca isi surat yang dibawanya'], k: 0, s: [null, 'watak-salah', 'luar-teks', 'luar-teks'], b: 'Karim teringat pesan "jangan berhenti", tetapi juga tidak tega meninggalkan nenek itu. Itulah pertentangan dalam dirinya.' },
        { m: I, l: 2, q: 'Watak Karim yang paling tampak dalam cerita adalah ...', o: ['Peduli dan berani mengambil keputusan', 'Penakut dan mudah menyerah', 'Ceroboh dan tidak bertanggung jawab', 'Pendiam dan tidak peduli'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Karim berhenti untuk menolong nenek di tengah suasana berbahaya, lalu tetap mengantarkan surat. Ia peduli dan berani.' },
        { m: I, l: 3, q: 'Makna kalimat "pilihan itu ternyata tidak salah" adalah ...', o: ['Menolong nenek justru sesuai dengan maksud surat yang dibawanya', 'Karim seharusnya tidak berhenti di jalan', 'Surat itu sampai terlambat sehingga sia-sia', 'Perawat marah karena Karim membawa orang lain'], k: 0, s: [null, 'makna-harfiah', 'simpulan-lompat', 'luar-teks'], b: 'Surat itu meminta tandu untuk orang terluka di gang. Karim sudah membawa orang terluka itu, jadi pilihannya sejalan dengan tujuan surat.' },
        { m: E, l: 3, q: 'Latar cerita yang menunjukkan bahwa teks ini termasuk cerita berlatar sejarah adalah ...', o: ['Surabaya, November 1945, dengan suasana pertempuran', 'Gang sempit di sebuah kota', 'Pos palang merah di dekat jembatan', 'Rumah yang setengah runtuh'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Waktu dan tempat "Surabaya, November 1945" merujuk pada peristiwa sejarah pertempuran di Surabaya. Latar lain bisa terjadi kapan saja.' }
      ]
    },
    {
      id: 't05', jenis: 'informasi', judul: 'Mengapa Gempa Bumi Terjadi?',
      isi: [
        'Lapisan terluar bumi tidak utuh seperti kulit jeruk. Lapisan itu terpecah menjadi bongkahan-bongkahan besar. Bongkahan besar itu disebut lempeng. Lempeng-lempeng tersebut terus bergerak sangat lambat. Geraknya hanya beberapa sentimeter setiap tahun. Kecepatannya kira-kira secepat pertumbuhan kuku manusia. Karena sangat lambat, gerakan itu tidak dapat kita rasakan.',
        'Di tempat dua lempeng bertemu, gerakan itu sering tertahan. Penyebabnya, batuan di sana saling mengunci. Lempeng terus mendorong, tetapi batuan tidak bergeser. Tekanan pun menumpuk sedikit demi sedikit. Penumpukan itu bisa berlangsung selama bertahun-tahun. Suatu saat, batuan tidak lagi kuat menahan. Tekanan itu lalu dilepaskan secara tiba-tiba. Pelepasan energi inilah yang merambat sebagai getaran. Getaran itu kita rasakan sebagai gempa bumi.',
        'Indonesia termasuk negara yang sering mengalami gempa. Hal ini karena wilayah Indonesia berada di pertemuan tiga lempeng besar. Ketiganya adalah Lempeng Indo-Australia, Lempeng Eurasia, dan Lempeng Pasifik. Selain itu, Indonesia juga dilalui jalur gunung api. Jalur itu dikenal sebagai Cincin Api Pasifik. Letusan gunung api juga dapat menimbulkan getaran. Namun, gempa yang paling kuat biasanya berasal dari pergerakan lempeng.',
        'Gempa bumi belum dapat diramalkan waktunya secara tepat. Karena itu, yang paling penting adalah bersiap. Saat gempa terjadi di dalam ruangan, berlindunglah di bawah meja yang kokoh. Lindungi kepala dengan tangan atau tas. Jauhi kaca dan lemari tinggi. Jangan berlari saat lantai masih berguncang. Setelah guncangan berhenti, keluarlah dengan tenang. Pergilah menuju tempat terbuka yang jauh dari bangunan.'
      ],
      soal: [
        { m: T, l: 1, q: 'Menurut teks, Indonesia sering mengalami gempa karena ...', o: ['berada di pertemuan tiga lempeng besar', 'memiliki banyak pulau kecil', 'lempengnya tidak pernah bergerak', 'jauh dari Cincin Api Pasifik'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf ketiga: wilayah Indonesia berada di pertemuan tiga lempeng besar.' },
        { m: T, l: 2, q: 'Urutan proses terjadinya gempa yang sesuai dengan teks adalah ...', o: ['lempeng bergerak, batuan saling mengunci, tekanan menumpuk, energi dilepaskan tiba-tiba', 'energi dilepaskan, lempeng bergerak, tekanan menumpuk, batuan saling mengunci', 'tekanan menumpuk, lempeng terpecah, gunung meletus, tanah bergetar', 'batuan mencair, lempeng tenggelam, tekanan hilang, tanah bergetar'], k: 0, s: [null, 'ikhtisar-salah', 'ikhtisar-salah', 'luar-teks'], b: 'Paragraf pertama dan kedua menjelaskan urutan: lempeng bergerak, tertahan karena batuan mengunci, tekanan menumpuk, lalu dilepaskan tiba-tiba.' },
        { m: I, l: 2, q: 'Perbandingan "secepat pertumbuhan kuku manusia" digunakan penulis untuk menunjukkan bahwa ...', o: ['gerakan lempeng sangat lambat', 'lempeng bumi berbentuk seperti kuku', 'gerakan lempeng dapat dilihat mata', 'lempeng tumbuh setiap tahun'], k: 0, s: [null, 'makna-harfiah', 'simpulan-lompat', 'makna-harfiah'], b: 'Kuku tumbuh sangat pelan. Perbandingan itu membantu pembaca membayangkan betapa lambat gerakan lempeng.' },
        { m: I, l: 3, q: 'Ide pokok paragraf keempat adalah ...', o: ['Karena gempa belum dapat diramalkan, kita perlu bersiap menghadapinya', 'Berlindung di bawah meja saat gempa', 'Menjauhi kaca dan lemari tinggi', 'Keluar menuju tempat terbuka setelah guncangan'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'bukan-pokok'], b: 'Kalimat utama paragraf keempat ada di awal: gempa belum dapat diramalkan, jadi yang penting adalah bersiap. Kalimat lain adalah contoh cara bersiap.' },
        { m: E, l: 3, q: 'Tujuan utama penulis menyusun teks tersebut adalah ...', o: ['Menjelaskan proses terjadinya gempa dan cara menghadapinya', 'Membujuk pembaca pindah ke daerah yang aman dari gempa', 'Menceritakan pengalaman penulis saat terjadi gempa', 'Melaporkan jumlah korban gempa di Indonesia'], k: 0, s: [null, 'tujuan-teks', 'tujuan-teks', 'tujuan-teks'], b: 'Teks ini teks eksplanasi: menjelaskan sebab dan proses gempa, lalu menutup dengan cara bersiap. Tidak ada ajakan pindah, kisah pribadi, atau data korban.' }
      ]
    },
    {
      id: 't06', jenis: 'fiksi', judul: 'Puisi: Sawah di Ujung Senja',
      isi: [
        puisi([
          ['Matahari merunduk di balik bukit,', 'menumpahkan jingga di petak-petak sawah,', 'padi berbisik pada angin yang lewat,', 'tentang musim yang tak lagi ramah.'],
          ['Ayah pulang memanggul cangkul tua,', 'peluhnya asin menetes ke tanah retak,', 'langkahnya berat seperti batu kali,', 'namun senyumnya tetap tak beranjak.'],
          ['Esok, katanya, hujan akan datang,', 'biarlah benih menunggu sedikit lagi,', 'sebab tanah ini tak pernah ingkar', 'pada tangan yang setia merawat bumi.']
        ])
      ],
      soal: [
        { m: I, l: 2, q: 'Larik "padi berbisik pada angin yang lewat" menggunakan majas ...', o: ['personifikasi, karena padi digambarkan dapat berbisik seperti manusia', 'hiperbola, karena melebih-lebihkan suara padi', 'metafora, karena padi dibandingkan dengan angin', 'repetisi, karena kata padi diulang-ulang'], k: 0, s: [null, 'kias-harfiah', 'kias-harfiah', 'kias-harfiah'], b: 'Berbisik adalah perbuatan manusia. Benda atau tumbuhan yang diberi sifat manusia disebut personifikasi.' },
        { m: I, l: 2, q: 'Larik "peluhnya asin menetes ke tanah retak" terutama membangkitkan citraan ...', o: ['pengecapan dan penglihatan', 'pendengaran', 'penciuman', 'perabaan saja'], k: 0, s: [null, 'kias-harfiah', 'kias-harfiah', 'kias-harfiah'], b: 'Kata "asin" membangkitkan rasa di lidah (pengecapan), dan "menetes ke tanah retak" dapat dibayangkan oleh mata (penglihatan).' },
        { m: I, l: 3, q: 'Makna larik "tentang musim yang tak lagi ramah" adalah ...', o: ['Cuaca sedang sulit bagi petani, misalnya hujan tak kunjung turun', 'Musim panen sudah selesai dengan hasil melimpah', 'Para petani sedang bertengkar dengan tetangga', 'Angin bertiup sangat kencang setiap malam'], k: 0, s: [null, 'kias-harfiah', 'luar-teks', 'makna-harfiah'], b: 'Musim "tak ramah" berarti keadaan alam menyulitkan. Bukti lain: tanah retak dan benih masih menunggu hujan.' },
        { m: I, l: 3, q: 'Sikap ayah yang tergambar pada bait ketiga adalah ...', o: ['sabar dan tetap berharap', 'putus asa dan ingin berhenti bertani', 'marah kepada alam', 'tidak peduli pada sawahnya'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Ayah yakin hujan akan datang dan meminta benih menunggu. Ia sabar dan optimis bahwa tanah akan membalas kesetiaannya.' },
        { m: E, l: 3, q: 'Amanat puisi tersebut yang paling tepat adalah ...', o: ['Kerja keras dan kesabaran akan berbuah meskipun keadaan sedang sulit', 'Bertani adalah pekerjaan yang paling mudah', 'Sebaiknya kita tidak bekerja saat senja', 'Sawah harus diairi setiap hari'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Larik penutup "tanah ini tak pernah ingkar pada tangan yang setia merawat bumi" menegaskan bahwa kesetiaan dan kerja keras akan membuahkan hasil.' }
      ]
    },
    {
      id: 't07', jenis: 'informasi', judul: 'Minyak Jelantah Jadi Sabun',
      isi: [
        'Lima siswa SMP di Kabupaten Sukamaju berhasil membuat sabun cuci. Bahannya adalah minyak goreng bekas atau minyak jelantah. Karya mereka meraih juara pertama Lomba Inovasi Lingkungan tingkat provinsi. Hasil lomba diumumkan pada Sabtu (12/10). Kelima siswa itu duduk di kelas 8 dan kelas 9.',
        'Ide itu berawal dari kantin sekolah. "Setiap minggu ada sekitar lima liter minyak bekas yang biasanya dibuang ke selokan," kata Rafi, ketua tim. Minyak yang dibuang ke saluran air berbahaya bagi lingkungan. Minyak dapat menyumbat pipa. Minyak juga mencemari sungai. Di sungai, minyak membentuk lapisan di permukaan air. Lapisan itu menghalangi udara masuk ke dalam air.',
        'Para siswa bekerja bersama guru IPA mereka. Mula-mula, minyak jelantah disaring dengan arang. Penyaringan itu mengurangi bau dan kotoran. Minyak itu kemudian dicampur dengan larutan soda api. Campuran diaduk terus hingga mengental. Adonan lalu dituang ke cetakan. Sabun didiamkan selama empat minggu sebelum aman dipakai. Karena soda api bersifat keras, seluruh proses dilakukan di laboratorium dengan sarung tangan dan kacamata pelindung. Siswa tidak boleh membuatnya tanpa pengawasan guru.',
        'Kini sabun buatan siswa dipakai untuk mencuci peralatan kantin. Sebagian lagi dijual kepada orang tua siswa. Harganya Rp5.000 per batang. Uang hasil penjualan dipakai untuk membeli bahan berikutnya. "Kami berharap sekolah lain meniru cara ini. Rasanya bangga bisa mengubah sampah menjadi barang berguna," ujar Rafi. Kepala sekolah juga mendukung kegiatan itu. Ia ingin kegiatan ini dilanjutkan oleh adik kelas mereka.'
      ],
      soal: [
        { m: T, l: 1, q: 'Berapa lama sabun harus didiamkan sebelum aman dipakai?', o: ['Empat minggu', 'Satu minggu', 'Lima hari', 'Dua belas hari'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf ketiga: adonan didiamkan selama empat minggu sebelum aman dipakai.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> informasi yang <b>sesuai</b> dengan teks berita tersebut.', o: ['Minyak jelantah disaring dengan arang', 'Proses pembuatan dilakukan di laboratorium', 'Sabun dijual Rp5.000 per batang', 'Sabun dijual ke seluruh toko di provinsi', 'Ide berasal dari dapur rumah Rafi'], k: [0, 1, 2], s: [null, null, null, 'simpulan-lompat', 'detail-tertukar'], b: 'Sabun hanya dijual kepada orang tua siswa, dan ide berawal dari kantin sekolah, bukan dari rumah Rafi.' },
        { m: I, l: 2, q: 'Mengapa proses pembuatan sabun harus memakai sarung tangan dan kacamata pelindung?', o: ['Karena soda api bersifat keras dan berbahaya bagi kulit dan mata', 'Karena minyak jelantah berbau tidak sedap', 'Karena laboratorium sekolah wajib bersih', 'Karena sabun dijual kepada orang tua siswa'], k: 0, s: [null, 'sebab-akibat', 'luar-teks', 'sebab-akibat'], b: 'Teks menyebut "Karena soda api bersifat keras, seluruh proses dilakukan ... dengan sarung tangan dan kacamata pelindung".' },
        { m: E, l: 2, q: 'Kalimat berikut yang merupakan <b>opini</b> narasumber adalah ...', o: ['"Rasanya bangga bisa mengubah sampah menjadi barang berguna."', '"Setiap minggu ada sekitar lima liter minyak bekas."', 'Sabun dijual dengan harga Rp5.000 per batang.', 'Karya mereka meraih juara pertama tingkat provinsi.'], k: 0, s: [null, 'fakta-opini', 'fakta-opini', 'fakta-opini'], b: 'Perasaan bangga adalah pendapat pribadi. Pilihan lain berisi jumlah, harga, dan hasil lomba yang dapat dibuktikan.' },
        { m: E, l: 3, q: 'Masalah lain di sekolah yang dapat diatasi dengan cara berpikir seperti tim Rafi adalah ...', o: ['Sisa kertas fotokopi yang menumpuk dijadikan buku catatan daur ulang', 'Siswa yang sering terlambat diberi hukuman', 'Jam pelajaran ditambah agar nilai naik', 'Kantin ditutup agar tidak ada sampah'], k: 0, s: [null, 'relevansi', 'relevansi', 'relevansi'], b: 'Tim Rafi mengubah limbah menjadi barang berguna. Mengolah kertas bekas menjadi buku catatan memakai cara berpikir yang sama.' }
      ]
    },
    {
      id: 't08', jenis: 'fiksi', judul: 'Warung Bu Darmi',
      isi: [
        'Sejak minimarket berlampu terang berdiri di seberang jalan, warung Bu Darmi makin sepi. Pembeli lebih suka berbelanja di tempat yang sejuk dan terang. Rak-rak warung yang dulu sesak kini banyak yang kosong. Bu Darmi tetap membuka warung setiap pagi pukul lima. Ia menyapu teras lebih dulu. Lalu ia menata gorengan di etalase kaca yang mulai buram. Gorengan itu sering tersisa sampai sore.',
        'Ratih, cucunya yang duduk di kelas 9, sering membantunya sepulang sekolah. Ia menghitung uang dan mencatat barang yang habis. Suatu sore, Ratih mengusulkan sesuatu. "Nek, bagaimana kalau Nenek terima pesanan lewat ponsel? Teman-teman ibuku suka kue lapis buatan Nenek." Bu Darmi menggeleng. "Nenek tidak paham ponsel. Biar saja, rezeki sudah ada yang mengatur." Ratih diam, tetapi pikirannya terus bekerja.',
        'Ratih tidak menyerah. Diam-diam ia memotret kue lapis neneknya. Foto itu ia kirimkan ke grup orang tua di sekolahnya. Dalam semalam, dua puluh pesanan masuk. Bu Darmi kaget. Lalu ia marah karena Ratih bertindak tanpa izin. "Kenapa tidak bertanya dulu?" katanya. Ratih menunduk dan meminta maaf. Namun, melihat daftar pesanan itu, matanya berkaca-kaca. Sudah lama ia tidak merasa dibutuhkan.',
        'Malam itu, untuk pertama kalinya Bu Darmi meminta Ratih mengajarinya membaca pesan di ponsel. Mereka duduk berdua di bangku warung. Jari-jari Bu Darmi kaku dan sering salah sentuh. Beberapa kali layar ponsel malah tertutup. Ratih tertawa kecil, dan neneknya ikut tertawa. Di dapur, adonan kue lapis sudah menunggu.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa penyebab warung Bu Darmi makin sepi?', o: ['Ada minimarket yang berdiri di seberang jalan', 'Bu Darmi jarang membuka warungnya', 'Harga gorengan Bu Darmi terlalu mahal', 'Ratih tidak membantu di warung'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'detail-tertukar'], b: 'Kalimat pertama: sejak minimarket berdiri di seberang jalan, warung Bu Darmi makin sepi.' },
        { m: I, l: 2, q: 'Perubahan sikap Bu Darmi dari awal hingga akhir cerita adalah ...', o: ['dari menolak teknologi menjadi mau belajar menggunakannya', 'dari ramah menjadi pemarah', 'dari rajin menjadi malas membuka warung', 'dari percaya diri menjadi putus asa'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Awalnya Bu Darmi menolak memakai ponsel. Di akhir cerita ia meminta Ratih mengajarinya. Tokoh yang wataknya berubah seperti ini disebut tokoh bulat.' },
        { m: I, l: 2, q: 'Kalimat "matanya berkaca-kaca" menunjukkan bahwa Bu Darmi ...', o: ['terharu', 'kelilipan debu', 'sangat marah', 'mengantuk'], k: 0, s: [null, 'kias-harfiah', 'watak-salah', 'makna-harfiah'], b: 'Mata berkaca-kaca adalah ungkapan untuk mata yang basah karena haru. Ia terharu karena merasa dibutuhkan lagi.' },
        { m: I, l: 3, q: 'Peristiwa yang paling mungkin terjadi setelah cerita berakhir adalah ...', o: ['Bu Darmi mulai menerima pesanan kue melalui ponsel dengan bantuan Ratih', 'Bu Darmi menutup warungnya selamanya', 'Ratih dilarang datang ke warung lagi', 'Bu Darmi membuka minimarket yang lebih besar'], k: 0, s: [null, 'prediksi-lompat', 'prediksi-lompat', 'prediksi-lompat'], b: 'Bu Darmi sudah mau belajar membaca pesan dan pesanan sudah masuk. Kelanjutan yang wajar adalah ia mulai menerima pesanan lewat ponsel.' },
        { m: E, l: 3, q: 'Menurut pembaca yang kritis, tindakan Ratih mengirim foto tanpa izin neneknya ...', o: ['bertujuan baik, tetapi tetap sebaiknya didahului meminta izin', 'sepenuhnya salah sehingga ceritanya berakhir buruk', 'tidak berpengaruh apa pun pada cerita', 'menunjukkan bahwa Ratih tidak menghormati neneknya sama sekali'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'simpulan-lompat'], b: 'Tindakan Ratih membawa hasil baik, tetapi Bu Darmi sempat marah karena tidak diajak bicara. Penilaian yang seimbang mengakui niat baik sekaligus pentingnya meminta izin.' }
      ]
    }
  ];

  // Soal Bahasa Indonesia tambahan yang dibuat acak: fakta atau opini, dan makna kata atau ungkapan
  var FAKTA = ['Candi Borobudur terletak di Kabupaten Magelang, Jawa Tengah.', 'Indonesia memiliki lebih dari 17.000 pulau.', 'Pada 2023, jumlah siswa sekolah itu mencapai 864 orang.', 'Air mendidih pada suhu 100 °C di permukaan laut.', 'Perpustakaan daerah buka setiap Senin sampai Sabtu pukul 08.00-16.00.', 'Bahasa Indonesia ditetapkan sebagai bahasa persatuan dalam Sumpah Pemuda 1928.', 'Kereta itu menempuh jarak 150 km dalam waktu dua jam.', 'Paus termasuk hewan mamalia.', 'Harga tiket masuk museum itu Rp10.000 untuk pelajar.', 'Lomba debat diikuti oleh 16 sekolah.'];
  var OPINI = ['Menurut saya, Candi Borobudur adalah tempat wisata paling menarik di Indonesia.', 'Program literasi pagi itu sangat bermanfaat bagi semua siswa.', 'Sebaiknya kantin sekolah tidak menjual minuman bersoda.', 'Film tersebut pasti akan disukai penonton remaja.', 'Pelajaran seni seharusnya ditambah jamnya.', 'Kota ini tampaknya terlalu ramai untuk dijadikan tempat tinggal.', 'Penampilan paduan suara sekolah kami sungguh memukau.', 'Kebijakan itu kurang adil bagi siswa yang rumahnya jauh.', 'Membaca novel lebih menyenangkan daripada menonton televisi.', 'Harga tiket museum itu terlalu mahal untuk pelajar.'];
  var KATA = [
    ['Para peneliti masih <b>mengkaji</b> dampak mikroplastik bagi kesehatan.', 'mempelajari secara mendalam', ['mengabaikan', 'menyebarkan', 'menghentikan']],
    ['Pemerintah daerah akan <b>merevitalisasi</b> pasar tradisional yang sudah tua.', 'menata dan menghidupkan kembali', ['membongkar sepenuhnya', 'memindahkan ke kota lain', 'menyewakan kepada swasta']],
    ['Atlet muda itu tetap <b>tegar</b> meskipun kalah di babak final.', 'kuat dan tabah', ['sombong', 'kecewa berat', 'mudah tersinggung']],
    ['Berita bohong itu <b>meresahkan</b> warga desa.', 'membuat gelisah', ['membuat senang', 'membuat kenyang', 'membuat tertawa']],
    ['Kebijakan baru itu bersifat <b>sementara</b> sampai keadaan membaik.', 'tidak untuk selamanya', ['berlaku selamanya', 'tidak pernah berlaku', 'berlaku di luar negeri']],
    ['Penjelasan guru itu sangat <b>gamblang</b> sehingga mudah dipahami.', 'jelas', ['rumit', 'panjang', 'membosankan']],
    ['Ia <b>tekun</b> berlatih piano setiap sore.', 'rajin dan bersungguh-sungguh', ['malas dan acuh', 'kadang-kadang', 'terpaksa']],
    ['Kedua desa itu <b>bersengketa</b> soal batas wilayah.', 'berselisih', ['bekerja sama', 'berdamai', 'berlomba']],
    ['Sejak kecil ia sudah <b>banting tulang</b> membantu orang tuanya.', 'bekerja sangat keras', ['patah tulang', 'berolahraga berat', 'bermalas-malasan']],
    ['Jangan <b>besar kepala</b> setelah mendapat juara.', 'sombong', ['pusing', 'pintar sekali', 'bersemangat']],
    ['Pedagang itu terkenal <b>ringan tangan</b> kepada tetangganya.', 'suka menolong', ['suka memukul', 'tangannya kecil', 'malas bekerja']],
    ['Kabar kelulusan itu menjadi <b>buah bibir</b> di kampung.', 'bahan pembicaraan', ['makanan khas', 'nasihat orang tua', 'rahasia keluarga']]
  ];
  function biFaktaOpini(r, lv) {
    var U = TKA.util, cariOpini = r() < 0.5;
    var benar = U.pick(r, cariOpini ? OPINI : FAKTA), salah = U.shuffle(r, cariOpini ? FAKTA : OPINI).slice(0, 3);
    return U.mk(r, {
      mapel: 'bi', materi: 'evaluasi', level: lv, gen: 'biFaktaOpini',
      teks: 'Manakah kalimat yang merupakan <b>' + (cariOpini ? 'opini' : 'fakta') + '</b>?', benar: benar,
      salah: salah.map(function (s) { return [s, 'fakta-opini']; }),
      bahas: cariOpini ? 'Opini berisi pendapat atau penilaian yang tidak dapat dibuktikan, sering memakai kata seperti "menurut saya", "sebaiknya", "pasti", "terlalu", atau "sangat". Jawabannya: "' + benar + '"' : 'Fakta dapat dibuktikan kebenarannya, misalnya dengan data, tanggal, tempat, atau jumlah. Jawabannya: "' + benar + '"'
    });
  }
  function biMaknaKata(r, lv) {
    var U = TKA.util, k = U.pick(r, KATA);
    return U.mk(r, {
      mapel: 'bi', materi: 'inferensial', level: lv, gen: 'biMaknaKata',
      teks: k[0] + '<br>Makna kata atau ungkapan yang dicetak tebal adalah ...', benar: k[1],
      salah: k[2].map(function (s) { return [s, /\s/.test(k[0].match(/<b>(.*?)<\/b>/)[1]) ? 'kias-harfiah' : 'makna-harfiah']; }),
      bahas: 'Lihat petunjuk dalam kalimat. ' + (/\s/.test(k[0].match(/<b>(.*?)<\/b>/)[1]) ? 'Ungkapan tidak dimaknai kata per kata. ' : '') + 'Makna yang paling sesuai: ' + k[1] + '.'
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
