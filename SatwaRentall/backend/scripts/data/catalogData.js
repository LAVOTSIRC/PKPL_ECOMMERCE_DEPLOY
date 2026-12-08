/**
 * Data katalog tambahan untuk seeding Supabase (Iterasi 1 — SatwaRentall).
 * Seluruh gambar di-host secara permanen di Supabase Storage publik proyek agar cepat & anti broken-link.
 */

const CATALOG_STORAGE_BASE =
  "https://bnteqctvnwaplnuarzrs.supabase.co/storage/v1/object/public/catalog";
const VALORANT_STORAGE_BASE =
  "https://bnteqctvnwaplnuarzrs.supabase.co/storage/v1/object/public/VALORANT";

export const LEGACY_VEHICLE_SPEC_FIXES = {
  "laptop asus tuf a15": [
    "AMD Ryzen 7 6800H",
    "NVIDIA GeForce RTX 3050 4GB",
    "RAM 16GB DDR5",
    "SSD 512GB NVMe",
    "Layar 15.6 inch FHD 144Hz",
  ],
  "laptop acer aspire 7": [
    "Intel Core i5-12450H",
    "NVIDIA GeForce GTX 1650 4GB",
    "RAM 8GB DDR4 (Upgradeable)",
    "SSD 512GB NVMe",
    "Layar 15.6 inch FHD IPS",
  ],
  "laptop loq": [
    "Intel Core i5-12450HX",
    "NVIDIA GeForce RTX 2050 4GB",
    "RAM 12GB DDR5",
    "SSD 512GB NVMe",
    "Layar 15.6 inch FHD 144Hz",
  ],
};

