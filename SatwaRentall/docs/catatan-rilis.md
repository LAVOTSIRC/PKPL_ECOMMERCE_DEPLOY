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

_Belum dirilis._

---

## v1.0-iter3 (Iterasi 3)

_Belum dirilis._

---

## v1.0-final (Iterasi 4)

_Belum dirilis._
