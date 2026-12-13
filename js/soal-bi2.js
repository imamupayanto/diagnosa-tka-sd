/* Diagnosa TKA SD - bank soal Bahasa Indonesia tambahan.
   t16-t30: teks latihan. t31-t40 (sim: true): khusus simulasi, tidak muncul di latihan harian.
   Juga berisi pembuat soal tekstual (pengumuman dan jadwal) dengan isi acak. */
(function (G) {
  var TKA = G.TKA = G.TKA || {};
  var T = 'tekstual', I = 'inferensial', E = 'evaluasi';
  function tabel(kepala, baris) {
    return '<table class="tb"><tr>' + kepala.map(function (k) { return '<th>' + k + '</th>'; }).join('') + '</tr>' +
      baris.map(function (b) { return '<tr>' + b.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
  }
  var BS = 'Tentukan apakah setiap pernyataan berikut <b>sesuai</b> dengan isi teks.';

  var BARU = [
    // ===================== TEKS LATIHAN =====================
    {
      id: 't16', jenis: 'informasi', judul: 'Komodo, Kadal Raksasa dari Nusa Tenggara',
      isi: [
        'Komodo adalah kadal terbesar di dunia. Panjangnya dapat mencapai tiga meter dan beratnya lebih dari 70 kilogram. Hewan ini hanya hidup di alam liar di beberapa pulau di Nusa Tenggara Timur, seperti Pulau Komodo, Pulau Rinca, dan sebagian Pulau Flores.',
        'Komodo memiliki indra penciuman yang sangat tajam. Dengan lidahnya yang bercabang, komodo dapat mencium bau bangkai dari jarak beberapa kilometer. Air liurnya mengandung bakteri dan racun yang membuat mangsanya lemah setelah digigit.',
        'Untuk melindungi komodo, pemerintah menetapkan kawasan Taman Nasional Komodo pada tahun 1980. Wisatawan boleh berkunjung, tetapi harus ditemani pemandu dan tidak boleh memberi makan komodo.'
      ],
      soal: [
        { m: T, l: 1, q: 'Menurut teks, di manakah komodo hidup di alam liar?', o: ['Di beberapa pulau di Nusa Tenggara Timur', 'Di hutan Kalimantan', 'Di seluruh pulau di Indonesia', 'Di kebun binatang di Jakarta'], k: 0, s: [null, 'luar-teks', 'simpulan-lompat', 'luar-teks'], b: 'Paragraf pertama: komodo hanya hidup di alam liar di beberapa pulau di Nusa Tenggara Timur.' },
        { m: T, l: 2, q: 'Alat apa yang dipakai komodo untuk mencium bau bangkai?', o: ['Lidahnya yang bercabang', 'Ekornya yang panjang', 'Kukunya yang tajam', 'Air liurnya'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'detail-tertukar'], b: 'Paragraf kedua: dengan lidahnya yang bercabang, komodo dapat mencium bau bangkai.' },
        { m: I, l: 2, q: 'Ide pokok paragraf kedua adalah ...', o: ['Kemampuan komodo dalam mencari dan melemahkan mangsa', 'Komodo memiliki lidah yang bercabang', 'Air liur komodo mengandung bakteri', 'Komodo dapat mencium bau dari jauh'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'bukan-pokok'], b: 'Seluruh paragraf kedua membahas cara komodo mencium bau dan melemahkan mangsa. Pilihan lain hanya bagian kecil (rincian).' },
        { m: I, l: 3, q: 'Mengapa wisatawan tidak boleh memberi makan komodo?', o: ['Agar komodo tetap berburu sendiri dan wisatawan tetap aman', 'Karena komodo tidak suka makanan manusia', 'Karena makanan di taman nasional mahal', 'Agar komodo cepat bertambah besar'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'simpulan-lompat'], b: 'Teks menyebut komodo hewan liar yang berbahaya dan dilindungi. Memberi makan dapat mengubah kebiasaannya dan membahayakan pengunjung.' },
        { m: E, l: 2, q: 'Tujuan penulis menulis teks tersebut adalah ...', o: ['Memberi informasi tentang komodo dan perlindungannya', 'Mengajak pembaca memelihara komodo di rumah', 'Menceritakan pengalaman berlibur ke Flores', 'Menjual tiket wisata ke Pulau Komodo'], k: 0, s: [null, 'tujuan-teks', 'tujuan-teks', 'tujuan-teks'], b: 'Teks berisi fakta tentang komodo dan upaya melindunginya, jadi tujuannya memberi informasi.' }
      ]
    },
    {
      id: 't17', jenis: 'fiksi', judul: 'Payung Kuning',
      isi: [
        'Hujan turun deras saat bel pulang berbunyi. Nisa membuka payung kuningnya di depan kelas. Ia melihat Bu Lastri, penjaga kantin, berdiri di teras sambil memeluk kardus berisi kue yang belum terjual.',
        '"Ibu mau ke halte, ya?" tanya Nisa. Bu Lastri mengangguk. "Kuenya bisa basah kalau Ibu nekat menerobos hujan," katanya pelan.',
        'Nisa memegangi payung di atas kardus itu, sementara bahunya sendiri basah kuyup. Mereka berjalan pelan sampai halte. Keesokan harinya, Bu Lastri memberi Nisa sebungkus kue lapis. "Untuk anak yang payungnya paling lebar," katanya sambil tertawa.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa yang dibawa Bu Lastri saat hujan turun?', o: ['Kardus berisi kue yang belum terjual', 'Tas berisi buku', 'Payung kuning', 'Sebungkus kue lapis'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf pertama: Bu Lastri memeluk kardus berisi kue yang belum terjual.' },
        { m: I, l: 2, q: 'Mengapa bahu Nisa basah kuyup?', o: ['Ia memayungi kardus kue Bu Lastri, bukan dirinya', 'Payungnya robek', 'Ia lupa membawa payung', 'Ia bermain hujan dengan temannya'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'luar-teks'], b: 'Nisa memegangi payung di atas kardus, jadi tubuhnya sendiri tidak terlindung.' },
        { m: I, l: 3, q: 'Kalimat "Untuk anak yang payungnya paling lebar" bermakna bahwa Nisa ...', o: ['baik hati dan suka menolong', 'mempunyai payung paling besar di sekolah', 'suka membeli payung', 'pandai membuat kue'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'luar-teks'], b: 'Payung Nisa tidak benar-benar paling lebar. Bu Lastri memuji kebaikan hati Nisa yang mau berbagi payung.' },
        { m: E, l: 2, q: 'Watak Nisa dalam cerita tersebut adalah ...', o: ['peduli kepada orang lain', 'mudah menyerah', 'suka pamer', 'penakut'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Nisa rela basah agar kue Bu Lastri tidak rusak. Ia peduli kepada orang lain.' },
        { m: E, l: 3, q: 'Pesan yang paling tepat dari cerita tersebut adalah ...', o: ['Menolong orang lain tidak harus dengan hal yang besar', 'Kita harus selalu membawa payung', 'Jangan pulang sekolah saat hujan', 'Kue lapis adalah kue yang enak'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'luar-teks'], b: 'Nisa menolong dengan cara sederhana, yaitu berbagi payung. Pilihan lain hanya menyebut benda dalam cerita, bukan pesannya.' }
      ]
    },
    {
      id: 't18', jenis: 'informasi', judul: 'Jadwal Perpustakaan Keliling',
      isi: [
        'Perpustakaan keliling Kabupaten Sukamaju mengunjungi desa-desa setiap minggu. Mobil perpustakaan membawa sekitar 800 buku cerita, buku pengetahuan, dan majalah anak. Setiap pengunjung boleh meminjam paling banyak dua buku dan mengembalikannya pada kunjungan minggu berikutnya.',
        tabel(['Hari', 'Desa', 'Tempat', 'Jam'], [['Senin', 'Mekarsari', 'Balai desa', '08.00 - 11.00'], ['Rabu', 'Sukaraja', 'Halaman SD Sukaraja 1', '09.00 - 12.00'], ['Kamis', 'Cibeber', 'Masjid Al-Ikhlas', '13.00 - 15.00'], ['Sabtu', 'Mekarsari', 'Lapangan voli', '08.00 - 10.00']]),
        'Pengunjung yang baru pertama kali datang cukup menunjukkan kartu pelajar atau kartu keluarga untuk didaftar sebagai anggota.'
      ],
      soal: [
        { m: T, l: 1, q: 'Pada hari apa perpustakaan keliling datang ke Desa Cibeber?', o: ['Kamis', 'Senin', 'Rabu', 'Sabtu'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Baris ketiga tabel: Kamis, Desa Cibeber.' },
        { m: T, l: 2, q: 'Berapa buku paling banyak yang boleh dipinjam seorang pengunjung?', o: ['Dua buku', 'Satu buku', 'Delapan buku', 'Sepuluh buku'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf pertama: setiap pengunjung boleh meminjam paling banyak dua buku.' },
        { m: I, l: 2, q: 'Desa manakah yang dikunjungi dua kali dalam seminggu?', o: ['Mekarsari', 'Sukaraja', 'Cibeber', 'Sukamaju'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Mekarsari muncul pada hari Senin dan Sabtu.' },
        { m: I, l: 3, q: 'Dimas tinggal di Sukaraja dan pulang sekolah pukul 12.30. Pada hari Rabu, apakah Dimas bisa meminjam buku sepulang sekolah?', o: ['Tidak, karena layanan di Sukaraja selesai pukul 12.00', 'Bisa, karena layanan buka sampai sore', 'Bisa, karena tempatnya di halaman sekolah', 'Tidak, karena hari Rabu tidak ada layanan'], k: 0, s: [null, 'detail-tertukar', 'simpulan-lompat', 'detail-tertukar'], b: 'Layanan di Sukaraja pukul 09.00 - 12.00. Pukul 12.30 layanan sudah selesai.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Perpustakaan keliling membawa sekitar 800 buku.', true, 'detail-tertukar'], ['Layanan di Cibeber dimulai pada pagi hari.', false, 'detail-tertukar'], ['Anggota baru harus membayar biaya pendaftaran.', false, 'luar-teks'], ['Buku dikembalikan pada kunjungan minggu berikutnya.', true, 'detail-tertukar']], b: 'Layanan di Cibeber pukul 13.00 (siang). Teks tidak menyebut biaya pendaftaran.' }
      ]
    },
    {
      id: 't19', jenis: 'fiksi', judul: 'Semut dan Butir Beras',
      isi: [
        'Seekor semut kecil menemukan sebutir beras di dekat dapur. Ia mencoba mengangkatnya, tetapi beras itu terlalu berat. Seekor jangkrik yang lewat tertawa. "Untuk apa bersusah payah? Musim hujan masih lama," katanya.',
        'Semut tidak menjawab. Ia memanggil teman-temannya. Bersama-sama mereka mengangkat beras itu ke dalam sarang. Hari demi hari mereka mengumpulkan remah roti dan biji-bijian.',
        'Ketika musim hujan tiba, tanah tergenang dan makanan sulit dicari. Jangkrik yang kedinginan mengetuk pintu sarang semut. Semut membukakan pintu dan membagi sedikit makanannya. "Besok, maukah kau belajar mengumpulkan makanan bersama kami?" tanya semut. Jangkrik mengangguk malu.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa yang dilakukan semut ketika beras terlalu berat untuk diangkat sendiri?', o: ['Memanggil teman-temannya', 'Meninggalkan beras itu', 'Meminta tolong kepada jangkrik', 'Memecah beras menjadi kecil'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'luar-teks'], b: 'Paragraf kedua: semut memanggil teman-temannya.' },
        { m: I, l: 2, q: 'Mengapa jangkrik mengetuk pintu sarang semut?', o: ['Ia kedinginan dan tidak punya makanan', 'Ia ingin mengajak semut bermain', 'Ia ingin mengembalikan beras', 'Ia tersesat di dalam hutan'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Saat musim hujan makanan sulit dicari dan jangkrik kedinginan karena tidak menyiapkan apa pun.' },
        { m: I, l: 3, q: 'Kata <b>malu</b> pada akhir cerita menunjukkan bahwa jangkrik ...', o: ['menyadari kesalahannya dulu', 'takut kepada semut', 'tidak suka makanan semut', 'sedang sakit'], k: 0, s: [null, 'watak-salah', 'luar-teks', 'luar-teks'], b: 'Jangkrik dulu menertawakan semut. Kini ia ditolong, sehingga ia malu karena sadar dulu ia keliru.' },
        { m: E, l: 2, q: 'Watak semut dalam cerita tersebut adalah ...', o: ['rajin dan suka berbagi', 'sombong dan pelit', 'pemalas', 'mudah marah'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Semut rajin mengumpulkan makanan dan mau berbagi dengan jangkrik.' },
        { m: E, l: 3, q: 'Pesan cerita tersebut adalah ...', o: ['Bersiaplah sejak awal dan tetap mau menolong orang lain', 'Jangkrik tidak boleh tinggal di sarang semut', 'Beras adalah makanan semut', 'Musim hujan datang setiap tahun'], k: 0, s: [null, 'pesan-dangkal', 'luar-teks', 'pesan-dangkal'], b: 'Cerita menunjukkan pentingnya bersiap (semut) dan kebaikan menolong (semut membantu jangkrik).' }
      ]
    },
    {
      id: 't20', jenis: 'informasi', judul: 'Air Bersih di Rumah Kita',
      isi: [
        'Setiap orang membutuhkan air bersih untuk minum, memasak, dan mandi. Air bersih tidak berwarna, tidak berbau, dan tidak berasa. Air yang tampak jernih belum tentu bersih karena bisa saja mengandung kuman yang tidak terlihat.',
        'Cara paling mudah membuat air aman diminum adalah merebusnya sampai mendidih. Setelah mendidih, biarkan air tetap di atas api sekitar satu menit agar kuman mati. Air matang sebaiknya disimpan di wadah yang tertutup.',
        'Kita juga perlu menghemat air. Menutup keran saat menggosok gigi dapat menghemat beberapa liter air setiap hari. Menurut saya, kebiasaan kecil ini adalah cara paling mudah untuk menjaga bumi.'
      ],
      soal: [
        { m: T, l: 1, q: 'Berikut ini ciri-ciri air bersih menurut teks, <b>kecuali</b> ...', o: ['berwarna jernih kebiruan', 'tidak berbau', 'tidak berasa', 'tidak berwarna'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Teks menyebut air bersih tidak berwarna, tidak berbau, dan tidak berasa. "Jernih kebiruan" tidak disebut.' },
        { m: T, l: 2, q: 'Berapa lama air dibiarkan di atas api setelah mendidih?', o: ['Sekitar satu menit', 'Sekitar satu jam', 'Sampai airnya habis', 'Sekitar sepuluh menit'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: biarkan air tetap di atas api sekitar satu menit.' },
        { m: I, l: 2, q: 'Mengapa air yang jernih belum tentu bersih?', o: ['Karena bisa mengandung kuman yang tidak terlihat', 'Karena air jernih selalu berbau', 'Karena air jernih rasanya asin', 'Karena air jernih belum direbus pasti beracun'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'simpulan-lompat'], b: 'Paragraf pertama: air yang tampak jernih bisa saja mengandung kuman yang tidak terlihat.' },
        { m: E, l: 2, q: 'Kalimat berikut yang merupakan <b>opini</b> adalah ...', o: ['Menurut saya, kebiasaan kecil ini adalah cara paling mudah untuk menjaga bumi.', 'Air bersih tidak berwarna, tidak berbau, dan tidak berasa.', 'Air matang sebaiknya disimpan di wadah yang tertutup.', 'Setiap orang membutuhkan air bersih untuk minum.'], k: 0, s: [null, 'fakta-opini', 'fakta-opini', 'fakta-opini'], b: 'Kalimat yang diawali "menurut saya" berisi pendapat penulis, jadi itu opini.' },
        { m: E, l: 3, t: 'pgk', q: 'Pilih <b>semua</b> tindakan yang sesuai dengan saran dalam teks.', o: ['Merebus air sampai mendidih sebelum diminum', 'Menyimpan air matang di wadah tertutup', 'Membiarkan keran menyala saat menggosok gigi', 'Langsung meminum air sumur yang jernih', 'Menutup keran saat menggosok gigi'], k: [0, 1, 4], s: [null, null, 'simpulan-lompat', 'simpulan-lompat', null], b: 'Teks menyarankan merebus air, menyimpannya tertutup, dan menutup keran. Air jernih belum tentu bersih.' }
      ]
    },
    {
      id: 't21', jenis: 'fiksi', judul: 'Lomba Lari Bayu',
      isi: [
        'Bayu adalah pelari tercepat di kelasnya. Pada lomba lari antarkelas, ia memimpin sejak awal. Di tikungan terakhir, ia melihat Doni, adik kelasnya, terjatuh dan memegangi lututnya yang berdarah.',
        'Bayu berhenti sebentar. Dari belakang, para pelari lain mulai mendekat. Ia menoleh ke garis akhir, lalu kembali menatap Doni. Bayu berbalik, membantu Doni berdiri, dan memapahnya ke pinggir lintasan sambil memanggil petugas kesehatan.',
        'Bayu akhirnya finis di urutan keempat. Saat upacara Senin, kepala sekolah memanggil Bayu ke depan. "Hari itu Bayu kalah dalam lomba, tetapi ia menang dalam hal yang lebih penting," kata beliau. Semua murid bertepuk tangan.'
      ],
      soal: [
        { m: T, l: 1, q: 'Di urutan ke berapa Bayu finis?', o: ['Keempat', 'Pertama', 'Kedua', 'Terakhir'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf ketiga: Bayu finis di urutan keempat.' },
        { m: I, l: 2, q: 'Kalimat "Ia menoleh ke garis akhir, lalu kembali menatap Doni" menunjukkan bahwa Bayu ...', o: ['sempat bimbang antara menang lomba dan menolong', 'tidak melihat Doni terjatuh', 'ingin segera pulang', 'lelah dan ingin berhenti berlari'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'simpulan-lompat'], b: 'Bayu menimbang dua pilihan: terus berlari atau menolong Doni. Akhirnya ia memilih menolong.' },
        { m: I, l: 3, q: 'Maksud "ia menang dalam hal yang lebih penting" adalah Bayu ...', o: ['menunjukkan kepedulian dan sportivitas', 'mendapat hadiah lebih besar', 'menjadi juara lari tahun depan', 'berlari lebih cepat daripada Doni'], k: 0, s: [null, 'makna-harfiah', 'luar-teks', 'makna-harfiah'], b: 'Bayu tidak juara, tetapi ia menunjukkan sikap peduli. Itulah "kemenangan" yang dimaksud.' },
        { m: E, l: 2, q: 'Watak Bayu yang paling tampak adalah ...', o: ['peduli kepada teman', 'sombong karena paling cepat', 'tidak bertanggung jawab', 'mudah putus asa'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Bayu rela kehilangan kesempatan menang untuk menolong Doni.' },
        { m: E, l: 3, q: 'Pesan yang ingin disampaikan pengarang adalah ...', o: ['Menolong sesama lebih berharga daripada sekadar menang', 'Berlarilah dengan hati-hati di tikungan', 'Lomba lari harus diadakan setiap tahun', 'Petugas kesehatan harus selalu siap'], k: 0, s: [null, 'pesan-dangkal', 'luar-teks', 'pesan-dangkal'], b: 'Inti cerita adalah pilihan Bayu untuk menolong walaupun kalah.' }
      ]
    },
    {
      id: 't22', jenis: 'informasi', judul: 'Pengumuman Kerja Bakti',
      isi: [
        '<b>PENGUMUMAN</b><br>Dalam rangka menyambut musim hujan, warga RT 05 mengadakan kerja bakti membersihkan saluran air.<br>Hari, tanggal: Minggu, 10 November<br>Waktu: pukul 07.00 - 10.00<br>Tempat berkumpul: pos ronda RT 05<br>Peralatan yang dibawa: cangkul, sapu lidi, dan karung bekas<br>Konsumsi disediakan oleh ibu-ibu PKK.<br>Atas perhatian dan kehadiran Bapak/Ibu, kami ucapkan terima kasih.<br><i>Ketua RT 05, Pak Harjo</i>'
      ],
      soal: [
        { m: T, l: 1, q: 'Di mana warga berkumpul untuk kerja bakti?', o: ['Di pos ronda RT 05', 'Di balai desa', 'Di rumah Pak Harjo', 'Di saluran air'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'detail-tertukar'], b: 'Pengumuman menyebut tempat berkumpul: pos ronda RT 05.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> peralatan yang diminta dibawa warga.', o: ['Cangkul', 'Sapu lidi', 'Karung bekas', 'Ember', 'Gergaji'], k: [0, 1, 2], s: [null, null, null, 'luar-teks', 'luar-teks'], b: 'Peralatan yang dibawa: cangkul, sapu lidi, dan karung bekas.' },
        { m: I, l: 2, q: 'Mengapa kerja bakti diadakan menjelang musim hujan?', o: ['Agar saluran air lancar dan tidak menyebabkan banjir', 'Agar warga bisa makan bersama', 'Karena hari Minggu adalah hari libur', 'Karena Pak Harjo baru terpilih menjadi ketua RT'], k: 0, s: [null, 'bukan-pokok', 'simpulan-lompat', 'luar-teks'], b: 'Saluran yang bersih membuat air hujan mengalir lancar sehingga tidak meluap.' },
        { m: E, l: 2, q: 'Tujuan pengumuman tersebut adalah ...', o: ['Mengajak warga RT 05 ikut kerja bakti', 'Menjelaskan cara membuat saluran air', 'Menceritakan banjir tahun lalu', 'Menjual peralatan kebersihan'], k: 0, s: [null, 'tujuan-teks', 'luar-teks', 'tujuan-teks'], b: 'Pengumuman berisi waktu, tempat, dan perlengkapan agar warga datang ikut kerja bakti.' },
        { m: E, l: 3, q: 'Informasi yang <b>tidak</b> terdapat dalam pengumuman adalah ...', o: ['Jumlah warga yang harus hadir', 'Waktu kegiatan', 'Pihak yang menyediakan konsumsi', 'Nama ketua RT'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Waktu, penyedia konsumsi, dan nama ketua RT ada. Jumlah warga tidak disebut.' }
      ]
    },
    {
      id: 't23', jenis: 'fiksi', judul: 'Kebun Kakek di Lereng Bukit',
      isi: [
        'Setiap libur sekolah, Arif menginap di rumah kakek di lereng bukit. Kakek menanam kopi, cabai, dan pisang. Pagi-pagi sekali kakek sudah membawa cangkul, sedangkan Arif masih bergelung di balik selimut.',
        'Suatu pagi, Arif ikut kakek ke kebun. Kakek menunjukkan tanah yang ditanami rumput akar wangi di tepi teras-teras kebun. "Akar rumput ini menahan tanah supaya tidak longsor waktu hujan," kata kakek.',
        'Sore harinya, hujan turun sangat deras. Dari jendela, Arif melihat tanah di kebun tetangga yang gundul mengalir turun bersama air. Kebun kakek tetap utuh. Arif lalu bertanya, "Kek, besok aku boleh ikut menanam akar wangi?"'
      ],
      soal: [
        { m: T, l: 1, q: 'Tanaman apa yang menahan tanah di kebun kakek?', o: ['Rumput akar wangi', 'Pohon kopi', 'Pohon pisang', 'Tanaman cabai'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Kakek berkata, "Akar rumput ini menahan tanah supaya tidak longsor."' },
        { m: I, l: 2, q: 'Kata <b>bergelung</b> pada paragraf pertama menunjukkan bahwa Arif ...', o: ['masih tidur meringkuk', 'sedang berolahraga', 'sedang membantu kakek', 'sedang sakit perut'], k: 0, s: [null, 'makna-harfiah', 'detail-tertukar', 'luar-teks'], b: 'Arif bergelung di balik selimut, artinya masih tidur dengan tubuh melingkar.' },
        { m: I, l: 3, q: 'Mengapa tanah di kebun tetangga ikut mengalir bersama air hujan?', o: ['Karena kebunnya gundul tanpa tanaman penahan tanah', 'Karena tetangga tidak punya cangkul', 'Karena kebunnya terlalu kecil', 'Karena tetangga menanam akar wangi'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'detail-tertukar'], b: 'Kebun tetangga gundul. Tanpa akar yang menahan, tanah mudah terbawa air.' },
        { m: E, l: 2, q: 'Perubahan sikap Arif di akhir cerita adalah ...', o: ['dari malas ke kebun menjadi ingin ikut menanam', 'dari rajin menjadi malas', 'dari takut hujan menjadi berani', 'dari suka kopi menjadi tidak suka'], k: 0, s: [null, 'watak-salah', 'luar-teks', 'luar-teks'], b: 'Awalnya Arif masih tidur saat kakek ke kebun. Di akhir cerita ia ingin ikut menanam.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Kakek menanam kopi, cabai, dan pisang.', true, 'detail-tertukar'], ['Kebun kakek rusak karena hujan deras.', false, 'detail-tertukar'], ['Arif tinggal di rumah kakek setiap hari.', false, 'detail-tertukar'], ['Akar wangi ditanam di tepi teras kebun.', true, 'detail-tertukar']], b: 'Kebun kakek tetap utuh, dan Arif menginap hanya saat libur sekolah.' }
      ]
    },
    {
      id: 't24', jenis: 'informasi', judul: 'Mengenal Gerhana Bulan',
      isi: [
        'Gerhana bulan terjadi ketika matahari, bumi, dan bulan berada pada satu garis lurus, dengan bumi di tengah. Bayangan bumi menutupi bulan sehingga bulan tampak gelap atau kemerahan.',
        'Gerhana bulan hanya dapat terjadi saat bulan purnama. Namun, tidak setiap bulan purnama terjadi gerhana, karena jalur bulan sedikit miring terhadap jalur bumi. Akibatnya, ketiganya jarang tepat berada pada satu garis.',
        'Berbeda dengan gerhana matahari, gerhana bulan aman dilihat dengan mata telanjang. Kita tidak memerlukan kacamata khusus. Gerhana bulan total bisa berlangsung lebih dari satu jam.'
      ],
      soal: [
        { m: T, l: 1, q: 'Benda langit apa yang berada di tengah saat gerhana bulan?', o: ['Bumi', 'Bulan', 'Matahari', 'Bintang'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf pertama: matahari, bumi, dan bulan segaris, dengan bumi di tengah.' },
        { m: T, l: 2, q: 'Gerhana bulan hanya dapat terjadi saat ...', o: ['bulan purnama', 'bulan sabit', 'siang hari', 'musim hujan'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: gerhana bulan hanya dapat terjadi saat bulan purnama.' },
        { m: I, l: 3, q: 'Mengapa tidak setiap bulan purnama terjadi gerhana?', o: ['Karena jalur bulan sedikit miring sehingga ketiganya jarang segaris', 'Karena bulan purnama terlalu terang', 'Karena bumi berhenti berputar', 'Karena matahari sedang tertutup awan'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Teks menjelaskan jalur bulan sedikit miring terhadap jalur bumi.' },
        { m: I, l: 2, q: 'Ide pokok paragraf ketiga adalah ...', o: ['Gerhana bulan aman dilihat langsung', 'Gerhana bulan total berlangsung satu jam', 'Kacamata khusus harganya mahal', 'Gerhana matahari lebih indah'], k: 0, s: [null, 'bukan-pokok', 'luar-teks', 'luar-teks'], b: 'Paragraf ketiga membahas bahwa gerhana bulan aman dilihat dengan mata telanjang.' },
        { m: E, l: 3, q: 'Simpulan yang sesuai dengan isi teks adalah ...', o: ['Gerhana bulan dapat diamati tanpa alat bantu khusus', 'Gerhana bulan terjadi setiap bulan', 'Gerhana bulan berbahaya bagi mata', 'Gerhana bulan terjadi pada siang hari'], k: 0, s: [null, 'simpulan-lompat', 'detail-tertukar', 'luar-teks'], b: 'Teks menyebut gerhana bulan aman dilihat dengan mata telanjang dan tidak memerlukan kacamata khusus.' }
      ]
    },
    {
      id: 't25', jenis: 'fiksi', judul: 'Surat untuk Sahabat',
      isi: [
        'Palu, 3 Maret<br>Sahabatku Lala,',
        'Apa kabar? Aku senang sekali menerima suratmu. Sejak pindah ke Palu, aku sering rindu bermain sepeda bersamamu di Bogor. Di sini sekolahku dekat pantai, jadi setiap sore aku bisa melihat matahari terbenam.',
        'Minggu lalu aku ikut lomba membaca puisi dan mendapat juara harapan. Awalnya aku gugup sekali sampai tanganku dingin. Aku teringat pesanmu, "Bayangkan kamu sedang bercerita kepada teman." Ternyata cara itu berhasil!',
        'Kapan kamu berlibur ke sini? Aku ingin mengajakmu mencicipi kaledo, makanan khas Palu.<br>Salam hangat,<br>Rini'
      ],
      soal: [
        { m: T, l: 1, q: 'Siapa yang menulis surat tersebut?', o: ['Rini', 'Lala', 'Guru Rini', 'Ibu Lala'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Surat ditutup dengan nama penulis: Rini.' },
        { m: T, l: 2, q: 'Di mana Lala tinggal?', o: ['Bogor', 'Palu', 'Dekat pantai', 'Tidak disebutkan sama sekali'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Rini rindu bermain sepeda bersama Lala di Bogor, jadi Lala tinggal di Bogor.' },
        { m: I, l: 2, q: 'Kalimat "tanganku dingin" menunjukkan bahwa Rini sedang ...', o: ['sangat gugup', 'kedinginan karena hujan', 'sakit demam', 'kelelahan berlari'], k: 0, s: [null, 'makna-harfiah', 'luar-teks', 'luar-teks'], b: 'Kalimat sebelumnya: "Awalnya aku gugup sekali sampai tanganku dingin."' },
        { m: I, l: 3, q: 'Apa peran Lala dalam keberhasilan Rini di lomba?', o: ['Pesan Lala membantu Rini mengatasi rasa gugup', 'Lala mengajari Rini membaca puisi setiap hari', 'Lala datang menonton lomba', 'Lala memilihkan puisi untuk Rini'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Rini teringat pesan Lala dan cara itu berhasil mengurangi gugupnya.' },
        { m: E, l: 2, q: 'Tujuan Rini menulis surat itu adalah ...', o: ['Berbagi kabar dan menjaga persahabatan dengan Lala', 'Meminta Lala mengirim sepeda', 'Mengajarkan cara membuat kaledo', 'Mengumumkan juara lomba puisi'], k: 0, s: [null, 'luar-teks', 'tujuan-teks', 'tujuan-teks'], b: 'Rini menceritakan kabarnya, rasa rindu, dan mengajak Lala berlibur. Itu surat persahabatan.' }
      ]
    },
    {
      id: 't26', jenis: 'informasi', judul: 'Sampah yang Dihasilkan Sekolah',
      isi: [
        'Siswa kelas 6 SD Tunas Bangsa menimbang sampah sekolah selama satu minggu. Hasilnya tampak pada tabel berikut.',
        tabel(['Jenis sampah', 'Berat (kg)'], [['Sisa makanan', '18'], ['Plastik', '12'], ['Kertas', '9'], ['Kaleng dan logam', '3']]),
        'Dari data itu, siswa sepakat membuat lubang kompos untuk sisa makanan dan menyediakan kotak khusus untuk kertas. Kertas bekas akan dijual ke pengepul, dan uangnya dipakai untuk membeli bibit tanaman.'
      ],
      soal: [
        { m: T, l: 1, q: 'Jenis sampah apa yang paling banyak dihasilkan?', o: ['Sisa makanan', 'Plastik', 'Kertas', 'Kaleng dan logam'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Sisa makanan 18 kg, paling berat di tabel.' },
        { m: T, l: 2, q: 'Berapa jumlah berat sampah plastik dan kertas?', o: ['21 kg', '12 kg', '30 kg', '27 kg'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Plastik 12 kg + kertas 9 kg = 21 kg.' },
        { m: I, l: 2, q: 'Untuk apa lubang kompos dibuat?', o: ['Mengolah sisa makanan', 'Mengubur sampah plastik', 'Menyimpan kertas bekas', 'Menanam bibit tanaman'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'simpulan-lompat'], b: 'Paragraf terakhir: lubang kompos untuk sisa makanan.' },
        { m: I, l: 3, q: 'Mengapa siswa memisahkan kertas ke kotak khusus?', o: ['Agar kertas tetap bersih dan bisa dijual untuk membeli bibit', 'Karena kertas adalah sampah paling banyak', 'Agar kertas bisa dibuat kompos', 'Karena pengepul hanya membeli plastik'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Kertas bekas akan dijual ke pengepul dan uangnya untuk membeli bibit. Kertas yang tercampur sampah basah sulit dijual.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Sampah kaleng dan logam paling sedikit.', true, 'detail-tertukar'], ['Siswa menimbang sampah selama satu bulan.', false, 'detail-tertukar'], ['Sampah plastik lebih banyak daripada sampah kertas.', true, 'detail-tertukar'], ['Uang hasil penjualan kertas dipakai untuk membeli buku.', false, 'luar-teks']], b: 'Penimbangan dilakukan selama satu minggu, dan uangnya untuk membeli bibit tanaman.' }
      ]
    },
    {
      id: 't27', jenis: 'fiksi', judul: 'Kancil dan Buaya Pencari Kebenaran',
      isi: [
        'Seekor buaya terjepit batang pohon di tepi sungai. "Tolonglah aku, Kerbau!" pintanya. Kerbau yang baik hati mengangkat batang itu. Namun, begitu bebas, buaya menggigit kaki kerbau. "Aku lapar. Dibalas dengan apa pun, kebaikan tetap kebaikan," kata buaya licik.',
        'Kancil yang lewat berpura-pura bingung. "Aku tidak mengerti ceritanya. Coba tunjukkan bagaimana tadi buaya terjepit," katanya. Buaya yang sombong ingin membuktikan ceritanya, lalu kembali masuk ke bawah batang pohon.',
        'Kancil segera menyuruh kerbau melepaskan batang itu. Buaya kembali terjepit. "Sekarang kau mengerti rasanya dibalas dengan kejahatan," kata Kancil. Kerbau dan Kancil pun pergi meninggalkan buaya.'
      ],
      soal: [
        { m: T, l: 1, q: 'Siapa yang pertama kali menolong buaya?', o: ['Kerbau', 'Kancil', 'Monyet', 'Burung'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Paragraf pertama: kerbau mengangkat batang pohon.' },
        { m: I, l: 2, q: 'Mengapa Kancil berpura-pura tidak mengerti?', o: ['Agar buaya kembali masuk ke bawah batang pohon', 'Karena Kancil memang tidak pandai', 'Agar Kancil bisa makan kerbau', 'Karena Kancil takut kepada kerbau'], k: 0, s: [null, 'makna-harfiah', 'luar-teks', 'luar-teks'], b: 'Kancil punya rencana: meminta buaya menunjukkan kejadian tadi sehingga buaya terjepit lagi.' },
        { m: E, l: 2, q: 'Watak buaya dalam cerita adalah ...', o: ['licik dan tidak tahu berterima kasih', 'baik hati dan penolong', 'cerdik dan bijaksana', 'pendiam dan pemalu'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Buaya ditolong tetapi malah menggigit penolongnya.' },
        { m: E, l: 3, q: 'Pesan cerita tersebut adalah ...', o: ['Kebaikan seharusnya dibalas dengan kebaikan, bukan kejahatan', 'Kita tidak boleh menolong siapa pun', 'Buaya hidup di tepi sungai', 'Batang pohon bisa menjepit hewan'], k: 0, s: [null, 'simpulan-lompat', 'pesan-dangkal', 'pesan-dangkal'], b: 'Buaya yang membalas kebaikan dengan kejahatan akhirnya mendapat akibatnya.' },
        { m: E, l: 3, t: 'pgk', q: 'Pilih <b>semua</b> sifat Kancil yang tampak dalam cerita.', o: ['Cerdik', 'Suka menolong yang benar', 'Licik terhadap teman', 'Pemalas', 'Penakut'], k: [0, 1], s: [null, null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Kancil cerdik membuat rencana dan menolong kerbau yang benar.' }
      ]
    },
    {
      id: 't28', jenis: 'informasi', judul: 'Cara Membuat Pupuk Kompos',
      isi: [
        'Kompos adalah pupuk yang dibuat dari sampah organik. Bahan yang dapat dipakai antara lain daun kering, sisa sayur, dan kulit buah. Plastik, kaca, dan logam tidak boleh dicampurkan karena tidak dapat membusuk.',
        'Langkah membuatnya: (1) potong kecil-kecil sampah organik agar cepat membusuk; (2) masukkan ke wadah berlubang secara berlapis dengan tanah; (3) siram sedikit air agar lembap, tetapi jangan sampai becek; (4) aduk setiap minggu agar udara masuk.',
        'Setelah empat sampai enam minggu, kompos siap dipakai jika warnanya cokelat kehitaman, gembur, dan berbau seperti tanah.'
      ],
      soal: [
        { m: T, l: 1, q: 'Bahan berikut boleh dipakai untuk membuat kompos, <b>kecuali</b> ...', o: ['Botol plastik', 'Daun kering', 'Sisa sayur', 'Kulit buah'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Plastik tidak boleh dicampurkan karena tidak dapat membusuk.' },
        { m: T, l: 2, q: 'Apa yang dilakukan pada langkah keempat?', o: ['Mengaduk kompos setiap minggu', 'Menyiram sedikit air', 'Memotong kecil-kecil sampah', 'Memasukkan sampah ke wadah'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Langkah (4): aduk setiap minggu agar udara masuk.' },
        { m: I, l: 2, q: 'Mengapa sampah perlu dipotong kecil-kecil?', o: ['Agar lebih cepat membusuk', 'Agar wadahnya tidak berlubang', 'Agar tidak perlu disiram', 'Agar berbau harum'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Langkah (1): potong kecil-kecil agar cepat membusuk.' },
        { m: I, l: 3, q: 'Kompos milik Tika masih berbau busuk dan terlalu basah. Kemungkinan Tika ...', o: ['menyiram air terlalu banyak', 'memotong sampah terlalu kecil', 'memakai daun kering', 'memakai wadah berlubang'], k: 0, s: [null, 'simpulan-lompat', 'detail-tertukar', 'detail-tertukar'], b: 'Teks meminta kompos dibuat lembap tetapi jangan becek. Kompos yang terlalu basah berarti airnya terlalu banyak.' },
        { m: E, l: 2, q: 'Teks tersebut termasuk teks ...', o: ['prosedur (petunjuk cara membuat sesuatu)', 'cerita fantasi', 'surat pribadi', 'puisi'], k: 0, s: [null, 'tujuan-teks', 'tujuan-teks', 'tujuan-teks'], b: 'Teks berisi bahan dan langkah-langkah berurutan untuk membuat kompos.' }
      ]
    },
    {
      id: 't29', jenis: 'fiksi', judul: 'Rahasia Pohon Mangga',
      isi: [
        'Pohon mangga di halaman sekolah berbuah lebat. Pak Udin, penjaga sekolah, sudah berpesan agar tidak ada yang memanjat. Namun, Tegar dan Fikri diam-diam memanjat saat jam istirahat.',
        'Dahan yang diinjak Tegar berderak lalu patah. Tegar jatuh ke rumput dan pergelangan tangannya terkilir. Fikri panik dan ingin lari, tetapi Tegar menahannya. "Kita harus jujur," kata Tegar sambil meringis.',
        'Mereka menemui Pak Udin dan meminta maaf. Pak Udin membawa Tegar ke ruang UKS. Minggu berikutnya, Tegar dan Fikri membantu Pak Udin memetik mangga dengan galah, lalu membagikannya ke setiap kelas.'
      ],
      soal: [
        { m: T, l: 1, q: 'Siapa yang terjatuh dari pohon mangga?', o: ['Tegar', 'Fikri', 'Pak Udin', 'Tegar dan Fikri'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Paragraf kedua: Tegar jatuh ke rumput.' },
        { m: I, l: 2, q: 'Kata <b>meringis</b> menggambarkan Tegar yang sedang ...', o: ['menahan rasa sakit', 'tertawa senang', 'berteriak marah', 'menangis keras'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Tangan Tegar terkilir. Meringis artinya menarik wajah karena menahan sakit.' },
        { m: I, l: 3, q: 'Mengapa Tegar dan Fikri membantu memetik mangga pada minggu berikutnya?', o: ['Sebagai bentuk tanggung jawab atas kesalahan mereka', 'Karena mereka ingin makan mangga sendiri', 'Karena Pak Udin sedang sakit', 'Karena mereka dihukum tidak boleh istirahat'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Setelah meminta maaf, mereka menebus kesalahan dengan membantu dan berbagi mangga.' },
        { m: E, l: 2, q: 'Sikap Tegar yang patut ditiru adalah ...', o: ['berani jujur mengakui kesalahan', 'memanjat pohon diam-diam', 'panik dan ingin lari', 'melanggar pesan Pak Udin'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Tegar mengajak Fikri jujur dan meminta maaf.' },
        { m: E, l: 3, q: 'Amanat cerita tersebut adalah ...', o: ['Akuilah kesalahan dengan jujur dan perbaikilah', 'Jangan menanam pohon mangga di sekolah', 'Mangga sebaiknya dipetik dengan galah', 'Penjaga sekolah harus menjaga UKS'], k: 0, s: [null, 'luar-teks', 'pesan-dangkal', 'pesan-dangkal'], b: 'Inti cerita: tokoh mengakui kesalahan, meminta maaf, dan menebusnya.' }
      ]
    },
    {
      id: 't30', jenis: 'informasi', judul: 'Rumah Panggung Suku Bajo',
      isi: [
        'Suku Bajo dikenal sebagai pelaut ulung. Banyak di antara mereka tinggal di rumah panggung yang dibangun di atas laut dangkal, misalnya di Wakatobi, Sulawesi Tenggara. Tiang-tiang rumah ditancapkan ke dasar laut.',
        'Rumah dibangun di atas laut agar dekat dengan tempat mencari ikan. Antarrumah dihubungkan dengan jembatan kayu. Untuk bepergian, warga memakai sampan kecil yang disebut <i>soppe</i>.',
        'Anak-anak Suku Bajo sudah pandai berenang dan menyelam sejak kecil. Mereka belajar mengenali arah angin dan arus laut dari orang tua mereka.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa nama sampan kecil yang dipakai Suku Bajo?', o: ['Soppe', 'Pinisi', 'Jukung', 'Perahu naga'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: sampan kecil yang disebut soppe.' },
        { m: T, l: 2, q: 'Bagaimana rumah-rumah Suku Bajo saling terhubung?', o: ['Dengan jembatan kayu', 'Dengan jalan aspal', 'Dengan tali tambang', 'Tidak terhubung sama sekali'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: antarrumah dihubungkan dengan jembatan kayu.' },
        { m: I, l: 2, q: 'Kata <b>ulung</b> pada kalimat pertama paling dekat maknanya dengan ...', o: ['sangat mahir', 'sangat tua', 'pemula', 'penakut'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Pelaut ulung berarti pelaut yang sangat mahir.' },
        { m: I, l: 3, q: 'Mengapa anak-anak Suku Bajo belajar mengenali arus laut sejak kecil?', o: ['Karena kehidupan mereka sangat bergantung pada laut', 'Karena mereka tidak bersekolah', 'Karena arus laut di Wakatobi selalu tenang', 'Karena mereka ingin menjadi perenang juara'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'simpulan-lompat'], b: 'Mereka tinggal di atas laut, mencari ikan, dan bepergian dengan sampan. Pengetahuan tentang laut sangat penting bagi mereka.' },
        { m: E, l: 3, q: 'Simpulan yang tepat dari teks tersebut adalah ...', o: ['Cara hidup Suku Bajo menyesuaikan diri dengan laut', 'Semua orang Sulawesi tinggal di atas laut', 'Rumah panggung tidak kuat menahan ombak', 'Suku Bajo tidak pernah ke daratan'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'simpulan-lompat'], b: 'Rumah, alat transportasi, dan keterampilan Suku Bajo semuanya berhubungan dengan laut.' }
      ]
    },

    // ===================== KHUSUS SIMULASI =====================
    {
      id: 't31', sim: true, jenis: 'informasi', judul: 'Hutan Hujan Tropis',
      isi: [
        'Hutan hujan tropis tumbuh di daerah yang panas dan sering hujan sepanjang tahun, termasuk di Kalimantan, Sumatra, dan Papua. Pohon-pohonnya tinggi dan rapat sehingga sinar matahari sulit mencapai tanah.',
        'Hutan ini menjadi rumah bagi banyak sekali jenis hewan dan tumbuhan, seperti orangutan, burung rangkong, dan bunga rafflesia. Selain itu, hutan menyerap air hujan dan menyimpannya di dalam tanah sehingga mata air tetap mengalir saat kemarau.',
        'Sayangnya, setiap tahun ribuan hektare hutan hilang karena pembakaran dan penebangan liar. Hilangnya hutan membuat hewan kehilangan rumah dan banjir lebih mudah terjadi. Menanam kembali pohon dan menggunakan kertas secukupnya adalah langkah kecil yang bisa kita lakukan.'
      ],
      soal: [
        { m: T, l: 1, q: 'Mengapa sinar matahari sulit mencapai tanah di hutan hujan tropis?', o: ['Karena pohonnya tinggi dan rapat', 'Karena selalu turun hujan', 'Karena tanahnya berwarna gelap', 'Karena banyak hewan di sana'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Paragraf pertama: pohon-pohonnya tinggi dan rapat sehingga sinar matahari sulit mencapai tanah.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> makhluk hidup hutan hujan tropis yang disebut dalam teks.', o: ['Orangutan', 'Burung rangkong', 'Bunga rafflesia', 'Harimau putih', 'Pohon kurma'], k: [0, 1, 2], s: [null, null, null, 'luar-teks', 'luar-teks'], b: 'Teks menyebut orangutan, burung rangkong, dan bunga rafflesia.' },
        { m: I, l: 2, q: 'Ide pokok paragraf kedua adalah ...', o: ['Manfaat hutan hujan tropis bagi makhluk hidup dan air', 'Orangutan tinggal di hutan', 'Mata air mengalir saat kemarau', 'Bunga rafflesia tumbuh di hutan'], k: 0, s: [null, 'bukan-pokok', 'bukan-pokok', 'bukan-pokok'], b: 'Paragraf kedua membahas dua manfaat hutan: rumah bagi makhluk hidup dan penyimpan air.' },
        { m: I, l: 3, q: 'Hubungan antara hilangnya hutan dan banjir menurut teks adalah ...', o: ['Tanpa hutan, air hujan tidak terserap sehingga mudah banjir', 'Banjir menyebabkan hutan terbakar', 'Hutan yang lebat menyebabkan banjir', 'Tidak ada hubungan antara keduanya'], k: 0, s: [null, 'detail-tertukar', 'simpulan-lompat', 'simpulan-lompat'], b: 'Hutan menyerap air hujan. Jika hutan hilang, air tidak terserap sehingga banjir lebih mudah terjadi.' },
        { m: E, l: 2, q: 'Tujuan penulis pada paragraf ketiga adalah ...', o: ['Mengajak pembaca ikut menjaga hutan', 'Menjelaskan cara menebang pohon', 'Menceritakan perjalanan ke Kalimantan', 'Menjual kertas'], k: 0, s: [null, 'tujuan-teks', 'luar-teks', 'tujuan-teks'], b: 'Paragraf ketiga menjelaskan kerusakan hutan lalu menyebut langkah yang bisa kita lakukan.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Hutan hujan tropis terdapat di Papua.', true, 'detail-tertukar'], ['Hutan membantu mata air tetap mengalir saat kemarau.', true, 'detail-tertukar'], ['Hutan hilang hanya karena bencana alam.', false, 'simpulan-lompat'], ['Menggunakan kertas secukupnya dapat membantu menjaga hutan.', true, 'detail-tertukar']], b: 'Teks menyebut hutan hilang karena pembakaran dan penebangan liar, yaitu perbuatan manusia.' }
      ]
    },
    {
      id: 't32', sim: true, jenis: 'fiksi', judul: 'Biola Tua Ayah',
      isi: [
        'Di sudut kamar Laras tersimpan biola tua milik almarhum ayahnya. Kayunya sudah kusam dan satu senarnya putus. Setiap kali melihatnya, Laras teringat suara biola yang dulu mengiringi tidurnya.',
        'Laras ingin belajar bermain biola, tetapi ibu belum punya uang untuk memperbaikinya. Laras lalu menabung uang jajannya. Setiap pulang sekolah, ia juga membantu Bu Ningsih menjual kue di pasar. Empat bulan kemudian, tabungannya cukup untuk membeli senar baru.',
        'Pak Wira, tukang reparasi alat musik, memeriksa biola itu dengan cermat. "Ini biola yang bagus. Ayahmu merawatnya dengan baik," katanya. Ia memperbaikinya tanpa meminta upah. "Upahnya cukup kau mainkan satu lagu untukku nanti," katanya sambil tersenyum.',
        'Enam bulan kemudian, Laras berdiri di depan toko Pak Wira. Ia memainkan lagu yang dulu sering dimainkan ayahnya. Matanya berkaca-kaca, tetapi bibirnya tersenyum.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa kerusakan biola tua milik ayah Laras?', o: ['Kayunya kusam dan satu senarnya putus', 'Badan biolanya patah', 'Biolanya hilang', 'Semua senarnya putus'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'detail-tertukar'], b: 'Paragraf pertama: kayunya sudah kusam dan satu senarnya putus.' },
        { m: T, l: 2, q: 'Berapa lama Laras menabung sampai uangnya cukup?', o: ['Empat bulan', 'Enam bulan', 'Satu tahun', 'Dua minggu'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: empat bulan kemudian tabungannya cukup. "Enam bulan" adalah waktu sampai Laras bermain di depan toko.' },
        { m: I, l: 2, q: 'Mengapa Laras sangat ingin memperbaiki biola itu?', o: ['Biola itu mengingatkannya pada ayahnya', 'Ia ingin menjual biola itu', 'Ia disuruh guru musiknya', 'Ia ingin ikut lomba di pasar'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Biola itu milik almarhum ayah dan mengingatkan Laras pada suara biola yang mengiringi tidurnya.' },
        { m: I, l: 3, q: 'Kalimat "Matanya berkaca-kaca, tetapi bibirnya tersenyum" menunjukkan perasaan Laras yang ...', o: ['haru karena rindu ayah sekaligus bahagia', 'marah kepada Pak Wira', 'sakit mata karena debu', 'takut salah memainkan lagu'], k: 0, s: [null, 'luar-teks', 'makna-harfiah', 'simpulan-lompat'], b: 'Laras sedih karena teringat ayahnya, tetapi bahagia karena berhasil memainkan lagu itu.' },
        { m: E, l: 2, q: 'Watak Pak Wira dalam cerita adalah ...', o: ['murah hati', 'serakah', 'pemarah', 'pelupa'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Pak Wira memperbaiki biola tanpa meminta upah.' },
        { m: E, l: 3, q: 'Pesan yang paling sesuai dengan cerita adalah ...', o: ['Usaha yang sungguh-sungguh dapat mewujudkan keinginan', 'Biola harus disimpan di sudut kamar', 'Tukang reparasi tidak boleh meminta upah', 'Berjualan kue di pasar itu melelahkan'], k: 0, s: [null, 'pesan-dangkal', 'simpulan-lompat', 'pesan-dangkal'], b: 'Laras menabung dan bekerja sampai ia bisa memperbaiki dan memainkan biola ayahnya.' }
      ]
    },
    {
      id: 't33', sim: true, jenis: 'informasi', judul: 'Tabel Gizi Bekal Sekolah',
      isi: [
        'Ibu Guru meminta siswa membandingkan empat menu bekal. Data kandungan gizinya dalam satu porsi tampak pada tabel.',
        tabel(['Menu', 'Energi (kkal)', 'Protein (g)', 'Gula (g)'], [['Nasi, telur, dan sayur bayam', '450', '18', '3'], ['Roti isi selai cokelat', '380', '7', '22'], ['Nasi goreng dan kerupuk', '520', '11', '5'], ['Mi instan dan sosis', '490', '10', '4']]),
        'Anak usia sekolah membutuhkan protein untuk pertumbuhan. Gula sebaiknya tidak dikonsumsi berlebihan karena dapat merusak gigi. Menu yang baik mengandung cukup protein dan sedikit gula.'
      ],
      soal: [
        { m: T, l: 1, q: 'Menu mana yang mengandung gula paling banyak?', o: ['Roti isi selai cokelat', 'Nasi, telur, dan sayur bayam', 'Nasi goreng dan kerupuk', 'Mi instan dan sosis'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Roti isi selai cokelat mengandung 22 gram gula, paling banyak.' },
        { m: T, l: 2, q: 'Berapa kandungan energi nasi goreng dan kerupuk?', o: ['520 kkal', '490 kkal', '450 kkal', '11 kkal'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Baris ketiga tabel: nasi goreng dan kerupuk 520 kkal.' },
        { m: I, l: 2, q: 'Menu yang paling sesuai dengan saran pada paragraf terakhir adalah ...', o: ['Nasi, telur, dan sayur bayam', 'Roti isi selai cokelat', 'Nasi goreng dan kerupuk', 'Mi instan dan sosis'], k: 0, s: [null, 'simpulan-lompat', 'simpulan-lompat', 'simpulan-lompat'], b: 'Nasi, telur, dan sayur punya protein paling banyak (18 g) dan gula paling sedikit (3 g).' },
        { m: I, l: 3, q: 'Mengapa menu dengan energi paling besar belum tentu menu terbaik?', o: ['Karena yang dinilai juga kandungan protein dan gula', 'Karena energi berbahaya bagi anak', 'Karena tabel itu salah', 'Karena nasi goreng mahal'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Menurut teks, menu baik mengandung cukup protein dan sedikit gula. Energi bukan satu-satunya ukuran.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Roti isi selai cokelat memiliki protein paling sedikit.', true, 'detail-tertukar'], ['Mi instan dan sosis mengandung gula lebih banyak daripada nasi goreng.', false, 'detail-tertukar'], ['Semua menu mengandung lebih dari 400 kkal.', false, 'detail-tertukar'], ['Gula berlebihan dapat merusak gigi.', true, 'detail-tertukar']], b: 'Mi instan 4 g gula, nasi goreng 5 g. Roti hanya 380 kkal, jadi tidak semua menu di atas 400 kkal.' },
        { m: E, l: 2, q: 'Kalimat berikut yang merupakan <b>fakta</b> berdasarkan tabel adalah ...', o: ['Nasi goreng dan kerupuk mengandung 11 gram protein.', 'Roti selai cokelat adalah bekal paling lezat.', 'Semua anak pasti suka mi instan.', 'Sayur bayam rasanya kurang enak.'], k: 0, s: [null, 'fakta-opini', 'fakta-opini', 'fakta-opini'], b: 'Angka protein dapat dibuktikan dari tabel. Pilihan lain adalah pendapat.' }
      ]
    },
    {
      id: 't34', sim: true, jenis: 'fiksi', judul: 'Rapat Kelas yang Ribut',
      isi: [
        'Kelas 6A harus memilih tema pentas seni akhir tahun. Rapat dipimpin Sinta, ketua kelas. Baru lima menit, suasana sudah ribut. Galang ingin drama, Mira ingin tari, dan Yoga berteriak ingin band.',
        'Sinta mengetuk meja tiga kali. "Kalau semua bicara bersamaan, tidak ada yang terdengar," katanya. Ia meminta setiap usulan dijelaskan paling lama satu menit, lalu dipilih dengan mengangkat tangan.',
        'Ternyata drama menang tipis. Yoga cemberut. Sinta lalu mengusulkan drama yang diiringi musik band, dengan tarian di bagian pembuka. Yoga dan Mira saling pandang, lalu tersenyum. Galang langsung mencatat siapa saja yang akan menjadi pemain.'
      ],
      soal: [
        { m: T, l: 1, q: 'Tema apa yang diusulkan Mira?', o: ['Tari', 'Drama', 'Band', 'Paduan suara'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf pertama: Mira ingin tari.' },
        { m: T, l: 2, q: 'Bagaimana cara rapat memilih tema?', o: ['Dengan mengangkat tangan', 'Dengan undian', 'Dengan ditentukan oleh guru', 'Dengan lomba antarusulan'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Sinta meminta usulan dipilih dengan mengangkat tangan.' },
        { m: I, l: 2, q: 'Mengapa Sinta mengetuk meja tiga kali?', o: ['Untuk menenangkan rapat yang ribut', 'Karena ia marah kepada Yoga', 'Karena rapat sudah selesai', 'Untuk memulai lagu band'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'makna-harfiah'], b: 'Rapat sedang ribut. Sinta mengetuk meja agar semua tenang dan mendengar.' },
        { m: I, l: 3, q: 'Mengapa Yoga dan Mira akhirnya tersenyum?', o: ['Karena usulan mereka tetap mendapat tempat dalam pentas', 'Karena usulan mereka menang', 'Karena rapat dibatalkan', 'Karena Galang tidak ikut pentas'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Sinta menggabungkan drama dengan musik band (usulan Yoga) dan tarian (usulan Mira).' },
        { m: E, l: 2, q: 'Sikap Sinta sebagai ketua kelas adalah ...', o: ['adil dan mampu mencari jalan tengah', 'mementingkan usulannya sendiri', 'membiarkan rapat ribut', 'mudah menyerah'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Sinta mengatur rapat dengan tertib dan menggabungkan usulan agar semua puas.' },
        { m: E, l: 3, t: 'pgk', q: 'Pilih <b>semua</b> cara bermusyawarah yang baik dari cerita.', o: ['Bergantian menyampaikan pendapat', 'Memilih dengan suara terbanyak', 'Mencari jalan tengah agar semua dihargai', 'Berteriak agar usulan didengar', 'Cemberut saat usulan kalah'], k: [0, 1, 2], s: [null, null, null, 'watak-salah', 'watak-salah'], b: 'Bergantian bicara, memilih bersama, dan mencari jalan tengah adalah cara musyawarah yang baik.' }
      ]
    },
    {
      id: 't35', sim: true, jenis: 'informasi', judul: 'Siaga Banjir di Rumah',
      isi: [
        'Banjir sering terjadi saat musim hujan, terutama di daerah dataran rendah dan dekat sungai. Banjir dapat merusak rumah, menyebarkan penyakit, dan membahayakan nyawa. Karena itu, setiap keluarga perlu bersiap sebelum banjir datang.',
        'Sebelum banjir, simpan dokumen penting dalam kantong plastik kedap air dan siapkan tas siaga berisi senter, obat-obatan, makanan kering, dan air minum. Pastikan pula seluruh anggota keluarga mengetahui jalur menuju tempat pengungsian.',
        'Saat banjir, matikan aliran listrik dari meteran dan segera pindah ke tempat yang lebih tinggi. Jangan berjalan atau bermain di arus air karena arus yang tampak tenang pun bisa menyeret tubuh. Setelah banjir surut, bersihkan rumah dengan sabun dan minum hanya air yang sudah dimasak.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa yang harus dilakukan terhadap listrik saat banjir?', o: ['Mematikan aliran listrik dari meteran', 'Menyalakan semua lampu', 'Mencabut lampu satu per satu', 'Menyiram meteran dengan air'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf ketiga: matikan aliran listrik dari meteran.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> isi tas siaga yang disebut dalam teks.', o: ['Senter', 'Obat-obatan', 'Makanan kering', 'Mainan', 'Bantal'], k: [0, 1, 2], s: [null, null, null, 'luar-teks', 'luar-teks'], b: 'Tas siaga berisi senter, obat-obatan, makanan kering, dan air minum.' },
        { m: I, l: 2, q: 'Ide pokok paragraf kedua adalah ...', o: ['Persiapan yang dilakukan sebelum banjir', 'Cara membersihkan rumah setelah banjir', 'Penyebab terjadinya banjir', 'Daerah yang sering banjir'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'detail-tertukar'], b: 'Paragraf kedua berisi persiapan sebelum banjir: dokumen, tas siaga, dan jalur pengungsian.' },
        { m: I, l: 3, q: 'Mengapa kita dilarang bermain di arus air banjir walaupun tampak tenang?', o: ['Arus itu tetap bisa menyeret tubuh', 'Air banjir terlalu dingin', 'Kita bisa kehilangan tas siaga', 'Air banjir berwarna cokelat'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'makna-harfiah'], b: 'Teks menyebut arus yang tampak tenang pun bisa menyeret tubuh.' },
        { m: E, l: 3, q: 'Urutan isi teks tersebut adalah ...', o: ['bahaya banjir, persiapan sebelum banjir, tindakan saat dan setelah banjir', 'tindakan saat banjir, penyebab banjir, tas siaga', 'cara membersihkan rumah, bahaya banjir, jalur pengungsian', 'jalur pengungsian, listrik, dokumen penting'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'bukan-pokok'], b: 'Paragraf 1: bahaya banjir. Paragraf 2: sebelum banjir. Paragraf 3: saat dan setelah banjir.' },
        { m: E, l: 2, q: 'Tujuan teks tersebut adalah ...', o: ['Memberi petunjuk agar keluarga siap menghadapi banjir', 'Menakut-nakuti warga dekat sungai', 'Menceritakan banjir di kota tertentu', 'Mengiklankan senter dan obat'], k: 0, s: [null, 'tujuan-teks', 'luar-teks', 'tujuan-teks'], b: 'Teks berisi langkah-langkah bersiap menghadapi banjir.' }
      ]
    },
    {
      id: 't36', sim: true, jenis: 'fiksi', judul: 'Robot Kardus Adit',
      isi: [
        'Sekolah mengadakan lomba membuat karya dari barang bekas. Adit bertekad membuat robot yang bisa menggerakkan tangan. Ia mengumpulkan kardus, tutup botol, sedotan, dan benang.',
        'Percobaan pertama gagal karena tangan robot terlalu berat dan jatuh. Percobaan kedua, benangnya putus. Adit hampir menyerah ketika kakaknya, Bang Raka, melihat gambarnya. "Coba pakai sedotan sebagai pipa, lalu masukkan benang ke dalamnya. Gerakannya akan lebih ringan," saran Bang Raka.',
        'Adit mencoba lagi sampai larut malam. Kali ini, ketika benang ditarik, tangan robot terangkat pelan. Adit bersorak. Di hari lomba, robotnya tidak menjadi juara pertama, tetapi para juri memuji idenya. Adit pulang dengan sertifikat "Karya Paling Kreatif" dan tekad untuk membuat robot yang lebih baik.'
      ],
      soal: [
        { m: T, l: 1, q: 'Mengapa percobaan pertama Adit gagal?', o: ['Tangan robot terlalu berat dan jatuh', 'Benangnya putus', 'Kardusnya basah', 'Ia kehabisan sedotan'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: percobaan pertama gagal karena tangan robot terlalu berat. Benang putus terjadi pada percobaan kedua.' },
        { m: T, l: 2, q: 'Apa saran Bang Raka kepada Adit?', o: ['Memakai sedotan sebagai pipa untuk benang', 'Membeli robot mainan', 'Mengganti kardus dengan kayu', 'Berhenti ikut lomba'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Bang Raka menyarankan sedotan sebagai pipa, lalu benang dimasukkan ke dalamnya.' },
        { m: I, l: 2, q: 'Kata <b>bertekad</b> pada paragraf pertama paling dekat maknanya dengan ...', o: ['berkemauan kuat', 'bercanda', 'ragu-ragu', 'terpaksa'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'makna-harfiah'], b: 'Bertekad berarti mempunyai kemauan yang kuat.' },
        { m: I, l: 3, q: 'Mengapa Adit tetap senang walaupun tidak juara pertama?', o: ['Idenya dihargai dan ia mendapat sertifikat karya paling kreatif', 'Ia tidak peduli pada lomba', 'Ia mendapat hadiah uang paling besar', 'Robotnya dibeli juri'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Juri memuji ide Adit dan ia mendapat sertifikat "Karya Paling Kreatif".' },
        { m: E, l: 2, q: 'Watak Adit yang paling tampak adalah ...', o: ['pantang menyerah', 'sombong', 'pemalas', 'penakut'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Adit terus mencoba walaupun gagal dua kali.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Adit membuat robot dari barang bekas.', true, 'detail-tertukar'], ['Robot Adit menjadi juara pertama.', false, 'detail-tertukar'], ['Adit mencoba membuat robot lebih dari dua kali.', true, 'detail-tertukar'], ['Bang Raka membuatkan robot untuk Adit.', false, 'simpulan-lompat']], b: 'Robot Adit tidak juara pertama. Bang Raka hanya memberi saran, Adit sendiri yang membuatnya.' }
      ]
    },
    {
      id: 't37', sim: true, jenis: 'informasi', judul: 'Kalender Tanam Padi Desa Sukamulya',
      isi: [
        'Kelompok tani Desa Sukamulya menanam padi dua kali setahun. Mereka mengikuti kalender tanam agar sawah mendapat cukup air dan hama tidak menyerang bersamaan.',
        tabel(['Kegiatan', 'Musim tanam I', 'Musim tanam II'], [['Menyemai benih', 'November', 'April'], ['Menanam bibit', 'Desember', 'Mei'], ['Memupuk', 'Januari', 'Juni'], ['Panen', 'Maret', 'Agustus']]),
        'Pada bulan September dan Oktober sawah diistirahatkan. Petani menanam kacang hijau agar tanah kembali subur dan siklus hama terputus.'
      ],
      soal: [
        { m: T, l: 1, q: 'Pada bulan apa petani memanen padi musim tanam I?', o: ['Maret', 'Agustus', 'Januari', 'Desember'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Tabel baris "Panen", kolom musim tanam I: Maret.' },
        { m: T, l: 2, q: 'Kegiatan apa yang dilakukan pada bulan Mei?', o: ['Menanam bibit', 'Menyemai benih', 'Memupuk', 'Panen'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Bulan Mei ada di baris "Menanam bibit", musim tanam II.' },
        { m: I, l: 2, q: 'Berapa bulan jarak antara menyemai benih dan panen pada musim tanam II?', o: ['Empat bulan', 'Dua bulan', 'Lima bulan', 'Enam bulan'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'detail-tertukar'], b: 'Menyemai April, panen Agustus. Dari April ke Agustus ada empat bulan.' },
        { m: I, l: 3, q: 'Mengapa petani menanam kacang hijau pada bulan September dan Oktober?', o: ['Agar tanah kembali subur dan hama tidak terus berkembang', 'Karena kacang hijau lebih mahal daripada padi', 'Karena sawah kekurangan air sepanjang tahun', 'Agar bisa panen padi tiga kali'], k: 0, s: [null, 'luar-teks', 'simpulan-lompat', 'simpulan-lompat'], b: 'Paragraf terakhir: agar tanah kembali subur dan siklus hama terputus.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Petani Sukamulya menanam padi dua kali setahun.', true, 'detail-tertukar'], ['Pemupukan musim tanam I dilakukan pada bulan Juni.', false, 'detail-tertukar'], ['Pada bulan Oktober sawah tidak ditanami padi.', true, 'detail-tertukar'], ['Kalender tanam dibuat oleh pemerintah pusat.', false, 'luar-teks']], b: 'Pemupukan musim I pada bulan Januari. Teks tidak menyebut siapa pembuat kalender.' },
        { m: E, l: 2, q: 'Manfaat kalender tanam menurut teks adalah ...', o: ['Sawah mendapat cukup air dan hama tidak menyerang bersamaan', 'Petani bisa libur sepanjang tahun', 'Harga beras menjadi murah', 'Padi tumbuh tanpa pupuk'], k: 0, s: [null, 'luar-teks', 'simpulan-lompat', 'luar-teks'], b: 'Paragraf pertama menyebut tujuan mengikuti kalender tanam.' }
      ]
    },
    {
      id: 't38', sim: true, jenis: 'fiksi', judul: 'Burung Gagak yang Ingin Berbulu Merak',
      isi: [
        'Seekor gagak iri melihat burung-burung merak yang bulunya berwarna-warni. Ia mengumpulkan bulu merak yang rontok, lalu menyelipkannya di antara bulu hitamnya. "Sekarang aku secantik mereka," katanya bangga.',
        'Gagak meninggalkan teman-temannya dan bergabung dengan kawanan merak. Namun, para merak segera tahu bahwa ia bukan merak. Mereka mencabuti bulu pinjaman itu dan mengusirnya.',
        'Dengan malu, gagak kembali ke kawanan gagak. Ternyata teman-temannya juga menolaknya. "Kau sendiri yang merasa terlalu baik untuk kami," kata seekor gagak tua. Sejak itu, gagak belajar menerima dirinya apa adanya.'
      ],
      soal: [
        { m: T, l: 1, q: 'Apa yang dilakukan gagak agar terlihat seperti merak?', o: ['Menyelipkan bulu merak di antara bulunya', 'Mewarnai bulunya dengan cat', 'Mencabuti bulu hitamnya', 'Meminta bulu kepada merak'], k: 0, s: [null, 'luar-teks', 'detail-tertukar', 'luar-teks'], b: 'Gagak mengumpulkan bulu merak yang rontok lalu menyelipkannya di antara bulunya.' },
        { m: I, l: 2, q: 'Mengapa kawanan gagak juga menolak gagak itu?', o: ['Karena gagak itu sebelumnya meninggalkan mereka dengan sombong', 'Karena bulunya masih berwarna-warni', 'Karena gagak itu tersesat', 'Karena kawanan gagak takut kepada merak'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'luar-teks'], b: 'Gagak tua berkata, "Kau sendiri yang merasa terlalu baik untuk kami."' },
        { m: I, l: 3, q: 'Kata <b>bulu pinjaman</b> pada paragraf kedua bermakna ...', o: ['bulu merak yang bukan milik gagak', 'bulu yang dibeli di pasar', 'bulu yang akan dikembalikan besok', 'bulu gagak yang dicat'], k: 0, s: [null, 'makna-harfiah', 'makna-harfiah', 'luar-teks'], b: 'Bulu itu bukan milik gagak, melainkan bulu merak yang ia pakai.' },
        { m: E, l: 2, q: 'Watak gagak di awal cerita adalah ...', o: ['iri dan sombong', 'rendah hati', 'penolong', 'pemberani'], k: 0, s: [null, 'watak-salah', 'watak-salah', 'watak-salah'], b: 'Gagak iri pada merak lalu meninggalkan temannya karena merasa lebih cantik.' },
        { m: E, l: 3, q: 'Amanat dalam cerita tersebut adalah ...', o: ['Terimalah diri sendiri dan jangan sombong kepada teman', 'Bulu merak lebih indah daripada bulu gagak', 'Jangan memungut bulu yang rontok', 'Burung harus hidup berkelompok'], k: 0, s: [null, 'pesan-dangkal', 'pesan-dangkal', 'pesan-dangkal'], b: 'Gagak akhirnya belajar menerima dirinya apa adanya setelah kehilangan teman karena kesombongannya.' },
        { m: E, l: 3, t: 'pgk', q: 'Pilih <b>semua</b> akibat dari perbuatan gagak.', o: ['Diusir oleh kawanan merak', 'Ditolak oleh kawanan gagak', 'Merasa malu', 'Menjadi raja burung', 'Mendapat bulu baru dari merak'], k: [0, 1, 2], s: [null, null, null, 'luar-teks', 'detail-tertukar'], b: 'Gagak diusir merak, ditolak kawanannya, dan merasa malu.' }
      ]
    },
    {
      id: 't39', sim: true, jenis: 'informasi', judul: 'Mengapa Kita Perlu Tidur Cukup?',
      isi: [
        'Tidur bukan sekadar beristirahat. Saat tidur, otak menyimpan hal-hal yang kita pelajari pada siang hari menjadi ingatan. Tubuh juga memperbaiki sel-sel yang rusak dan menghasilkan hormon pertumbuhan.',
        'Anak usia 6 sampai 12 tahun membutuhkan tidur sekitar 9 sampai 12 jam setiap malam. Anak yang kurang tidur biasanya sulit berkonsentrasi, mudah marah, dan lebih sering sakit.',
        'Salah satu penyebab anak kurang tidur adalah bermain gawai sebelum tidur. Cahaya dari layar membuat otak mengira hari masih siang sehingga rasa kantuk datang terlambat. Karena itu, sebaiknya gawai dimatikan satu jam sebelum tidur.'
      ],
      soal: [
        { m: T, l: 1, q: 'Berapa lama anak usia 6 sampai 12 tahun sebaiknya tidur setiap malam?', o: ['Sekitar 9 sampai 12 jam', 'Sekitar 6 jam', 'Sekitar 4 sampai 5 jam', 'Lebih dari 15 jam'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf kedua: sekitar 9 sampai 12 jam setiap malam.' },
        { m: T, l: 2, t: 'pgk', q: 'Pilih <b>semua</b> akibat kurang tidur yang disebut dalam teks.', o: ['Sulit berkonsentrasi', 'Mudah marah', 'Lebih sering sakit', 'Tubuh menjadi lebih tinggi', 'Nafsu makan hilang'], k: [0, 1, 2], s: [null, null, null, 'luar-teks', 'luar-teks'], b: 'Teks menyebut sulit berkonsentrasi, mudah marah, dan lebih sering sakit.' },
        { m: I, l: 2, q: 'Mengapa tidur cukup membantu kita belajar?', o: ['Karena saat tidur otak menyimpan pelajaran menjadi ingatan', 'Karena saat tidur kita bermimpi tentang pelajaran', 'Karena tidur membuat kita tidak perlu belajar', 'Karena tidur membuat mata lebih terang'], k: 0, s: [null, 'luar-teks', 'simpulan-lompat', 'luar-teks'], b: 'Paragraf pertama: saat tidur, otak menyimpan hal yang dipelajari menjadi ingatan.' },
        { m: I, l: 3, q: 'Fira bermain gawai sampai pukul 22.00, lalu sulit tidur. Penyebabnya menurut teks adalah ...', o: ['Cahaya layar membuat rasa kantuk datang terlambat', 'Fira terlalu banyak makan', 'Kamar Fira terlalu dingin', 'Fira sudah tidur siang 9 jam'], k: 0, s: [null, 'luar-teks', 'luar-teks', 'luar-teks'], b: 'Paragraf ketiga: cahaya layar membuat otak mengira masih siang sehingga kantuk datang terlambat.' },
        { m: E, l: 2, q: 'Saran penulis dalam teks adalah ...', o: ['Mematikan gawai satu jam sebelum tidur', 'Bermain gawai sampai mengantuk', 'Tidur kurang dari enam jam', 'Belajar sepanjang malam'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Kalimat terakhir: sebaiknya gawai dimatikan satu jam sebelum tidur.' },
        { m: E, l: 3, q: 'Kalimat yang merupakan <b>opini</b> adalah ...', o: ['Menurut Rani, tidur siang adalah kegiatan paling menyenangkan.', 'Anak usia sekolah membutuhkan tidur sekitar 9 sampai 12 jam.', 'Saat tidur, tubuh memperbaiki sel-sel yang rusak.', 'Cahaya layar dapat membuat kantuk datang terlambat.'], k: 0, s: [null, 'fakta-opini', 'fakta-opini', 'fakta-opini'], b: 'Kalimat "Menurut Rani ... paling menyenangkan" adalah pendapat. Kalimat lain berisi informasi yang dapat dibuktikan.' }
      ]
    },
    {
      id: 't40', sim: true, jenis: 'fiksi', judul: 'Jembatan Bambu',
      isi: [
        'Jembatan bambu di Desa Air Jernih hanyut terbawa banjir. Anak-anak dari seberang sungai terpaksa memutar sejauh tujuh kilometer untuk sampai ke sekolah. Banyak yang datang terlambat dan kelelahan.',
        'Pak Kades mengumpulkan warga. Ada yang mengusulkan menunggu bantuan dari kota, tetapi itu bisa memakan waktu berbulan-bulan. Mbah Darmo, sesepuh desa, berdiri. "Dulu jembatan itu kita bangun bersama. Kita pun bisa membangunnya lagi," katanya.',
        'Keesokan harinya, para bapak menebang bambu di kebun desa, para ibu menyiapkan makanan, dan anak-anak membawakan tali ijuk. Dalam lima hari, jembatan baru berdiri lebih kokoh. Pada pagi pertama, anak-anak menyeberang sambil bernyanyi.'
      ],
      soal: [
        { m: T, l: 1, q: 'Berapa jauh anak-anak harus memutar setelah jembatan hanyut?', o: ['Tujuh kilometer', 'Lima kilometer', 'Satu kilometer', 'Tujuh meter'], k: 0, s: [null, 'detail-tertukar', 'luar-teks', 'detail-tertukar'], b: 'Paragraf pertama: memutar sejauh tujuh kilometer.' },
        { m: T, l: 2, q: 'Apa yang dibawa anak-anak untuk membantu membangun jembatan?', o: ['Tali ijuk', 'Bambu', 'Makanan', 'Paku besi'], k: 0, s: [null, 'detail-tertukar', 'detail-tertukar', 'luar-teks'], b: 'Paragraf ketiga: anak-anak membawakan tali ijuk.' },
        { m: I, l: 2, q: 'Mengapa warga tidak menunggu bantuan dari kota?', o: ['Karena bantuan bisa datang berbulan-bulan kemudian', 'Karena kota menolak membantu', 'Karena warga tidak suka orang kota', 'Karena jembatan tidak penting'], k: 0, s: [null, 'simpulan-lompat', 'luar-teks', 'luar-teks'], b: 'Menunggu bantuan dari kota bisa memakan waktu berbulan-bulan, sementara anak-anak terus kesulitan.' },
        { m: I, l: 3, q: 'Kalimat "anak-anak menyeberang sambil bernyanyi" menunjukkan perasaan ...', o: ['gembira karena perjalanan ke sekolah kembali mudah', 'takut karena jembatan bergoyang', 'lelah setelah memutar jauh', 'sedih karena jembatan lama hanyut'], k: 0, s: [null, 'simpulan-lompat', 'detail-tertukar', 'detail-tertukar'], b: 'Bernyanyi menunjukkan rasa gembira. Mereka tidak perlu memutar jauh lagi.' },
        { m: E, l: 2, q: 'Nilai yang paling menonjol dalam cerita adalah ...', o: ['gotong royong', 'persaingan', 'kemewahan', 'kesendirian'], k: 0, s: [null, 'pesan-dangkal', 'luar-teks', 'luar-teks'], b: 'Seluruh warga bekerja bersama sesuai tugasnya untuk membangun jembatan.' },
        { m: E, l: 3, t: 'bs', q: BS, p: [['Jembatan baru selesai dalam lima hari.', true, 'detail-tertukar'], ['Mbah Darmo mengusulkan menunggu bantuan dari kota.', false, 'detail-tertukar'], ['Para ibu ikut membantu dengan menyiapkan makanan.', true, 'detail-tertukar'], ['Jembatan baru dibuat dari besi.', false, 'luar-teks']], b: 'Mbah Darmo justru mengajak warga membangun sendiri, dan jembatan baru dibuat dari bambu.' }
      ]
    }
  ];
  BARU.forEach(function (b) { TKA.BACAAN.push(b); });

  // ===================== PEMBUAT SOAL TEKSTUAL =====================
  var KEG = [
    ['Lomba Mewarnai', 'aula sekolah', 'krayon dan alas meja'],
    ['Pentas Seni Kelas 6', 'halaman sekolah', 'kostum dan alat musik'],
    ['Pemeriksaan Gigi Gratis', 'ruang UKS', 'sikat gigi dan kartu pelajar'],
    ['Jalan Sehat Keluarga', 'lapangan desa', 'topi dan botol minum'],
    ['Bazar Buku Bekas', 'perpustakaan sekolah', 'buku bekas dan kantong belanja'],
    ['Lomba Kebersihan Kelas', 'setiap ruang kelas', 'sapu dan kain lap'],
    ['Pelatihan Pramuka', 'lapangan sekolah', 'tali dan tongkat'],
    ['Penanaman Pohon', 'tepi sungai desa', 'cangkul dan bibit pohon']
  ];
  var TEMPAT_LAIN = ['kantin sekolah', 'balai desa', 'masjid sekolah', 'ruang guru', 'gedung olahraga', 'taman kota'];
  var HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];
  var BARANG_LAIN = ['payung dan jas hujan', 'bola dan raket', 'gunting dan lem', 'piring dan sendok', 'kamera dan tripod'];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juli', 'Agustus', 'September', 'Oktober', 'November'];
  function biPengumuman(r, lv) {
    var U = TKA.util, k = U.pick(r, KEG), hari = U.shuffle(r, HARI.slice()), tgl = U.ri(r, 2, 27), bln = U.pick(r, BULAN);
    var jam = U.ri(r, 7, 13), jamS = jam + U.ri(r, 2, 3), batas = U.ri(r, 1, tgl - 1 > 1 ? tgl - 1 : 1);
    var pj = U.pick(r, ['Bu Rina', 'Pak Anton', 'Bu Desi', 'Pak Yusuf']);
    var pad = function (n) { return (n < 10 ? '0' : '') + n + '.00'; };
    var tempatLain = U.shuffle(r, TEMPAT_LAIN.slice());
    var teks = '<div class="bacaan-mini"><b>PENGUMUMAN</b><br>Diberitahukan kepada seluruh murid bahwa sekolah akan mengadakan <b>' + k[0] + '</b>.<br>' +
      'Hari, tanggal: ' + hari[0] + ', ' + tgl + ' ' + bln + '<br>Waktu: pukul ' + pad(jam) + ' - ' + pad(jamS) + '<br>Tempat: ' + k[1] + '<br>' +
      'Perlengkapan: ' + k[2] + '<br>Pendaftaran paling lambat tanggal ' + batas + ' ' + bln + ' kepada ' + pj + '.</div>';
    var tanya = U.pick(r, lv >= 2 ? ['batas', 'tempat', 'bawa', 'selesai'] : ['hari', 'tempat', 'bawa', 'mulai']), q, benar, salah;
    if (tanya === 'hari') { q = 'Pada hari apa kegiatan itu dilaksanakan?'; benar = hari[0]; salah = [[hari[1], 'luar-teks'], [hari[2], 'luar-teks'], [hari[3], 'luar-teks']]; }
    else if (tanya === 'tempat') { q = 'Di mana kegiatan itu dilaksanakan?'; benar = k[1]; salah = [[tempatLain[0], 'luar-teks'], [tempatLain[1], 'luar-teks'], [tempatLain[2], 'luar-teks']]; }
    else if (tanya === 'bawa') { var lain = U.shuffle(r, BARANG_LAIN.slice()); q = 'Apa yang perlu dibawa peserta?'; benar = k[2]; salah = [[lain[0], 'luar-teks'], [lain[1], 'luar-teks'], [lain[2], 'luar-teks']]; }
    else if (tanya === 'mulai') { q = 'Pukul berapa kegiatan itu dimulai?'; benar = 'Pukul ' + pad(jam); salah = [['Pukul ' + pad(jamS), 'detail-tertukar'], ['Pukul ' + pad(jam + 1), 'luar-teks'], ['Pukul ' + pad(jam - 1), 'luar-teks']]; }
    else if (tanya === 'selesai') { q = 'Pukul berapa kegiatan itu selesai?'; benar = 'Pukul ' + pad(jamS); salah = [['Pukul ' + pad(jam), 'detail-tertukar'], ['Pukul ' + pad(jamS + 1), 'luar-teks'], ['Pukul ' + pad(jamS - 1 === jam ? jamS + 2 : jamS - 1), 'luar-teks']]; }
    else { q = 'Paling lambat kapan murid harus mendaftar?'; benar = 'Tanggal ' + batas + ' ' + bln; salah = [['Tanggal ' + tgl + ' ' + bln, 'detail-tertukar'], ['Tanggal ' + (tgl + 1) + ' ' + bln, 'luar-teks'], ['Tanggal ' + (batas === 1 ? tgl + 2 : batas - 1) + ' ' + bln, 'luar-teks']]; }
    return U.mk(r, { mapel: 'bi', materi: 'tekstual', level: lv, gen: 'biPengumuman', teks: teks + q, benar: benar, salah: salah,
      bahas: 'Cari jawabannya langsung di pengumuman. ' + (tanya === 'batas' ? 'Tanggal pendaftaran (' + batas + ' ' + bln + ') berbeda dengan tanggal kegiatan (' + tgl + ' ' + bln + ').' : tanya === 'selesai' || tanya === 'mulai' ? 'Waktu kegiatan: pukul ' + pad(jam) + ' sampai ' + pad(jamS) + '.' : 'Jawabannya: ' + benar + '.') });
  }
  var KEGIATAN_EKSKUL = ['Pramuka', 'Tari', 'Futsal', 'Melukis', 'Paduan suara', 'Robotik', 'Silat'];
  var HARI_SEKOLAH = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  function biJadwal(r, lv) {
    var U = TKA.util, eks = U.shuffle(r, KEGIATAN_EKSKUL.slice()).slice(0, 4), hari = U.shuffle(r, HARI_SEKOLAH.slice()).slice(0, 4);
    var jam = eks.map(function () { return U.pick(r, ['13.00 - 14.30', '14.00 - 15.30', '15.00 - 16.00', '13.30 - 15.00']); });
    var pel = U.shuffle(r, ['Pak Bambang', 'Bu Sari', 'Kak Dimas', 'Bu Wulan', 'Pak Hendra']).slice(0, 4);
    var tb = '<table class="tb"><tr><th>Ekstrakurikuler</th><th>Hari</th><th>Jam</th><th>Pelatih</th></tr>' + eks.map(function (e, i) { return '<tr><td>' + e + '</td><td>' + hari[i] + '</td><td>' + jam[i] + '</td><td>' + pel[i] + '</td></tr>'; }).join('') + '</table>';
    var i = U.ri(r, 0, 3), sisa = [0, 1, 2, 3].filter(function (x) { return x !== i; });
    var hariKosong = HARI_SEKOLAH.filter(function (h) { return hari.indexOf(h) < 0; })[0];
    var q, benar, salah;
    if (lv === 1) { q = 'Pada hari apa latihan ' + eks[i] + '?'; benar = hari[i]; salah = sisa.map(function (j) { return [hari[j], 'detail-tertukar']; }); }
    else if (lv === 2) { q = 'Siapa pelatih ekstrakurikuler yang berlatih pada hari ' + hari[i] + '?'; benar = pel[i]; salah = sisa.map(function (j) { return [pel[j], 'detail-tertukar']; }); }
    else { q = 'Rafi hanya bisa ikut ekstrakurikuler pada hari ' + hari[i] + ' atau ' + hariKosong + '. Ekstrakurikuler yang bisa ia ikuti adalah ...'; benar = eks[i]; salah = sisa.map(function (j) { return [eks[j], 'detail-tertukar']; }); }
    return U.mk(r, { mapel: 'bi', materi: 'tekstual', level: lv, gen: 'biJadwal', teks: 'Perhatikan jadwal ekstrakurikuler berikut.' + tb + q, benar: benar, salah: salah,
      bahas: 'Baca tabel per baris. ' + eks[i] + ' berlatih hari ' + hari[i] + ' bersama ' + pel[i] + '.' + (lv === 3 ? ' Tidak ada ekstrakurikuler pada hari ' + hariKosong + '.' : '') });
  }
  TKA.GEN_BI.tekstual = [biPengumuman, biJadwal];
})(typeof window !== 'undefined' ? window : globalThis);