export const VEHICLE_CATALOG_ITEMS = [
  {
    name: "Toyota Avanza 1.5 G TSS",
    type: "Mobil",
    price_per_day: 350000,
    image_url: `${CATALOG_STORAGE_BASE}/avanza-front.jpg`,
    specification: [
      "Kapasitas 7 Penumpang",
      "Transmisi CVT Automatic",
      "Mesin 1500cc Dual VVT-i Irit BBM",
      "AC Double Blower Dingin",
      "Fitur Keselamatan Toyota Safety Sense",
    ],
    images: [
      `${CATALOG_STORAGE_BASE}/avanza-side.jpg`,
      `${CATALOG_STORAGE_BASE}/avanza-interior.jpg`,
    ],
  },
  {
    name: "Honda Brio RS CVT 2023",
    type: "Mobil",
    price_per_day: 275000,
    image_url: `${CATALOG_STORAGE_BASE}/brio-front.jpg`,
    specification: [
      "Kapasitas 5 Penumpang (City Car)",
      "Transmisi CVT Automatic",
      "Mesin 1200cc i-VTEC Super Irit",
      "Head Unit Touchscreen + Bluetooth",
      "Cocok untuk Harian & Dalam Kota Medan",
    ],
    images: [
      `${CATALOG_STORAGE_BASE}/brio-alt.jpg`,
      `${CATALOG_STORAGE_BASE}/brio-rear.jpg`,
    ],
  },
  {
    name: "Yamaha NMAX 155 Connected",
    type: "Motor",
    price_per_day: 120000,
    image_url: `${CATALOG_STORAGE_BASE}/nmax-main.jpg`,
    specification: [
      "Mesin 155cc Blue Core VVA",
      "Rem Cakram Depan & Belakang ABS",
      "Bagasi Luas Muat Helm Full Face",
      "Termasuk 2 Helm SNI & Jas Hujan",
      "Keyless Smart Key System",
    ],
    images: [`${CATALOG_STORAGE_BASE}/nmax-alt.jpg`],
  },
  {
    name: "Honda Vario 150 eSP",
    type: "Motor",
    price_per_day: 90000,
    image_url: `${CATALOG_STORAGE_BASE}/vario-main.jpg`,
    specification: [
      "Mesin 150cc PGM-FI Irit & Responsif",
      "Fitur Idling Stop System (ISS)",
      "Lampu Full LED Terang Malam Hari",
      "Termasuk 2 Helm SNI Bersih",
      "Servis Rutin Berkala Siap Jalan",
    ],
    images: [`${CATALOG_STORAGE_BASE}/vario-alt.jpg`],
  },
  {
    name: "Sony Alpha A6400 Mirrorless Kit",
    type: "Kamera",
    price_per_day: 175000,
    image_url: `${CATALOG_STORAGE_BASE}/sony-a6400-1.jpg`,
    specification: [
      "Sensor APS-C 24.2MP Exmor CMOS",
      "Rekam Video 4K HDR & Real-time Eye AF",
      "Layar Flip 180 Derajat untuk Vlog",
      "Include Lensa Kit + 2 Baterai + SD Card 64GB",
      "Include Tas Kamera & Charger",
    ],
    images: [
      `${CATALOG_STORAGE_BASE}/sony-a6400-2.jpg`,
      `${CATALOG_STORAGE_BASE}/sony-a6400-3.jpg`,
    ],
  },
  {
    name: "PlayStation 5 Slim + 2 Stik",
    type: "Konsol",
    price_per_day: 150000,
    image_url: `${CATALOG_STORAGE_BASE}/ps5-main.jpg`,
    specification: [
      "Resolusi 4K hingga 120fps",
      "SSD 1TB Super Cepat",
      "Termasuk 2 Controller DualSense Original",
      "Sudah Terinstal FC 25, GTA V, Spider-Man 2, Tekken 8",
      "Termasuk Kabel HDMI 2.1 & Kabel Power",
    ],
    images: [`${CATALOG_STORAGE_BASE}/dualsense-main.png`],
  },
  {
    name: "Nintendo Switch OLED Fullset",
    type: "Konsol",
    price_per_day: 85000,
    image_url: `${CATALOG_STORAGE_BASE}/switch-oled.png`,
    specification: [
      "Layar OLED 7 Inch Tajam & Cerah",
      "Mode Handheld, Tabletop, dan TV Dock",
      "Include Game Mario Kart 8, Zelda TOTK, Overcooked",
      "Baterai Tahan 5-8 Jam Main",
      "Include Carrying Case & Charger Original",
    ],
    images: [`${CATALOG_STORAGE_BASE}/switch-docked.jpg`],
  },
  {
    name: "MacBook Air M2 13 Inch",
    type: "Laptop",
    price_per_day: 140000,
    image_url: `${CATALOG_STORAGE_BASE}/macbook-air-1.png`,
    specification: [
      "Apple M2 Chip 8-Core CPU",
      "RAM 8GB Unified Memory + SSD 256GB",
      "Layar Liquid Retina 13.6 Inch",
      "Baterai Awet hingga 15 Jam Kerja",
      "Cocok untuk Presentasi, Desain & Coding",
    ],
    images: [`${CATALOG_STORAGE_BASE}/macbook-air-2.jpg`],
  },
  {
    name: "DualSense Wireless Controller PS5",
    type: "Controller",
    price_per_day: 50000,
    image_url: `${CATALOG_STORAGE_BASE}/dualsense-main.png`,
    specification: [
      "Haptic Feedback & Adaptive Triggers",
      "Koneksi Bluetooth & USB-C (Kompatibel PS5 & PC)",
      "Analog Responsif Bebas Drift",
      "Include Kabel USB-C Braided 2 Meter",
    ],
    images: [`${CATALOG_STORAGE_BASE}/dualsense-edge.jpg`],
  },
  {
    name: "Proyektor Epson Full HD 3LCD",
    type: "Proyektor",
    price_per_day: 110000,
    image_url: `${CATALOG_STORAGE_BASE}/epson-projector.jpg`,
    specification: [
      "Resolusi Full HD 1080p Tajam",
      "Kecerahan Tinggi Cocok untuk Ruang Kelas & Nobar",
      "Port HDMI Ganda & VGA",
      "Include Remote Control, Kabel HDMI 5m & Tas",
    ],
    images: [],
  },
  {
    name: "Tenda Dome Camping 4 Orang Waterproof",
    type: "Outdoor",
    price_per_day: 55000,
    image_url: `${CATALOG_STORAGE_BASE}/tent-main.jpg`,
    specification: [
      "Kapasitas 4 Orang Dewasa",
      "Double Layer Waterproof PU 3000mm",
      "Frame Alloy Ringan & Kokoh",
      "Include Pasak, Tali Guyline & Tas Tenda",
    ],
    images: [`${CATALOG_STORAGE_BASE}/tent-alt.jpg`],
  },
];

