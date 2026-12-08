# Uji Keamanan Dasar — Iterasi 3

**Penguji:** M. Affan Afyga (QA Lead Iterasi 3)
**Tanggal:** 8 Desember 2026
**Kode yang diuji:** `4492a99` (`main` setelah PR #22, #23, #24)
**Lingkungan:** Node.js v24.18.0 — Express asli + mock Supabase in-memory
**Berkas uji:** `SatwaRentall/backend/tests/security-iter3.test.mjs`
**Perintah:** `cd SatwaRentall/backend && node --test tests/security-iter3.test.mjs`

## Metode

File `.env` Supabase tidak tersedia di repositori, sehingga pengujian dijalankan
terhadap **kode asli** (routes, controller, middleware, bcrypt, JWT) dengan
**database tiruan di memori**. Logika validasi, hash password, proteksi role,
dan pengecekan kepemilikan pesanan tetap memakai kode aplikasi sebenarnya.

Hash password juga sudah pernah diverifikasi langsung di Supabase tim pada
Iterasi 1 (`AUTH-07` di `test_api.txt`: kolom password diawali `$2b$`).

## Hasil Ringkas

```
tests 19
pass 19
fail 0
duration_ms ~2189
```

### A. Keamanan akun dan sesi

| Kode | Skenario | Hasil |
|------|----------|-------|
| SEC-01 | Password tersimpan sebagai hash bcrypt (`$2a$/$2b$`), bukan teks asli | Lulus |
| SEC-02 | Respons login tidak membocorkan field `password` | Lulus |
| SEC-05 | Token palsu/rusak ditolak (401) | Lulus |
| SEC-09 | Email berisi SQL injection (`'; DROP TABLE users;--`) ditolak (400), tabel tetap utuh | Lulus |
| SEC-10 | Username berisi tag HTML tidak membuat server crash | Lulus |
| SEC-11 | Body kosong dan tipe data salah ditolak (400) | Lulus |

### B. Proteksi role admin

| Kode | Skenario | Hasil |
|------|----------|-------|
| SEC-03 | User biasa ditolak di `GET /api/users`, `GET /api/bookings/all`, `POST /api/vehicles` (403) | Lulus |
| SEC-04 | Admin bisa mengakses endpoint admin; password tidak ikut terkirim | Lulus |

### C. Akses pesanan milik orang lain

| Kode | Skenario | Hasil |
|------|----------|-------|
| SEC-06 | User A tidak bisa membayar pesanan User B (403), status pesanan B tidak berubah | Lulus |
| SEC-07 | `GET /api/bookings/me` hanya mengembalikan pesanan milik sendiri | Lulus |
| SEC-08 | Status pembayaran di luar daftar (`"hacked"`) ditolak (400) | Lulus |

## Temuan

| Temuan | Keparahan | Issue | Status |
|--------|-----------|-------|--------|
| Pemilik pesanan masih bisa menandai pesanannya sendiri lunas (`set_status_to: "paid"`) | Tinggi | #11 | Open (belum diperbaiki) |
| Guard halaman `/admin` membaca role dari `localStorage` yang bisa diubah user | Sedang | #25 | Open (Issue baru) |
| Username/password belum punya batas panjang maksimum | Rendah | #26 | Open (Issue baru) |

Catatan untuk temuan guard `/admin`: walaupun tampilan admin bisa dibuka
setelah `localStorage` diubah, seluruh endpoint admin tetap membalas **403**
untuk token user biasa (dibuktikan SEC-03), sehingga tidak ada data yang bocor.

## Regresi Bug Iterasi 1–2

| Kode | Issue | Skenario | Hasil |
|------|-------|----------|-------|
| REG-01 | #6 | Register body kosong tidak lagi membuat server crash (400, server tetap hidup) | Lulus |
| REG-02 | #7 | Register menolak email tidak valid dan password < 6 karakter (400) | Lulus |
| REG-03 | #8 | `total_price` dihitung server (2 hari x Rp100.000 = Rp200.000), nilai klien diabaikan | Lulus |
| REG-04 | #9 | Tanggal selesai sebelum tanggal mulai ditolak (400) | Lulus |
| REG-05 | #10 | Sewa ganda unit & tanggal sama ditolak (409) | Lulus |

Kelima Issue di atas sudah diverifikasi beres dan ditutup dengan tautan bukti
pada berkas uji ini.

## Kesimpulan

- **11 skenario keamanan** berjalan sesuai harapan.
- **5 bug lama** (#6, #7, #8, #9, #10) terbukti sudah diperbaiki.
- **3 temuan** dicatat sebagai Issue: #11 (Tinggi), #25 (Sedang), #26 (Rendah).
- Tidak ditemukan kebocoran password maupun akses data pesanan antar-user.

## Bukti untuk Laporan Akhir

1. Berkas uji: `SatwaRentall/backend/tests/security-iter3.test.mjs`.
2. Output: 19 test lulus, 0 gagal.
3. Daftar Issue: #11, #25, #26 (temuan) dan #6–#10 (ditutup).
4. Screenshot tambahan yang disarankan: tab Application → Local Storage saat
   mengubah role (bukti temuan #25) dan response 403 dari endpoint admin.

> Catatan: skenario `TC-01` s.d. `TC-06` dijalankan terpisah oleh T. M. Deryal
> Rasky dan tidak tercakup dalam dokumen ini.
