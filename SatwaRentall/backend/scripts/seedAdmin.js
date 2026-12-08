import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { createClient } from "@supabase/supabase-js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
  console.error("ERROR: SUPABASE_URL dan SUPABASE_KEY wajib diisi di backend/.env");
  process.exit(1);
}

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const ADMIN_USERNAME = process.env.SEED_ADMIN_USERNAME || "AdminSatwa";
const ADMIN_EMAIL = (process.env.SEED_ADMIN_EMAIL || "admin@satwarental.com").trim().toLowerCase();
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "AdminSatwa2026!";
const RESET_PASSWORD = process.argv.includes("--reset-password");

async function ensureAdminAccount() {
  console.log(`=== Memastikan Akun Admin (${ADMIN_EMAIL}) ===`);

  const { data: existing, error: fetchError } = await supabase
    .from("users")
    .select("id, username, email, role, password")
    .eq("email", ADMIN_EMAIL)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Gagal memeriksa tabel users: ${fetchError.message}`);
  }

  const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

  if (!existing) {
    const { data, error: insertError } = await supabase
      .from("users")
      .insert([
        {
          username: ADMIN_USERNAME,
          email: ADMIN_EMAIL,
          password: hashedPassword,
          role: "admin",
        },
      ])
      .select("id, username, email, role")
      .single();

    if (insertError) {
      throw new Error(`Gagal membuat akun admin: ${insertError.message}`);
    }

    console.log("Akun admin baru berhasil dibuat:", data);
    return data;
  }

  const isBcryptHash = String(existing.password || "").startsWith("$2");
  const needsUpdate = existing.role !== "admin" || !isBcryptHash || RESET_PASSWORD;

  if (needsUpdate) {
    const updates = {
      role: "admin",
      updated_at: new Date().toISOString(),
    };
    if (!isBcryptHash || RESET_PASSWORD) {
      updates.password = hashedPassword;
    }

    const { data, error: updateError } = await supabase
      .from("users")
      .update(updates)
      .eq("id", existing.id)
      .select("id, username, email, role")
      .single();

    if (updateError) {
      throw new Error(`Gagal memperbarui akun admin: ${updateError.message}`);
    }

    console.log("Akun admin berhasil diperbarui:", data);
    return data;
  }

  console.log("Akun admin sudah tersedia dan valid:", {
    id: existing.id,
    username: existing.username,
    email: existing.email,
    role: existing.role,
  });
  return existing;
}

ensureAdminAccount().catch((err) => {
  console.error("Seeding admin gagal:", err.message);
  process.exit(1);
});
