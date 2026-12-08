/**
 * Uji Keamanan Dasar Iterasi 3 — SatwaRentall
 * Penguji: M. Affan Afyga (QA Lead Iterasi 3)
 *
 * Catatan:
 * - File .env Supabase tidak tersedia di repositori, sehingga pengujian
 *   dijalankan terhadap kode asli (Express routes, controller, middleware)
 *   dengan database tiruan di memori. Logika validasi, JWT, bcrypt, dan
 *   pengecekan kepemilikan pesanan tetap memakai kode aplikasi sebenarnya.
 * - Jalankan: cd SatwaRentall/backend && node --test tests/security-iter3.test.mjs
 */

import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import bcrypt from "bcryptjs";

process.env.SUPABASE_URL = "http://127.0.0.1:54321";
process.env.SUPABASE_KEY = "test-anon-key";
process.env.JWT_SECRET = "iter3-security-test-secret";
process.env.NODE_ENV = "production";

const { default: supabase } = await import("../config/supabase.js");

/**
 * Mock Supabase in-memory yang mendukung chain query PostgREST yang dipakai
 * controller: select/insert/update/eq/neq/in/or/lte/gte/order/limit/
 * maybeSingle/single.
 */
function createMockDb(seed) {
  const db = {};
  for (const [table, rows] of Object.entries(seed)) {
    db[table] = rows.map((row) => ({ ...row }));
  }
  let nextId = 1000;

  function project(row, columns) {
    if (!columns || columns.trim() === "*") return { ...row };
    const fields = columns.split(",").map((field) => field.trim()).filter(Boolean);
    const result = {};
    for (const field of fields) result[field] = row[field];
    return result;
  }

  function from(table) {
    const state = {
      filters: [],
      order: null,
      limit: null,
      mode: "many",
      insertRows: null,
      updateValues: null,
      columns: "*",
    };

    function run() {
      const rows = db[table] || (db[table] = []);

      if (state.insertRows) {
        const incoming = Array.isArray(state.insertRows) ? state.insertRows : [state.insertRows];
        const inserted = incoming.map((row) => ({ id: row.id ?? nextId++, ...row }));
        rows.push(...inserted);
        return { data: inserted.map((row) => project(row, state.columns)), error: null };
      }

      let matched = rows.filter((row) => state.filters.every((filter) => filter(row)));

      if (state.updateValues) {
        for (const row of matched) Object.assign(row, state.updateValues);
      }

      if (state.order) {
        const { column, ascending } = state.order;
        matched = [...matched].sort((a, b) => {
          if (a[column] === b[column]) return 0;
          const comparison = a[column] > b[column] ? 1 : -1;
          return ascending ? comparison : -comparison;
        });
      }

      if (state.limit != null) matched = matched.slice(0, state.limit);

      if (state.mode === "maybeSingle" || state.mode === "single") {
        return { data: matched[0] ? project(matched[0], state.columns) : null, error: null };
      }

      return { data: matched.map((row) => project(row, state.columns)), error: null };
    }

    const builder = {
      select(columns = "*") {
        state.columns = columns;
        return builder;
      },
      insert(rows) {
        state.insertRows = rows;
        return builder;
      },
      update(values) {
        state.updateValues = values;
        return builder;
      },
      eq(column, value) {
        state.filters.push((row) => String(row[column]) === String(value));
        return builder;
      },
      neq(column, value) {
        state.filters.push((row) => row[column] != null && String(row[column]) !== String(value));
        return builder;
      },
      in(column, values) {
        const allowed = values.map((value) => String(value));
        state.filters.push((row) => allowed.includes(String(row[column])));
        return builder;
      },
      lte(column, value) {
        state.filters.push((row) => row[column] <= value);
        return builder;
      },
      gte(column, value) {
        state.filters.push((row) => row[column] >= value);
        return builder;
      },
      or(expression) {
        if (expression === "payment_status.is.null,payment_status.neq.failed") {
          state.filters.push((row) => row.payment_status == null || row.payment_status !== "failed");
        }
        return builder;
      },
      order(column, { ascending = true } = {}) {
        state.order = { column, ascending };
        return builder;
      },
      limit(count) {
        state.limit = count;
        return builder;
      },
      maybeSingle() {
        state.mode = "maybeSingle";
        return builder;
      },
      single() {
        state.mode = "single";
        return builder;
      },
      then(resolve, reject) {
        try {
          return Promise.resolve(run()).then(resolve, reject);
        } catch (error) {
          return Promise.reject(error).then(resolve, reject);
        }
      },
    };

    return builder;
  }

  return { db, from };
}

