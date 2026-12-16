# Dokter TKA SD

Aplikasi web persiapan TKA SD 100 hari dengan cara kerja dokter: **periksa** (tes diagnosa), temukan **pola kesalahan**, beri **resep** latihan harian, lalu **kontrol** setiap 2 minggu. Dibuat oleh Imam Upayanto.

Aplikasi ini berupa file statis (HTML, CSS, JavaScript) tanpa server. Semua data anak tersimpan di browser perangkatnya. Setelah dibuka sekali, aplikasi bisa dipakai tanpa internet.

## Isi folder

| File | Isi |
|---|---|
| `index.html` | Halaman utama aplikasi |
| `css/style.css` | Tampilan |
| `js/dasar.js` | Fungsi dasar (angka acak, format angka, pembuat soal) |
| `js/materi.js` | 9 materi, 36 pola kesalahan dan resepnya |
| `js/soal-mat.js` | 30 pola pembuat soal Matematika (angka acak, jadi soal tidak pernah habis) |
| `js/soal-mat2.js` | Pola tambahan: soal cerita, penalaran, tampak depan/atas/samping, Benar/Salah. Generator di luar kisi-kisi TKA SD tidak didaftarkan |
| `js/soal-bi.js` | 15 teks bacaan (150–200 kata) dengan 75 soal Bahasa Indonesia, plus soal fakta/opini dan makna kata |
| `js/soal-bi2.js` | 25 teks tambahan (tabel, pengumuman, surat, cerita) dan 3 puisi. Semua teks bacaan 150–200 kata sesuai kisi-kisi resmi (kecuali tabel dan pengumuman). 10 teks (t31 sampai t40) khusus simulasi dan tidak muncul di latihan harian. Juga pembuat soal pengumuman dan jadwal acak |
| `js/engine.js` | Diagnosa, kesehatan materi, perkiraan nilai, jadwal 100 hari, dosis harian, lencana |
| `js/app.js` | Semua layar aplikasi |
| `js/sha256.js`, `js/kode.js` | Pemeriksa kode akses (hanya berisi sidik kode, bukan kodenya) |
| `sw.js`, `manifest.webmanifest`, `img/` | Fitur offline dan ikon (bisa dipasang di layar HP) |
| `font/nunito-latin.woff2` | Huruf Nunito (lisensi SIL Open Font License, boleh dipakai dan dibagikan) |
| `font/jakarta-latin.woff2` | Huruf Plus Jakarta Sans untuk judul dan angka (lisensi SIL Open Font License) |

Folder `diagnosa-tka-sd-PRIVAT` (terpisah) berisi daftar kode akses asli. **Jangan pernah diunggah.**

## Mencoba di laptop

Buka `index.html` langsung di Chrome, atau jalankan server kecil di folder ini:

```
python -m http.server 8000
```

lalu buka http://localhost:8000. Masukkan salah satu kode dari `daftar-kode.txt` di folder PRIVAT.

## Memasang di internet

**Pilihan A, GitHub Pages (gratis, repo harus publik di akun gratis):**
1. Buat repo baru, unggah isi folder ini (bukan folder PRIVAT).
2. Settings > Pages > Source: Deploy from a branch > `main` / root.
3. Alamatnya menjadi `https://NAMA-AKUN.github.io/NAMA-REPO/`.

Karena repo publik, siapa pun bisa melihat kode aplikasinya. Daftar kode akses tetap aman karena yang diunggah hanya sidiknya.

**Pilihan B, Netlify (gratis, repo boleh privat):** sambungkan repo privat ke Netlify, atau seret folder ini ke https://app.netlify.com/drop.

Domain sendiri bisa ditambahkan belakangan di pengaturan Pages atau Netlify.

## Mode uji tanpa kode

Saat ini `js/setelan.js` berisi `TKA.TANPA_KODE = true`, jadi aplikasi bisa dibuka tanpa kode akses untuk uji coba. **Sebelum dijual, ubah menjadi `false`** dan naikkan `VERSI` di `sw.js`.

### Alur jualan