export const GAME_ACCOUNT_CATALOG_ITEMS = [
  {
    name: "Genshin Impact AR 60 Full Archon",
    game: "Genshin Impact",
    price_per_day: 35000,
    image_url: `${CATALOG_STORAGE_BASE}/genshin-1.jpg`,
    description: "Akun Endgame AR 60 Server Asia siap Spiral Abyss 36 Star",
    specification: [
      "Adventure Rank 60 (Server Asia)",
      "Full Archon: Furina C2, Nahida C2, Raiden Shogun C2, Zhongli, Venti",
      "Neuvillette + Signature Tome of the Eternal Flow",
      "Arlecchino + Signature Crimson Moon Semblance",
      "35+ Karakter Bintang 5 Build Optimal",
      "Spiral Abyss & Imaginarium Theater Ready",
    ],
    images: [`${CATALOG_STORAGE_BASE}/genshin-2.jpg`],
  },
  {
    name: "Genshin Impact AR 58 Mavuika & Furina",
    game: "Genshin Impact",
    price_per_day: 25000,
    image_url: `${CATALOG_STORAGE_BASE}/genshin-2.jpg`,
    description: "Akun Explorasi Natlan & Fontaine dengan Tim Meta",
    specification: [
      "Adventure Rank 58 (Server Asia)",
      "Mavuika + Signature Weapon",
      "Furina, Kazuha, Yelan, Xilonen Full Build",
      "Artefak Crit Ratio Seimbang",
      "Siap Co-op & Weekly Boss",
    ],
    images: [`${CATALOG_STORAGE_BASE}/genshin-1.jpg`],
  },
  {
    name: "Free Fire Old Season Max Evo Gun",
    game: "Free Fire",
    price_per_day: 20000,
    image_url: `${CATALOG_STORAGE_BASE}/freefire-1.png`,
    description: "Akun Sultan Old Season + 6 Evo Gun Level Max",
    specification: [
      "Rank Heroic / Master Ready Push",
      "Evo Gun AK Blue Flame Draco Lv.7 Max",
      "Evo Gun MP40 Predatory Cobra Lv.7 Max",
      "Evo Gun SG2 M1887 Sterling Conqueror Max",
      "Bundle Old Season & Emote Langka 80+",
      "Login Aman & Siap Turnamen / Mabar",
    ],
    images: [],
  },
  {
    name: "PUBG Mobile Conqueror Glacier M416",
    game: "PUBG Mobile",
    price_per_day: 30000,
    image_url: `${CATALOG_STORAGE_BASE}/pubgm-1.png`,
    description: "Akun Ex-Conqueror dengan M416 Glacier Max & X-Suit",
    specification: [
      "Title Ex-Conqueror & Ace Dominator",
      "M416 Glacier Level 7 Max (On-Hit Effect & Loot Crate)",
      "AKM Hellfire & AWM Field Commander",
      "X-Suit Pharaoh & 120+ Mythic Outfit",
      "Skin Mobil Lamborghini & McLaren",
      "Server Asia Aman Anti Ban",
    ],
    images: [`${CATALOG_STORAGE_BASE}/pubgm-2.png`],
  },
  {
    name: "Honkai Star Rail TL 70 Acheron E2S1",
    game: "Honkai: Star Rail",
    price_per_day: 25000,
    image_url: `${CATALOG_STORAGE_BASE}/hsr-1.jpg`,
    description: "Akun Trailblaze Level 70 Full Clear MoC, Pure Fiction & AS",
    specification: [
      "Trailblaze Level 70 (Server Asia)",
      "Acheron E2S1 + Jiaoqiu + Aventurine",
      "Firefly E2S1 + Ruan Mei + Lingsha Superbreak Team",
      "Feixiao + Robin + Topaz Follow-Up Team",
      "Relic Endgame Siap Auto Clear Memory of Chaos 12",
    ],
    images: [`${CATALOG_STORAGE_BASE}/hsr-2.jpg`],
  },
  {
    name: "ASCENDANT I — Kuronami & Champions",
    game: "Valorant",
    price_per_day: 75000,
    image_url: `${VALORANT_STORAGE_BASE}/PROFILE%201.png`,
    description: "Akun Valorant High Elo Ascendant dengan Koleksi Skin Premium",
    specification: [
      "Rank Ascendant I (Server AP / Jakarta)",
      "Vandal Kuronami, Prelude to Chaos, Reaver",
      "Phantom Recon, Oni, Champions Bundle",
      "Melee Kuronami no Yaiba & Xenohunter Knife",
      "All Agents Unlocked + MMR Bagus",
    ],
    images: [
      `${VALORANT_STORAGE_BASE}/VALORANT%20%20%205_26_2026%2012_12_23%20AM.png`,
      `${VALORANT_STORAGE_BASE}/VALORANT%20%20%205_26_2026%2012_12_30%20AM.png`,
      `${VALORANT_STORAGE_BASE}/VALORANT%20%20%205_26_2026%2012_12_37%20AM.png`,
    ],
  },
];
