# Dokumentasi Validasi Bentrok Jadwal & Stok Booking (Iterasi 2 — Syarat TC-02)

Dokumen ini menjelaskan kontrak API pengecekan bentrok jadwal & stok di backend agar mudah digunakan oleh tim frontend (**Blessly Silaban**, **M. Abid Alfakhri Seniawan**, **Michael Garcia Ginting**) maupun tim QA (**T. M. Deryal Rasky**, **Juan Carlos Simanungkalit**).

## 1. Aturan Bisnis Pengecekan Bentrok Jadwal & Stok

Dua rentang tanggal sewa inklusif `[existing_start, existing_end]` dan `[new_start, new_end]` dinyatakan **bentrok (overlap)** apabila memenuhi:

```text
existing_start <= new_end  AND  existing_end >= new_start
```

- **Status booking yang mengunci unit/akun:** `booking_status IN ('booked', 'active')` dengan `payment_status IS NULL OR payment_status <> 'failed'`.
- **Status yang tidak mengunci:** `completed`, `cancelled`, dan `payment_status = 'failed'`.
- **Stok:** Jika tabel `vehicles`/`game_accounts` belum memiliki kolom `stock`, setiap item diperlakukan sebagai `1` unit unik (`stock = 1`). Jika kolom `stock` ditambahkan di masa depan, booking ditolak saat `jumlah_booking_bentrok >= stock`.
- **Validasi tanggal:** Format wajib `YYYY-MM-DD`, `end_date >= start_date`, dan `start_date >= hari ini (WIB)`.

## 2. Kontrak Endpoint

### A. `POST /api/bookings` (Memerlukan Bearer JWT)

1. **Mode Single-Item (Kompatibel penuh dengan `Booking.jsx` & `BookingGame.jsx`):**
   ```json
   {
     "vehicle_id": 10,
     "start_date": "2026-12-20",
     "end_date": "2026-12-22",
     "total_price": 1050000
   }
   ```
   *(Atau ganti `vehicle_id` dengan `game_account_id` berupa UUID.)*

2. **Mode Multi-Item Keranjang Belanja (Siap untuk integrasi Cart):**
   ```json
   {
     "items": [
       { "vehicle_id": 10, "start_date": "2026-12-20", "end_date": "2026-12-22" },
       { "game_account_id": "d53355c2-134f-4c08-b802-f76992d9185d", "start_date": "2026-12-20", "end_date": "2026-12-21" }
     ]
   }
   ```
   - Jika `items` kosong → `400 Bad Request` (`"Keranjang belanja tidak boleh kosong."`).
   - Jika ada item bentrok antar sesama isi keranjang atau bentrok dengan database → `409 Conflict` (all-or-nothing, tidak ada insert parsial).
   - `availability.durationDays` dan `availability.item.price_per_day` sudah dikembalikan oleh helper `checkItemAvailability`, sehingga perhitungan harga sisi server dapat langsung memanfaatkannya tanpa query ulang ke Supabase.

**Kode Status HTTP:**
- `201 Created` — Booking berhasil dibuat.
- `400 Bad Request` — Input tidak lengkap, format tanggal salah, tanggal terbalik, atau tanggal lampau.
- `404 Not Found` — `vehicle_id` atau `game_account_id` tidak ditemukan di database.
- `409 Conflict` — Unit/akun sudah disewa pada tanggal yang beririsan atau stok habis.

Contoh response `409 Conflict`:
```json
{
  "msg": "\"Toyota Avanza 1.5 G TSS\" sudah disewa pada rentang tanggal 2026-12-20 s.d. 2026-12-22. Silakan pilih tanggal atau unit lain.",
  "conflicts": [
    {
      "booking_code": "BK-20261208-1234",
      "start_date": "2026-12-20",
      "end_date": "2026-12-22",
      "booking_status": "booked"
    }
  ]
}
```

### B. `GET /api/bookings/availability` (Publik)

Mengecek ketersediaan jadwal sebelum submit form/checkout:
```text
GET /api/bookings/availability?vehicle_id=10&start_date=2026-12-20&end_date=2026-12-22
GET /api/bookings/availability?game_account_id=<uuid>&start_date=2026-12-20&end_date=2026-12-22
```

## 3. Cara Menjalankan Unit & Skenario Uji TC-02

Jalankan dari dalam folder `SatwaRentall/backend`:

```bash
node --test tests/bookingConflict.test.js
```
