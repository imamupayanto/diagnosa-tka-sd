# CONTEXT.md — Memori Bersama Dokter TKA (Sync Antar-Akun Antigravity)

> **Aturan Sync:** Setiap kali mulai sesi di akun Antigravity mana pun, jalankan `git pull` lalu baca file ini. Setiap selesai perubahan besar, perbarui bagian **Log Perubahan Terakhir** & **Status Terkini**, lalu `git push origin main`.  
> **Keamanan:** JANGAN PERNAH menaruh PIN admin, password, API secret, atau kode akses asli di file ini (repo publik).

---

## 1. Identitas Proyek & Repo
- **Produk:** Dokter TKA (SD Kelas 6 & SMP Kelas 9) — disusun oleh Imam Upayanto, M.Pd.
- **Repo:** `imamupayanto/diagnosa-tka-sd` (branch `main`, GitHub Pages)
- **Domain Live:** `https://tka.imamupayanto.web.id`
- **Git Author:** `Imam Upayanto <imamupayanto93@gmail.com>`
- **WA CS (Kak Zahra):** `6285925777271`

## 2. Status Terkini (`sw.js` versi `tkasd-64`)
- **Harga & Promo Aktif:**
  - Harga promo: **Rp78.000** (normal **Rp197.000**, diskon 60%, ±Rp780/hari)
  - Batas promo saat ini di `js/setelan.js`, `smp/js/setelan.js`, `landing/isi-bawaan.js`: `2026-12-26T23:59:59+07:00` *(perlu konfirmasi user jika ingin diperpanjang ke 31 Des 2026 / Promo Akhir Tahun)*
- **Halaman Live:**
  - Aplikasi SD: `/`
  - Aplikasi SMP: `/smp/`
  - Landing Page: `/landing/`
  - Portal Pantau Orang Tua: `/pantau/` (mendukung `?kode=XXXX-XXXX`, read-only, tidak kurangi jatah 2 perangkat)
  - Web Admin: `/admin/` (2 tab: Hasil Cek Gratis + Kelola 300 Kode Akses)
  - Panduan & Simulasi CS: `/admin/panduan-cs.html` (auto-sync harga dari `js/setelan.js?v=64`, 8 template WA, 5 simulasi chat, FAQ, kuis mini)
- **Database Supabase (sudah live & di-run user):**
  - `hasil_tes` (`supabase/hasil_tes.sql`): menyimpan hasil Cek Kilat + nama, kota, No. WA.
  - `aktivasi_kode` (`supabase/aktivasi_kode.sql`): kunci maks. 2 perangkat + auto-simpan identitas pembeli (jenjang, nama, WA, kota) ke `daftar_kode_admin`.
  - `daftar_kode_admin` (`supabase/kode_admin_schema.sql`): 300 kode baru (total 500 hash di `js/kode.js` & `smp/js/kode.js`), RLS terkunci PIN admin.
  - `progres_anak` (`supabase/pantau_ortu.sql`): auto-sync progres anak dari HP anak untuk `/pantau/`.

## 3. Aturan Kerja & Preferensi User (WAJIB DIIKUTI)
1. **Bahasa:** Bahasa Indonesia, singkat, langsung ke inti.
2. **Konfirmasi sebelum edit:** Selalu jelaskan rencana singkat & tunggu persetujuan user (`gas` / `oke`) sebelum membuat/mengubah file atau push ke GitHub (baca file / cek kode boleh langsung).
3. **Copywriting & Desain:**
   - **JANGAN** pakai kata `"Ananda"` di depan nama siswa.
   - **JANGAN** pakai tulisan `"Sertifikat Sementara"` di poster promo (di dalam aplikasi tetap ada).
   - **JANGAN** buat testimoni palsu; tunggu testimoni asli dari pembeli (H+7).
   - Di Landing Page: tombol CTA utama `"💬 Hubungi Kami"`, tombol melayang WA `"Tanya di WA"`, perbandingan vs App Soal Gratis wajib dipertahankan, kotak B2B sementara `hidden`, dan jangan tampilkan URL `/pantau/` secara terbuka di LP (cukup gambar preview `landing/img/pantau-ortu.webp`).
4. **Cache-busting:** Setiap update `js/setelan.js` atau file app, naikkan versi `VERSI` di `sw.js` dan query `?v=` pada `<script src="../js/setelan.js?v=...">` di `landing/index.html` & `admin/panduan-cs.html`.

## 4. Antrean / Hal yang Bisa Dikerjakan Berikutnya (Tunggu Arahan User)
- Perpanjang tanggal promo di `js/setelan.js`, `smp/js/setelan.js`, `landing/isi-bawaan.js`, `landing/index.html` (jika promo 26 Des sudah lewat).
- Pasang testimoni asli pembeli pertama di LP (`#testi`) setelah H+7.

## 5. Log Perubahan Terakhir
- `landing-smp` (30 Des 2026) — `/landing/` jadi khusus SMP (tanpa kata SD): tombol "Mulai Tes Gratis" ke `/smp/?pembeli&langsung` (cek kilat 12 soal langsung mulai tanpa isi nama/kota/WA), promo/kuota/testimoni/FAQ/teks/pesan WA dari admin landing (`isi.smp` di Supabase `landing_isi`), 2 tombol WA di layar hasil tes SMP (Ambil promo dengan skor, Tanya dulu), harga aplikasi SMP ikut promo admin, `sw.js` `tkasd-66`.
- `b09ee27` — Update `README.md` (tambah link Panduan CS, versi `tkasd-64`).
- `20cab6f` — Buat Web Panduan & Simulasi CS (`admin/panduan-cs.html`) + tombol di header Admin.
- `9b705aa` / `61bfcfc` / `175e23b` — Ubah harga promo jadi `Rp78.000`, guard harga lama Supabase, cache-buster `?v=64`.
- `accd645` / `e16ff53` / `af40f8b` — Semua tombol CTA LP jadi `"💬 Hubungi Kami"`, tombol melayang tetap `"Tanya di WA"`.
- `7e52767` — Hapus awalan `"Ananda"` di depan nama siswa (gambar LP, sertifikat, share WA, admin).
- `1e50bfe` — Tambah gambar preview Pantau Orang Tua (`landing/img/pantau-ortu.webp`) di LP & hide `#b2b`.
- `d9b1c92` — Buat Portal Pantau Orang Tua (`/pantau/`) + auto-sync progres dari SD & SMP.
- `64f58d1` — Auto-simpan identitas pembeli saat aktivasi kode + layar Panduan Awal di SD & SMP.
- `49dd7a4` / `2ffd7aa` — Generate 300 kode akses baru + tab Kelola Kode Akses di Web Admin.
