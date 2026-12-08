# 🐾 SatwaRentall — Platform E-Commerce Penyewaan Kendaraan & Akun Game

**SatwaRentall** adalah aplikasi web *e-commerce* full-stack yang dikembangkan sebagai proyek mata kuliah **PKPL** oleh **Kelompok 3**. Platform ini menyediakan layanan penyewaan **Kendaraan** dan **Akun Game** yang dilengkapi dengan sistem deteksi konflik jadwal (*booking conflict prevention*), keranjang belanja, pembayaran via QRIS, serta dasbor manajemen untuk Admin.

---

## 👥 Anggota Kelompok 3

| No | Nama Lengkap | NIM |
| :-: | :--- | :--- |
| 1 | M. Abid Alfakhri Seniawan | `241401084` |
| 2 | Rendy Januarta | `241401090` |
| 3 | Rekhi Wirya Adjie | `241401099` |
| 4 | M Affan Afyga | `241401141` |
| 5 | Michael Garcia | `241401069` |
| 6 | Juan Carlos | `241401117` |
| 7 | Blessly Silaban | `241401060` |
| 8 | Cristoval Pratama Siahaan | `241401057` |
| 9 | El Fahreza Sufi | `241401042` |
| 10 | Christein Akadojuanrich Habayaki Purba | `241401012` |
| 11 | Zidan Ruriano | `241401063` |
| 12 | T M Deryal Rasky | `241401120` |

---

## ✨ Fitur Utama

### 👤 Pengguna (Customer)
* **Autentikasi & Profil:** Registrasi, login, dan manajemen profil pengguna dengan proteksi rute (*Private Route*).
* **Katalog Kendaraan & Akun Game:** Menjelajahi daftar kendaraan dan akun game lengkap dengan halaman detail masing-masing item.
* **Sistem Pemesanan & Anti-Konflik:** Pemesanan kendaraan maupun akun game yang terintegrasi dengan pengecekan ketersediaan jadwal otomatis (*booking availability & conflict detection*).
* **Keranjang Belanja (Cart):** Menyimpan item yang ingin disewa sebelum melakukan proses checkout.
* **Pembayaran QRIS:** Halaman pembayaran terintegrasi dengan dukungan gambar QRIS.
* **Riwayat Pesanan (Orders):** Memantau status penyewaan yang sedang berjalan maupun yang telah selesai.

### 🛡️ Administrator
* **Dasbor Admin:** Panel khusus admin untuk mengelola katalog kendaraan, katalog akun game, serta memantau dan mengelola seluruh pesanan pengguna.

---

## 🛠️ Teknologi yang Digunakan

* **Frontend:** React, Vite, CSS, Supabase JS Client
* **Backend:** Node.js, Express.js, Supabase
* **Database & Auth:** Supabase
* **Deployment:** Vercel (`backend/vercel.json`)

---

## 📂 Struktur Proyek

```text
pkpl_ecommerce/
├── CHANGELOG.md
└── SatwaRentall/
    ├── package.json                  # Konfigurasi root & script dev
    ├── scripts/
    │   └── dev.mjs                   # Script untuk menjalankan frontend & backend bersamaan
    ├── docs/
    │   └── catatan-rilis.md          # Dokumentasi catatan rilis proyek
    ├── backend/                      # Server API (Node.js & Express)
    │   ├── config/                   # Konfigurasi Supabase
    │   ├── controllers/              # Logic untuk Auth, Booking, Vehicle, GameAccount, User
    │   ├── docs/                     # Dokumentasi integrasi konflik booking
    │   ├── middleware/               # Middleware autentikasi
    │   ├── routes/                   # Endpoint REST API
    │   ├── scripts/                  # Seeder untuk Admin & Katalog data
    │   ├── tests/                    # Unit/Integration test (bookingConflict.test.js)
    │   ├── utils/                    # Utilitas pengecekan ketersediaan booking
    │   ├── server.js                 # Entry point backend
    │   └── vercel.json               # Konfigurasi deployment Vercel
    └── satwa-rental-client/          # Aplikasi Frontend (React + Vite)
        ├── public/                   # Aset publik & banner
        └── src/
            ├── assets/               # Aset internal (termasuk QRIS)
            ├── components/           # Komponen UI (Nav, Cards, AddToCart, PrivateRoute)
            ├── context/              # AuthContext
            ├── lib/                  # Inisialisasi Supabase client
            ├── pages/                # Halaman aplikasi (Home, Vehicles, GameAccounts, Admin, dll.)
            └── utils/                # Utilitas penyimpanan keranjang (cartStorage.js)
```

---

## 🚀 Cara Menjalankan Proyek (Lokal)

### Prasyarat
Pastikan kamu sudah menginstal:
* [Node.js](https://nodejs.org/) (disarankan versi LTS)
* npm (sudah termasuk dalam Node.js)
* Akun & proyek [Supabase](https://supabase.com/)

### 1. Clone Repositori
```bash
git clone https://github.com/rendymanurung/pkpl_ecommerce.git
cd pkpl_ecommerce/SatwaRentall
```

### 2. Instalasi Dependensi
Instal dependensi untuk *root*, *backend*, dan *frontend*:
```bash
# Di folder SatwaRentall/
npm install

# Instal dependensi backend
cd backend
npm install

# Instal dependensi frontend
cd ../satwa-rental-client
npm install
```

### 3. Konfigurasi Environment Variables (`.env`)
Buat file `.env` pada folder `backend/` dan `satwa-rental-client/` sesuai kebutuhan konfigurasi Supabase dan API lokal kamu.

Contoh untuk `backend/.env`:
```env
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_service_or_anon_key
JWT_SECRET=your_jwt_secret
```

Contoh untuk `satwa-rental-client/.env`:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=http://localhost:5000
```

### 4. Seeding Data (Opsional)
Jika ingin mengisi data awal untuk akun Admin dan Katalog ke database, kamu dapat menjalankan script seeder di dalam folder `backend/`:
```bash
cd SatwaRentall/backend
node scripts/seedAdmin.js
node scripts/seedCatalog.js
```
*(Lihat `backend/scripts/README.md` untuk detail lebih lanjut mengenai seeding).*

### 5. Menjalankan Aplikasi
Kamu dapat menjalankan backend dan frontend secara bersamaan dari folder `SatwaRentall/`:
```bash
cd SatwaRentall
npm run dev
```
Atau jalankan secara terpisah di dua terminal berbeda:
* **Backend:** `cd SatwaRentall/backend && npm start`
* **Frontend:** `cd SatwaRentall/satwa-rental-client && npm run dev`

---

## 🧪 Pengujian (Testing)

Proyek ini dilengkapi dengan pengujian untuk memastikan tidak terjadinya konflik jadwal pemesanan (*booking conflict*). Untuk menjalankan pengujian pada backend:

```bash
cd SatwaRentall/backend
npm test
```
*(Atau jalankan langsung file pengujian di `backend/tests/bookingConflict.test.js`)*.

---

## 📄 Dokumentasi Tambahan
* [Catatan Rilis](SatwaRentall/docs/catatan-rilis.md)
* [Dokumentasi Integrasi Konflik Booking](SatwaRentall/backend/docs/BOOKING_CONFLICT_INTEGRATION.md)
* [Panduan Seeder Backend](SatwaRentall/backend/scripts/README.md)