const passwordHash = {
  admin: await bcrypt.hash("Admin123", 10),
  usera: await bcrypt.hash("UserA123", 10),
  userb: await bcrypt.hash("UserB123", 10),
};

const mock = createMockDb({
  users: [
    { id: 1, username: "admin", email: "admin@test.com", password: passwordHash.admin, role: "admin" },
    { id: 2, username: "userA", email: "usera@test.com", password: passwordHash.usera, role: "user" },
    { id: 3, username: "userB", email: "userb@test.com", password: passwordHash.userb, role: "user" },
  ],
  vehicles: [
    { id: 1, name: "Motor Uji", type: "motor", price_per_day: 100000, image_url: "motor.jpg", specification: [], images: [], stock: 1 },
  ],
  game_accounts: [
    { id: "ga-1", name: "Akun Game Uji", game: "Valorant", price_per_day: 50000, image_url: "game.jpg", specification: [], images: [], stock: 1 },
  ],
  bookings: [
    {
      id: 1, user_id: 2, vehicle_id: 1, game_account_id: null, booking_code: "BK-USERA-01",
      start_date: "2099-06-01", end_date: "2099-06-03", total_price: 200000,
      payment_status: "pending", booking_status: "booked", created_at: "2026-12-08T10:00:00.000Z",
    },
    {
      id: 2, user_id: 3, vehicle_id: 1, game_account_id: null, booking_code: "BK-USERB-01",
      start_date: "2099-07-01", end_date: "2099-07-02", total_price: 100000,
      payment_status: "pending", booking_status: "booked", created_at: "2026-12-08T10:05:00.000Z",
    },
  ],
});

supabase.from = mock.from;

const { default: handler } = await import("../server.js");

let server;
let baseUrl;

before(async () => {
  server = http.createServer(handler);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
});

async function api(path, { method = "GET", token, body } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  let data = text;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  return { status: response.status, data };
}

async function login(email, password) {
  const response = await api("/api/auth/login", { method: "POST", body: { email, password } });
  assert.equal(response.status, 200, `login ${email} gagal: ${JSON.stringify(response.data)}`);
  return response.data.token;
}

// ============================================================
// 1. PASSWORD TERSIMPAN SEBAGAI HASH
// ============================================================
test("SEC-01 Password tersimpan sebagai hash bcrypt, bukan teks asli", async () => {
  const response = await api("/api/auth/register", {
    method: "POST",
    body: { username: "sec_user", email: "sec_user@test.com", password: "Rahasia123" },
  });

  assert.equal(response.status, 201);
  assert.equal(response.data.password, undefined, "respons register tidak boleh memuat password");

  const stored = mock.db.users.find((user) => user.email === "sec_user@test.com");
  assert.ok(stored, "user hasil register harus tersimpan");
  assert.notEqual(stored.password, "Rahasia123", "password tidak boleh disimpan sebagai teks asli");
  assert.match(stored.password, /^\$2[aby]\$/, "password harus berupa hash bcrypt ($2a$/$2b$)");
  assert.equal(await bcrypt.compare("Rahasia123", stored.password), true);
});

test("SEC-02 Respons login tidak membocorkan password", async () => {
  const response = await api("/api/auth/login", {
    method: "POST",
    body: { email: "usera@test.com", password: "UserA123" },
  });

  assert.equal(response.status, 200);
  assert.equal(typeof response.data.token, "string");
  assert.equal(Object.hasOwn(response.data.user, "password"), false);
});

// ============================================================
// 2. PROTEKSI ROLE ADMIN (BACKEND)
// ============================================================
test("SEC-03 User biasa ditolak di seluruh endpoint admin", async () => {
  const token = await login("usera@test.com", "UserA123");

  const users = await api("/api/users", { token });
  const allBookings = await api("/api/bookings/all", { token });
  const createVehicle = await api("/api/vehicles", {
    method: "POST",
    token,
    body: { name: "Motor Ilegal", type: "motor", price_per_day: 1000 },
  });

  assert.equal(users.status, 403);
  assert.equal(allBookings.status, 403);
  assert.equal(createVehicle.status, 403);
});

