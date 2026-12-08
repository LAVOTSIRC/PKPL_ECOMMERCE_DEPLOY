# Catatan Rilis SatwaRentall

Dokumen ini mencatat perubahan penting, hasil pengujian, dan temuan bug pada
setiap iterasi proyek **SatwaRentall** (PKPL Kelompok 3 Kelas C).

---

## v1.0-iter1 (Iterasi 1)

**Tanggal rilis:** 8 Desember 2026
**Fokus:** Fondasi data, aturan sewa, keamanan login/admin, dan katalog.

### Ringkasan

Iterasi 1 menyiapkan fondasi aplikasi: data katalog yang lebih banyak di
database, halaman Aturan Sewa yang jelas, proteksi rute `/admin`, validasi
input autentikasi, serta dokumentasi pengujian API. Seluruh Pull Request
Iterasi 1 sudah digabung ke `main` sebelum tag ini dibuat.

### Perubahan

1. **Penambahan data kendaraan & akun game di database**
   - Menambah skrip seeding katalog ke Supabase (11 kendaraan/barang dan
     6 akun game, total 17 item) beserta akun `admin` untuk demo.
   - Menambahkan `npm run seed:catalog` dan `npm run seed:admin` agar data
     bisa disiapkan ulang dengan mudah.
2. **Perbaikan halaman Aturan Sewa (`Terms.jsx`)**
   - Isi aturan sewa dibuat lebih jelas dan mudah dibaca.
   - Rute `/admin` dikunci di `PrivateRoute.jsx` sehingga user biasa tidak
     bisa membuka halaman admin.
3. **Validasi input register & login**
   - Menambahkan pengecekan input kosong dan format email di backend.
   - Memperketat akses `adminOnly` pada endpoint yang hanya boleh diakses admin.
4. **Dokumentasi uji API (`test_api.txt`)**
   - Mengisi skenario dan hasil pengujian endpoint akun, katalog, proteksi
     admin, dan pesanan.
5. **Perapian tampilan katalog**
   - Data katalog kendaraan dan akun game ditampilkan lebih rapi, termasuk
     pencarian di halaman katalog.

### Pull Request Iterasi 1

| PR | Judul | Penulis | Review | Status |
|----|-------|---------|--------|--------|
| #1 | feat: perbaikan katalog kendaraan dan akun game | Michael Garcia Ginting | Approved | Merged |
| #2 | Fix/terms admin protection zidan ruriano | M Zidan Ruriano | Belum ada review tercatat | Merged |
| #3 | Fix/validasi auth admin | Christein A. H. Purba | Approved | Merged |
| #4 | feat: seed data katalog kendaraan, barang, akun game, dan akun admin (Iterasi 1) | El Fahreza Sufi | Approved | Merged |
| #14 | test: isi hasil pengujian API akun, proteksi admin, katalog, dan pesanan di test_api.txt | Juan Carlos Simanungkalit | Approved | Merged |

### Hasil Pengujian API (`test_api.txt`)

| Keterangan | Jumlah |
|------------|--------|
| Total skenario | 46 |
| Lulus | 32 |
| Gagal | 10 |
| Belum diuji | 4 |
| Persentase lulus (dari 42 yang diuji) | 76,2% |

Temuan yang sudah dicatat sebagai GitHub Issues:

| Issue | Judul | Modul | Keparahan |
|-------|-------|-------|-----------|
| #5 | Endpoint riwayat pesanan dan log admin gagal HTTP 400 (PGRST200) | Pesanan | Kritis |
| #6 | Register error saat password/email kosong | Akun | Tinggi |
| #7 | Register menerima email tidak valid dan password terlalu pendek | Akun | Sedang |
| #8 | Harga total dipercaya dari klien, bisa dimanipulasi | Pesanan | Tinggi |
| #9 | Tanggal selesai sebelum tanggal mulai tetap diterima | Pesanan | Sedang |
| #10 | Sewa ganda pada unit dan tanggal yang sama tidak ditolak (TC-02) | Pesanan | Tinggi |
| #11 | Status pembayaran bisa diubah sembarang oleh pemilik pesanan | Pesanan | Tinggi |
| #12 | Endpoint publik pesanan aktif menampilkan username penyewa | Pesanan | Rendah |
| #13 | Admin bisa menyimpan kendaraan/akun game dengan harga negatif atau data kosong | Katalog | Sedang |