- `landing/` adalah halaman iklan Meta. Arahkan iklan ke `https://tka.imamupayanto.web.id/landing/`.
- Cek kilat gratis (12 soal, ±15 menit) untuk semua orang; pemeriksaan lengkap 18 soal sisanya terbuka setelah membeli. Pengunjung dari browser Facebook/Instagram diajak pindah ke Chrome/Safari, dan hasilnya ikut pindah. Program harian, materi, kontrol, dan simulasi terbuka setelah kode akses dimasukkan.
- Setelah pemeriksaan, orang tua melihat halaman hasil dengan tombol WhatsApp yang sudah berisi hasil anaknya.
- Nomor WhatsApp, harga, harga coret, dan syarat garansi diatur di `js/setelan.js` (`TKA.JUAL`). Nomor saat ini masih dummy.
- Untuk melihat tampilan calon pembeli selama mode uji, buka aplikasi dengan `?pembeli` di akhir alamat.
- Meta Pixel (1517149710293025, milik Bibit Sehat) terpasang penuh di `landing/index.html`: PageView, Lead, Contact, InitiateCheckout. Di aplikasi pixel hanya dimuat dari layar orang tua lewat `TKA.lacakOrtu`: ViewContent (halaman harga), InitiateCheckout (tombol WhatsApp beli), Purchase (kode akses dimasukkan). Layar anak tidak boleh memanggil pixel (aturan Meta untuk anak di bawah 13 tahun).

## Menambah kode akses

1. Buka `buat-kode.html` di folder PRIVAT (dobel klik).
2. Tempel isi `js/kode.js` yang sekarang, isi jumlah kode baru, klik **Buat kode**.
3. Simpan daftar kode baru, lalu ganti isi `js/kode.js` dengan teks yang muncul.
4. Naikkan `VERSI` di `sw.js` (misalnya `tkasd-2`), lalu unggah ulang.

## Setiap kali mengubah aplikasi

Naikkan `VERSI` di `sw.js`. Tanpa itu, HP yang pernah membuka aplikasi tetap memakai versi lama dari penyimpanan offline.

## Foto pembuat

Simpan foto persegi bernama `img/foto-imam.jpg`. Selama file itu belum ada, aplikasi menampilkan inisial "IU".

## Ruang Belajar

30 pelajaran singkat (js/pelajaran.js): inti konsep, 2 contoh langkah demi langkah yang dibuka satu per satu, kesalahan umum, tips, lalu latihan 3 soal. Setiap pola kesalahan terhubung ke satu pelajaran. Pelajaran muncul di menu Belajar, di umpan balik saat jawaban salah, di Peta Materi, dan sebagai saran sebelum misi jika materi terlemah masih merah.

## Dua sudut pandang

- **Siswa** melihat misi harian, nilai perkiraan dengan target 2 minggu, peta materi berwarna, dan pilihan latihan tambahan (dosis susulan maksimal 1 per hari, ulangi soal yang salah, tantangan campuran). Soal yang salah muncul lagi setelah 1, 3, dan 7 hari.
- **Orang tua** membuka Dashboard Orang Tua dengan PIN 4 angka yang dibuat sendiri. Isinya posisi nilai terhadap rata-rata nasional, risiko, konsistensi belajar, dan cara mendampingi. Jika lupa PIN, PIN baru bisa dibuat dengan memasukkan kode akses pembelian.

## Batasan yang perlu diketahui

- PIN orang tua hanya penghalang ringan agar anak tidak membuka halaman orang tua, bukan pengaman data.

- Satu kode bisa dipakai di beberapa perangkat. Mengunci kode ke satu perangkat butuh server dan akun layanan tambahan.
- Data tersimpan di browser. Jika riwayat browser dihapus, progres hilang. Karena itu ada **kode simpan progres** di menu Pengaturan untuk cadangan dan pindah perangkat.
- Tanggal libur semester, Ramadhan, dan Lebaran masih perkiraan dan bisa diubah anak atau orang tua di Pengaturan.
- Perkiraan nilai adalah gambaran dari hasil latihan, bukan jaminan nilai TKA.
- Bukan produk resmi Kemendikdasmen.

## Tryout mingguan (Supabase)

- Database: proyek Supabase "imamupayanto's Project". Tabel `tryout_skor` dan dua fungsi (`kirim_tryout`, `papan_tryout`) sudah dipasang dari `supabase/tryout.sql`.
- Alamat proyek dan kunci publik ada di `js/setelan.js` (`TKA.SUPABASE`). Kunci publik memang boleh terlihat. Jangan memasang kunci `service_role` di aplikasi.
- Selama `TANPA_KODE = true`, aplikasi memakai papan "uji" yang terpisah dan boleh diulang. Setelah diubah ke `false`, tryout hanya dibuka Sabtu 00.00 sampai Minggu 23.59 WIB, sekali per perangkat, dan papan tampil setelah 10 peserta.
- Paket gratis Supabase menjeda proyek yang tidak dipakai sekitar seminggu. Jika papan peringkat tidak bisa dimuat, buka dasbor Supabase dan aktifkan lagi proyeknya.

## Gambar pratinjau link

- `img/bagikan.png` (1200 × 630) tampil saat link dibagikan di WhatsApp atau Facebook.
- Alamatnya ditulis lengkap di `index.html` dan `landing/index.html` (bagian `og:image` dan `og:url`). Jika nanti pindah ke domain sendiri, ganti alamat itu juga.