test("SEC-04 Admin dapat mengakses endpoint admin dan password tidak ikut terkirim", async () => {
  const token = await login("admin@test.com", "Admin123");

  const users = await api("/api/users", { token });
  const allBookings = await api("/api/bookings/all", { token });

  assert.equal(users.status, 200);
  assert.ok(Array.isArray(users.data));
  assert.equal(users.data.some((user) => Object.hasOwn(user, "password")), false);
  assert.equal(allBookings.status, 200);
  assert.ok(Array.isArray(allBookings.data));
});

test("SEC-05 Token palsu atau rusak ditolak", async () => {
  const response = await api("/api/users", { token: "abc.def.ghi" });
  assert.equal(response.status, 401);
});

// ============================================================
// 3. PESANAN MILIK ORANG LAIN
// ============================================================
test("SEC-06 User tidak bisa membayar pesanan milik user lain", async () => {
  const token = await login("usera@test.com", "UserA123");

  const response = await api("/api/bookings/2/pay", {
    method: "PATCH",
    token,
    body: { payment_method: "qris", set_status_to: "paid" },
  });

  assert.equal(response.status, 403);
  const bookingB = mock.db.bookings.find((booking) => booking.id === 2);
  assert.equal(bookingB.payment_status, "pending", "status pesanan user lain tidak boleh berubah");
});

test("SEC-07 Riwayat pesanan hanya menampilkan pesanan milik sendiri", async () => {
  const tokenA = await login("usera@test.com", "UserA123");
  const tokenB = await login("userb@test.com", "UserB123");

  const mineA = await api("/api/bookings/me", { token: tokenA });
  const mineB = await api("/api/bookings/me", { token: tokenB });

  assert.equal(mineA.status, 200);
  assert.equal(mineB.status, 200);
  assert.deepEqual(mineA.data.map((booking) => booking.id), [1]);
  assert.deepEqual(mineB.data.map((booking) => booking.id), [2]);
});

test("SEC-08 Status pembayaran di luar daftar ditolak", async () => {
  const token = await login("usera@test.com", "UserA123");

  const response = await api("/api/bookings/1/pay", {
    method: "PATCH",
    token,
    body: { set_status_to: "hacked" },
  });

  assert.equal(response.status, 400);
  const booking = mock.db.bookings.find((item) => item.id === 1);
  assert.equal(booking.payment_status, "pending");
});

// ============================================================
// 4. INPUT KARAKTER ANEH / EKSTREM
// ============================================================
test("SEC-09 Email dengan karakter aneh/SQL injection ditolak, server tetap hidup", async () => {
  const injection = await api("/api/auth/register", {
    method: "POST",
    body: {
      username: "bobby",
      email: "'; DROP TABLE users;--@mail.com",
      password: "Rahasia123",
    },
  });

  const scriptEmail = await api("/api/auth/login", {
    method: "POST",
    body: { email: "<script>alert(1)</script>@test.com", password: "apapun" },
  });

  assert.equal(injection.status, 400);
  assert.equal(scriptEmail.status, 400);
  assert.ok(mock.db.users.length >= 3, "tabel users tidak boleh terhapus");
});

test("SEC-10 Username berisi tag HTML tidak membuat server crash", async () => {
  const response = await api("/api/auth/register", {
    method: "POST",
    body: {
      username: '<img src=x onerror=alert("xss")>',
      email: "weird_user@test.com",
      password: "Rahasia123",
    },
  });

  assert.equal(response.status, 201);
  const stored = mock.db.users.find((user) => user.email === "weird_user@test.com");
  assert.equal(stored.username, '<img src=x onerror=alert("xss")>');

  // Frontend React meng-escape teks secara default, jadi tag disimpan sebagai teks.
  const health = await api("/");
  assert.equal(health.status, 200);
});

test("SEC-11 Body kosong dan tipe data salah ditolak dengan 400", async () => {
  const empty = await api("/api/auth/register", { method: "POST", body: {} });
  const wrongType = await api("/api/auth/register", {
    method: "POST",
    body: { username: "x", email: "x@test.com", password: 123456 },
  });
  const arrayBody = await api("/api/auth/login", { method: "POST", body: [] });

  assert.equal(empty.status, 400);
  assert.equal(wrongType.status, 400);
  assert.equal(arrayBody.status, 400);
});

