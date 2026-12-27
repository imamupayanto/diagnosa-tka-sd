# Dokter TKA (SD & SMP)

Aplikasi web persiapan **Tes Kemampuan Akademik (TKA) SD & SMP** 100 hari dengan cara kerja seperti dokter: **periksa** (diagnosa), temukan **pola kesalahan**, beri **resep** latihan harian 15 menit, lalu **kontrol** berkala. Disusun oleh **Imam Upayanto, M.Pd.**

Aplikasi berjalan sebagai web statis (HTML, CSS, JavaScript) di GitHub Pages dengan dukungan **offline-first** (PWA Service Worker) serta sinkronisasi ringan ke **Supabase** untuk hasil cek gratis, kunci 2 perangkat, manajemen admin, dan portal pantau orang tua.

## URL Live (`tka.imamupayanto.web.id`)

| Halaman | URL | Fungsi |
|---|---|---|
| **Aplikasi SD** | `/` | Cek Kilat 12 soal gratis + program penuh 100 hari TKA SD |
| **Aplikasi SMP** | `/smp/` | Cek Kilat 12 soal gratis + program penuh 100 hari TKA SMP |
| **Landing Page** | `/landing/` | Halaman penawaran, pratinjau pelajaran, perbandingan, & funnel CTWA |
| **Pantau Orang Tua** | `/pantau/` | Portal real-time di HP orang tua (`?kode=XXXX-XXXX`, read-only) |
| **Web Admin** | `/admin/` | Dashboard 1 pintu ber-PIN (4 tab): Hasil Cek Gratis, Kode Akses, Edit LP (kiri–kanan + Live Preview), & Panduan CS |
| **Editor Landing Page** | `/admin/landing.html` | Editor manual LP mandiri (juga terintegrasi langsung di tab 3 `/admin/`) |
| **Panduan & Simulasi CS** | `/admin/panduan-cs.html` | SOP CS, bank template WA (auto-update harga), 5 simulasi chat, FAQ, & kuis CS baru |
| **Kelas Khusus SD (Siswa)** | `/kelas/` | Versi terpisah untuk 33 siswa kelas khusus (pilih nama + kode akses pribadi, langsung akses penuh) |
| **Admin Kelas Khusus** | `/kelas/admin.html` | Dashboard guru/admin ber-PIN untuk memantau perkembangan seluruh 33 siswa + ekspor CSV |

## Perkembangan & Fitur Saat Ini (`sw.js` versi `tkasd-65`)

- **Cek Kilat Gratis & Sertifikat Sementara:**
  - 12 soal awal (Matematika + B. Indonesia HOTS) dengan 1 pelajaran contoh gratis.
  - Form identitas (Nama, Kota asal, No. WA dengan dukungan parameter `?wa=`) + **Sertifikat Sementara** (kartu HTML & ekspor PNG 1080×1350).
  - Hasil otomatis tersimpan ke Supabase (`hasil_tes`) untuk follow-up admin.
- **Aktivasi Kode Akses (SD & SMP, Maks. 2 Perangkat):**
  - 500 hash kode akses SHA-256 (kode asli tidak disimpan di repo publik).
  - 1 kode berlaku untuk **SD & SMP**, dikunci maksimal **2 perangkat** via RPC Supabase (`aktivasi_kode`).
  - Saat aktivasi, siswa/orang tua mengisi data singkat (Nama, No. WA, Kota) yang **otomatis tercatat** di Web Admin, lalu langsung melihat **Layar Panduan Singkat** di dalam aplikasi.
- **Portal Pantau Orang Tua (`/pantau/`):**
  - Progres belajar anak otomatis tersinkron ke Supabase (`progres_anak`) setiap kali selesai latihan/tes.
  - Orang tua bisa pantau dari HP sendiri tanpa pinjam HP anak dan tanpa mengurangi jatah 2 perangkat: status belajar hari ini, perkembangan nilai Matematika & B. Indonesia, streak & total misi, 3 materi fokus minggu ini + saran praktis, peta penguasaan materi, dan 5 riwayat belajar terbaru.
- **Web Admin (`/admin/`):**
  - **Tab Hasil Cek Gratis:** pantau hasil tes awal, generator link `?pembeli&wa=...`, dan tombol 1-klik Follow-up WA.
  - **Tab Kode Akses:** pantau status setiap kode (`Belum aktif 0/2`, `Aktif 1/2`, `Penuh 2/2`), identitas pembeli otomatis/manual, tombol **Salin Tutorial WA** (otomatis isi kode + link `/pantau/`), **Cek H+7**, dan **Reset HP**.

## Struktur Folder

| Path | Isi |
|---|---|
| `index.html`, `js/`, `css/` | Aplikasi Dokter TKA SD (diagnosa, latihan harian, Ruang Belajar, Try Out cetak PDF) |
| `smp/` | Aplikasi Dokter TKA SMP (struktur setara SD, materi & soal SMP) |
| `landing/` | Landing Page utama (`index.html`, `isi-bawaan.js`) |
| `pantau/` | Portal Pantau Orang Tua real-time (`index.html`) |
| `admin/` | Dashboard Admin (`index.html`) |
| `supabase/` | Skema SQL & RPC Supabase (`hasil_tes.sql`, `aktivasi_kode.sql`, `kode_admin_schema.sql`, `pantau_ortu.sql`) |
| `js/sha256.js`, `js/kode.js` | Verifikasi kode akses (hanya menyimpan hash SHA-256, bukan kode asli) |
| `sw.js`, `manifest.webmanifest` | Service Worker offline cache & manifest PWA |

> **Keamanan:** Daftar kode akses asli **tidak pernah** disimpan di repositori publik ini. Data kode asli untuk Admin tersimpan di tabel privat Supabase (`daftar_kode_admin`) dengan RLS aktif dan hanya dapat diakses melalui RPC ber-PIN admin.

## Menjalankan Lokal

```bash
python3 -m http.server 8000
```

Buka `http://localhost:8000` (SD), `http://localhost:8000/smp/` (SMP), `http://localhost:8000/landing/`, `http://localhost:8000/pantau/`, atau `http://localhost:8000/admin/`.