Ringkasan sisa bug per rilis: **1 Kritis, 4 Tinggi, 3 Sedang, 1 Rendah**
(9 Issue terbuka). Bug Kritis/Tinggi dijadwalkan selesai pada Iterasi 4.

### Audit Format Commit & Pull Request (tugas QA)

Pemeriksaan dilakukan pada seluruh commit dan PR Iterasi 1.

- **Commit:** 11 dari 12 commit sudah memakai awalan `feat:`, `fix:`,
  `docs:`, atau `test:`. Satu commit lama (`Add files via upload`) belum
  memakai awalan karena merupakan unggahan awal repositori.
- **PR:** 3 dari 5 judul PR sudah memakai awalan yang benar (#1, #4, #14).
  PR #2 dan #3 masih memakai gaya nama branch, sehingga perlu diperbaiki
  pada iterasi berikutnya.
- **Review:** PR #1, #3, #4, dan #14 sudah mendapat minimal 1 review
  (Approved). PR #2 digabung tanpa review tercatat.
- **Branch protection:** proteksi branch `main` belum diaktifkan di GitHub.
  Aturan "tidak push langsung ke `main`" baru dijalankan secara manual.

**Kesimpulan:** alur branch dan PR sudah berjalan, tetapi judul PR #2/#3,
review PR #2, dan commit awal perlu menjadi catatan perbaikan. Mulai
Iterasi 2, semua PR wajib memakai awalan pesan yang seragam dan minimal
1 review sebelum digabung.

### Catatan

- Beberapa skenario (`AUTH-05`, `BKG-10`, `KAT-07`, `KAT-08`) masih
  **BELUM DIUJI** karena bergantung pada constraint/foreign key Supabase
  asli atau pengujian tampilan frontend. Skenario ini dilanjutkan pada
  iterasi berikutnya.
- Hasil pengujian di `test_api.txt` memakai database tiruan di memori,
  sehingga hasil yang menyangkut logika kode tetap sah, tetapi isi data
  katalog perlu diverifikasi ulang dengan Supabase kelompok.

### Rencana Iterasi 2

- Menambahkan fitur keranjang belanja (`localStorage`) dan menghitung
  `total_price` di sisi server.
- Menambahkan cek bentrok jadwal/stok agar unit yang sama tidak disewa
  ganda pada tanggal yang sama.
- Merapikan alur Katalog → Keranjang → Form Sewa.
- Menutup Issue #6, #7, #8, #9, #10, dan #11 yang berkaitan dengan
  validasi serta harga pesanan.

---

## v1.0-iter2 (Iterasi 2)

**Tanggal rilis:** 8 Desember 2026
**Fokus:** Alur sewa dari katalog sampai keranjang dan perhitungan harga di server.

### Ringkasan

Iterasi 2 menyambungkan katalog dengan proses sewa: pengguna dapat menambah
kendaraan/akun game ke keranjang, lalu melanjutkan ke form sewa. Harga total
kini dihitung di server agar tidak bisa dimanipulasi dari browser, dan pesanan
yang bentrok jadwal ditolak. Seluruh Pull Request Iterasi 2 sudah digabung ke
`main` sebelum tag ini dibuat.

### Perubahan

1. **Keranjang belanja sederhana (`localStorage`)**
   - Menambahkan `Cart.jsx`, `cartStorage.js`, dan `AddToCart.jsx`.
   - Tombol "Tambah ke Keranjang" tersedia di halaman detail kendaraan dan
     akun game, dengan indikator jumlah item di navigasi.
   - Keranjang tetap tersimpan saat halaman dimuat ulang.
2. **Perhitungan `total_price` di sisi server**
   - Backend menghitung total dari `price_per_day` x jumlah hari dan
     mengabaikan nilai `total_price` yang dikirim klien.
   - Checkout mengirim daftar item dan tanggal, bukan harga dari browser.
3. **Cek bentrok jadwal dan stok**
   - Menambahkan `bookingAvailability.js` dan endpoint pengecekan
     ketersediaan.
   - `POST /api/bookings` menolak pesanan yang beririsan tanggalnya dengan
     status HTTP 409.
   - Dilengkapi unit test `bookingConflict.test.js` dan dokumen kontrak API
     `BOOKING_CONFLICT_INTEGRATION.md`.
4. **Perapian alur Katalog → Keranjang → Form Sewa**
   - Tombol checkout menolak proses jika keranjang kosong.
   - Halaman booking kendaraan dan akun game memakai data keranjang.
5. **Uji integrasi langsung ke Supabase**
   - `test_api.txt` ditambah 6 skenario Iterasi 2 (`IT2-01` s.d. `IT2-06`)
     dengan verifikasi langsung ke database tim.

### Pull Request Iterasi 2

| PR | Judul | Penulis | Review | Status |
|----|-------|---------|--------|--------|
| #16 | feat: tambah validasi bentrok jadwal dan stok booking di backend (TC-02) | El Fahreza Sufi | Approved | Merged |
| #17 | feat: tambah fitur keranjang pada detail kendaraan dan akun game | Michael Garcia Ginting | Approved | Merged |
| #18 | Feat/keranjang dan harga sewa | Blessly Silaban | Belum ada review tercatat | Merged |
| #19 | feat: implement iteration 2 frontend cart flow | M. Abid Alfakhri Seniawan | Approved | Merged |
| #20 | test/uji-integrasi-iter2 | Juan Carlos Simanungkalit | Approved | Merged |

### Hasil Pengujian Integrasi (`test_api.txt`)

| Skenario | Keterangan | Hasil |
|----------|------------|-------|
| IT2-01 | Keranjang kendaraan sampai tersimpan di Supabase | Lulus |
| IT2-02 | Keranjang akun game sampai tersimpan di Supabase | Lulus |
| IT2-03 | Nilai harga dari klien diabaikan saat simpan ke Supabase | Lulus |
| IT2-04 | Keranjang kosong ditolak | Lulus |
| IT2-05 | Cek bentrok terhadap pesanan yang sudah tersimpan | Lulus |
| IT2-06 | Pesanan tersimpan muncul di riwayat pengguna | Gagal |

**Rekap Iterasi 2: 6 skenario, 5 lulus, 1 gagal (83,3%).**

Penyebab `IT2-06` gagal adalah Issue #5 (`PGRST200`: relasi `bookings` ke
`game_accounts` tidak ditemukan pada schema cache Supabase), bukan karena
fitur keranjang. Perbaikan relasi/Supabase perlu diselesaikan pada Iterasi 3
atau 4.

