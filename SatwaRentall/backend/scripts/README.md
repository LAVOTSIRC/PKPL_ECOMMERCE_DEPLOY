# Skrip Seeding Database — SatwaRentall (Iterasi 1)

Folder ini berisi skrip seeding idempoten untuk mengisi data katalog (barang/kendaraan & akun game) serta memastikan ketersediaan akun `role: "admin"` di database Supabase.

## Prasyarat

Pastikan file `backend/.env` sudah terisi:

```env
PORT=5000
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_KEY=<service-role-key>
JWT_SECRET=<jwt-secret>
```

## Cara Menjalankan

Jalankan dari dalam folder `SatwaRentall/backend`:

```bash
# Menjalankan seeding katalog (vehicles + game_accounts)
npm run seed:catalog

# Memastikan minimal 1 akun role admin tersedia (password di-hash bcrypt)
npm run seed:admin

# Menjalankan keduanya sekaligus
npm run seed
```

### Kustomisasi Akun Admin via Environment Variable (Opsional)

Secara default `seedAdmin.js` membuat/memverifikasi akun admin demo (`admin@satwarental.com`). Kamu dapat menimpanya melalui environment variable berikut sebelum menjalankan `npm run seed:admin`:

- `SEED_ADMIN_USERNAME` (default: `AdminSatwa`)
- `SEED_ADMIN_EMAIL` (default: `admin@satwarental.com`)
- `SEED_ADMIN_PASSWORD` (default: `AdminSatwa2026!`)

Untuk mereset password akun admin yang sudah ada, tambahkan flag `--reset-password`:

```bash
node scripts/seedAdmin.js --reset-password
```

## Jaminan Idempotensi

- `seedCatalog.js` mengecek nama item yang sudah ada di tabel `vehicles` dan `game_accounts` sebelum melakukan `INSERT`, sehingga aman dijalankan berulang kali tanpa menciptakan duplikat.
- `seedCatalog.js` juga memperbaiki entri `specification` lama yang rusak (`["[object Object]"]`) tanpa menghapus baris data yang sudah ada.
- `seedAdmin.js` memeriksa keberadaan email di tabel `users` terlebih dahulu dan hanya meng-update bila role belum `"admin"` atau hash password belum berformat bcrypt.
