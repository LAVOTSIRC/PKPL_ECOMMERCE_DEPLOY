import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import {
  VEHICLE_CATALOG_ITEMS,
  GAME_ACCOUNT_CATALOG_ITEMS,
  LEGACY_VEHICLE_SPEC_FIXES,
} from "./data/catalogData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load backend/.env secara eksplisit agar skrip bisa dijalankan dari folder mana saja
dotenv.config({ path: path.resolve(__dirname, "../.env") });

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
  console.error("ERROR: SUPABASE_URL dan SUPABASE_KEY wajib diisi di backend/.env");
  process.exit(1);
}

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

function normalizeName(value) {
  return String(value || "").trim().toLowerCase();
}

function hasCorruptedSpecs(spec) {
  return (
    Array.isArray(spec) &&
    spec.length > 0 &&
    spec.every((item) => String(item).trim() === "[object Object]")
  );
}

async function seedVehicles() {
  const { data: existing, error: fetchError } = await supabase
    .from("vehicles")
    .select("id, name, specification");

  if (fetchError) throw new Error(`Gagal membaca tabel vehicles: ${fetchError.message}`);

  const existingNames = new Set((existing || []).map((v) => normalizeName(v.name)));

  // Perbaiki data specification lama yang corrupt ("[object Object]") tanpa menghapus baris
  let repairedCount = 0;
  for (const row of existing || []) {
    const key = normalizeName(row.name);
    if (hasCorruptedSpecs(row.specification) && LEGACY_VEHICLE_SPEC_FIXES[key]) {
      const { error: updateErr } = await supabase
        .from("vehicles")
        .update({
          specification: LEGACY_VEHICLE_SPEC_FIXES[key],
          updated_at: new Date().toISOString(),
        })
        .eq("id", row.id);

      if (updateErr) {
        console.warn(`Gagal memperbaiki spesifikasi "${row.name}": ${updateErr.message}`);
      } else {
        repairedCount += 1;
      }
    }
  }

  const toInsert = VEHICLE_CATALOG_ITEMS.filter(
    (item) => !existingNames.has(normalizeName(item.name))
  );

  let insertedCount = 0;
  if (toInsert.length > 0) {
    const { data, error: insertError } = await supabase
      .from("vehicles")
      .insert(toInsert)
      .select("id, name, type");

    if (insertError) {
      throw new Error(`Gagal insert ke tabel vehicles: ${insertError.message}`);
    }
    insertedCount = data?.length || 0;
  }

  return {
    before: existing?.length || 0,
    inserted: insertedCount,
    skipped: VEHICLE_CATALOG_ITEMS.length - toInsert.length,
    repaired: repairedCount,
    after: (existing?.length || 0) + insertedCount,
  };
}

async function seedGameAccounts() {
  const { data: existing, error: fetchError } = await supabase
    .from("game_accounts")
    .select("id, name");

  if (fetchError) throw new Error(`Gagal membaca tabel game_accounts: ${fetchError.message}`);

  const existingNames = new Set((existing || []).map((a) => normalizeName(a.name)));
  const toInsert = GAME_ACCOUNT_CATALOG_ITEMS.filter(
    (item) => !existingNames.has(normalizeName(item.name))
  );

  let insertedCount = 0;
  if (toInsert.length > 0) {
    const { data, error: insertError } = await supabase
      .from("game_accounts")
      .insert(toInsert)
      .select("id, name, game");

    if (insertError) {
      throw new Error(`Gagal insert ke tabel game_accounts: ${insertError.message}`);
    }
    insertedCount = data?.length || 0;
  }

  return {
    before: existing?.length || 0,
    inserted: insertedCount,
    skipped: GAME_ACCOUNT_CATALOG_ITEMS.length - toInsert.length,
    after: (existing?.length || 0) + insertedCount,
  };
}

async function main() {
  console.log("=== Memulai Seeding Katalog SatwaRentall ===");
  const vehicleResult = await seedVehicles();
  console.log("Tabel vehicles:", vehicleResult);

  const gameResult = await seedGameAccounts();
  console.log("Tabel game_accounts:", gameResult);
  console.log("=== Seeding Katalog Selesai ===");
}

main().catch((err) => {
  console.error("Seeding katalog gagal:", err.message);
  process.exit(1);
});