### Status Bug

Seluruh 9 Issue dari Iterasi 1 masih berstatus **Open** di GitHub. Secara
fungsional, Issue #8 (manipulasi harga) dan #10 (sewa ganda) sudah ditangani
oleh perubahan Iterasi 2, tetapi Issue belum ditutup. QA perlu memverifikasi
ulang lalu menutup Issue yang sudah terbukti beres.

### Audit Format Commit & Pull Request (tugas QA)

- **Commit:** 7 dari 8 commit Iterasi 2 sudah memakai awalan `feat:`, `fix:`,
  `docs:`, atau `test:`. Satu commit (`test/uji-integrasi-iter2`) masih
  memakai gaya nama branch.
- **PR:** 3 dari 5 judul PR sudah memakai awalan yang benar (#16, #17, #19).
  PR #18 dan #20 masih memakai gaya nama branch.
- **Review:** PR #16, #17, #19, dan #20 sudah mendapat minimal 1 review
  (Approved). PR #18 digabung tanpa review tercatat.
- **Kesimpulan:** alur keranjang dan harga di server berjalan, tetapi
  konsistensi judul PR/commit dan review PR #18 perlu diperbaiki pada
  Iterasi 3.

### Rencana Iterasi 3

- Memperjelas alur checkout, pembayaran QRIS, dan riwayat pesanan.
- Memperbaiki relasi Supabase penyebab Issue #5 agar riwayat pesanan dan log
  admin berfungsi.
- Menjalankan 6 skenario uji checkout (`TC-01` s.d. `TC-06`).
- Melakukan tes keamanan dasar dan menutup Issue yang sudah beres.

---

## v1.0-iter3 (Iterasi 3)

**Tanggal rilis:** 8 Desember 2026
**Fokus:** Alur checkout QRIS, riwayat pesanan, panel admin, dan uji keamanan dasar.

### Ringkasan

Iterasi 3 melengkapi alur transaksi: checkout mengarah ke pembayaran QRIS,
status pesanan dapat diperbarui, riwayat pesanan tampil, dan admin dapat
memverifikasi pembayaran dari tab Log Pesanan. Relasi pesanan juga tidak lagi
bergantung pada join foreign key PostgREST sehingga Issue #5 dapat dihindari.
Seluruh Pull Request Iterasi 3 sudah digabung ke `main` sebelum tag ini dibuat.

### Perubahan

1. **Alur checkout QRIS dan riwayat pesanan**
   - Halaman checkout → pembayaran QRIS → riwayat pesanan disambungkan.
   - Kode booking unik, status `pending`/`paid`, dan kepemilikan pesanan
     diperiksa di backend.
   - `GET /api/bookings/me` dan `GET /api/bookings/all` memuat data relasi
     secara terpisah (bukan join PostgREST) agar tidak kena `PGRST200`.
2. **Validasi form dan kalender tanggal**
   - Menambahkan `DatePickerField.jsx` dan `dateUtils.js`.
   - Form sewa menolak tanggal/lokasi kosong dan tanggal selesai sebelum
     tanggal mulai.
3. **Panel admin**
   - Pesanan yang baru dibayar muncul di tab Log Pesanan.
   - Admin dapat menekan "Tandai Lunas" untuk memverifikasi pembayaran QRIS.
4. **Uji keamanan dasar dan regresi**
   - Menambahkan `backend/tests/security-iter3.test.mjs` (19 pengujian).
   - Mendokumentasikan hasil di `docs/qa-iterasi-3/keamanan.md`.

### Pull Request Iterasi 3

| PR | Judul | Penulis | Review | Status |
|----|-------|---------|--------|--------|
| #22 | feat: implement iteration 3 checkout QRIS and order history flow | M. Abid Alfakhri Seniawan | Approved | Merged |
| #23 | feat: improve admin booking logs and payment verification | Rekhi Wirya Adjie | Approved | Merged |
| #24 | feat: perbaiki tampilan form sewa, kalender tanggal, dan alur checkout pembayaran | Rendy Januarta Simarmata | Belum ada review tercatat | Merged |

### Hasil Uji Keamanan Dasar

Perintah: `cd SatwaRentall/backend && node --test tests/security-iter3.test.mjs`

| Keterangan | Jumlah |
|------------|--------|
| Total pengujian | 19 |
| Lulus | 19 |
| Gagal | 0 |

Cakupan: hash password bcrypt, login tidak membocorkan password, token palsu,
proteksi endpoint admin, akses/bayar pesanan user lain, status pembayaran ilegal,
input SQL injection/XSS/body kosong, serta regresi Issue #6–#10.

Temuan baru:

| Issue | Judul | Keparahan |
|-------|-------|-----------|
| #25 | Guard halaman `/admin` bisa dilewati dengan mengubah role di localStorage | Sedang |
| #26 | Username dan password tidak punya batas panjang maksimum | Rendah |

Issue yang sudah diverifikasi beres dan ditutup: **#6, #7, #8, #9, #10**.

Sisa Issue setelah Iterasi 3: **#5 (Kritis), #11 (Tinggi), #13 (Sedang),
#25 (Sedang), #12 (Rendah), #26 (Rendah)**.

Catatan: temuan #25 tidak membocorkan data karena seluruh endpoint admin tetap
membalas **403** untuk token user biasa. Skenario `TC-01` s.d. `TC-06`
dijalankan terpisah oleh T. M. Deryal Rasky dan dilampirkan pada laporan QA.

### Audit Format Commit & Pull Request (tugas QA)

- **Commit:** commit fitur Iterasi 3 memakai awalan `feat:`. Satu commit
  `fix : form pesanan dan pembayaran` memakai spasi sebelum titik dua
  (seharusnya `fix: ...`), dan satu commit `docs:` (README) di-push langsung
  ke `main` tanpa PR.
- **PR:** ketiga judul PR sudah memakai awalan `feat:`. PR #24 digabung tanpa
  review tercatat.
- **Kesimpulan:** format judul PR Iterasi 3 sudah konsisten, tetapi review
  PR #24 dan commit langsung ke `main` perlu dihindari pada Iterasi 4.

### Rencana Iterasi 4

- Menutup Issue #5 (Kritis) dan #11 (Tinggi) sampai 0 bug Kritis/Tinggi.
- Menutup temuan #25 dan #26 bila memungkinkan.
- Menjalankan uji regresi Iterasi 1–3.
- Mengukur 3 metrik kualitas (sisa bug, persentase uji lulus, waktu muat
  halaman < 2 detik) dan membuat tag `v1.0-final`.

---

## v1.0-final (Iterasi 4)

_Belum dirilis._