// ============================================================
// 5. TEMUAN (perilaku saat ini dicatat sebagai Issue)
// ============================================================
test("[TEMUAN] Pemilik pesanan masih bisa menandai pesanannya lunas sendiri (Issue #11)", async () => {
  const token = await login("usera@test.com", "UserA123");

  const response = await api("/api/bookings/1/pay", {
    method: "PATCH",
    token,
    body: { payment_method: "qris", set_status_to: "paid" },
  });

  assert.equal(response.status, 200);
  const booking = mock.db.bookings.find((item) => item.id === 1);
  assert.equal(booking.payment_status, "paid");
});

test("[TEMUAN] Username sangat panjang belum dibatasi (potensi penyalahgunaan input)", async () => {
  const response = await api("/api/auth/register", {
    method: "POST",
    body: {
      username: "a".repeat(5000),
      email: "long_username@test.com",
      password: "Rahasia123",
    },
  });

  assert.equal(response.status, 201);
});

test("[TEMUAN] Guard /admin di frontend memakai role dari localStorage yang bisa diubah", async () => {
  const { readFile } = await import("node:fs/promises");
  const authContext = await readFile(
    new URL("../../satwa-rental-client/src/context/AuthContext.jsx", import.meta.url),
    "utf8"
  );
  const privateRoute = await readFile(
    new URL("../../satwa-rental-client/src/components/PrivateRoute.jsx", import.meta.url),
    "utf8"
  );

  assert.match(authContext, /localStorage\.getItem\("user"\)/);
  assert.match(authContext, /JSON\.parse\(savedUser\)/);
  assert.match(privateRoute, /user\.role !== "admin"/);
  // Dampak dibatasi backend: SEC-03 membuktikan token user biasa tetap ditolak 403.
});

// ============================================================
// 6. REGRESI BUG ITERASI 1/2 YANG SUDAH DIPERBAIKI
// ============================================================
test("REG-01 Register body kosong tidak lagi membuat server crash (Issue #6)", async () => {
  const response = await api("/api/auth/register", { method: "POST", body: {} });
  assert.equal(response.status, 400);

  const health = await api("/");
  assert.equal(health.status, 200, "server harus tetap hidup setelah body kosong");
});

test("REG-02 Register menolak email tidak valid dan password pendek (Issue #7)", async () => {
  const badEmail = await api("/api/auth/register", {
    method: "POST",
    body: { username: "x", email: "bukan-email", password: "Rahasia123" },
  });
  const shortPassword = await api("/api/auth/register", {
    method: "POST",
    body: { username: "x", email: "short@test.com", password: "1" },
  });

  assert.equal(badEmail.status, 400);
  assert.equal(shortPassword.status, 400);
});

test("REG-03 total_price dihitung server dan nilai klien diabaikan (Issue #8)", async () => {
  const token = await login("usera@test.com", "UserA123");

  const response = await api("/api/bookings", {
    method: "POST",
    token,
    body: {
      vehicle_id: 1,
      start_date: "2099-09-01",
      end_date: "2099-09-02",
      total_price: 1,
      pickup_location: "Medan",
    },
  });

  assert.equal(response.status, 201, JSON.stringify(response.data));
  assert.equal(response.data.booking.total_price, 200000, "2 hari x Rp100.000");
});

test("REG-04 Tanggal selesai sebelum tanggal mulai ditolak (Issue #9)", async () => {
  const token = await login("usera@test.com", "UserA123");

  const response = await api("/api/bookings", {
    method: "POST",
    token,
    body: {
      vehicle_id: 1,
      start_date: "2099-10-05",
      end_date: "2099-10-01",
      total_price: 100000,
    },
  });

  assert.equal(response.status, 400);
});

test("REG-05 Sewa ganda pada unit dan tanggal yang sama ditolak 409 (Issue #10)", async () => {
  const token = await login("usera@test.com", "UserA123");
  const payload = {
    vehicle_id: 1,
    start_date: "2099-11-01",
    end_date: "2099-11-02",
    total_price: 1,
  };

  const first = await api("/api/bookings", { method: "POST", token, body: payload });
  const second = await api("/api/bookings", { method: "POST", token, body: payload });

  assert.equal(first.status, 201, JSON.stringify(first.data));
  assert.equal(second.status, 409, JSON.stringify(second.data));
});
