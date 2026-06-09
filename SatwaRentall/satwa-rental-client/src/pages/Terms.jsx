import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Terms() {
  // List syarat
  const rules = [
    "Untuk menyewa barang tertentu, calon penyewa Warga Negara Indonesia WAJIB mengirimkan foto KTP asli melalui WhatsApp resmi.",
    "Durasi sewa adalah 24 jam. Melebihi batas waktu dikenakan biaya tambahan 10% per jam. Lebih dari 3 jam dihitung 1 hari.",
    "Pembayaran membutuhkan DP minimal 1x harga sewa. Sisa pembayaran saat barang diterima.",
    "Penyewa wajib menitip uang jaminan. Jaminan dikembalikan maksimal 2×24 jam.",
    "Penyewa WAJIB membuat video kondisi barang saat serah terima.",
    "BBM wajib dikembalikan sama seperti awal (1 kotak = Rp 50.000).",
    "Barang tidak boleh dibawa keluar kota tanpa izin khusus. Tanpa izin dikenakan denda Rp 5.000.000.",
    "Pihak rental tidak bertanggung jawab atas barang tertinggal.",
    "Penyewa dilarang mengganti sparepart tanpa izin.",
    "Semua pembayaran tidak dapat dikembalikan jika penyewa melanggar ketentuan.",
  ];

  // Animasi container – untuk stagger children
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col min-h-screen bg-stone-900">

      {/* MAIN CONTENT */}
      <main className="flex-grow pt-28 pb-20 px-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto bg-stone-800 p-10 md:p-12 rounded-3xl shadow-2xl border border-stone-700"
        >
          <h1 className="text-4xl font-extrabold text-center mb-6 text-amber-500 drop-shadow-md">
            Syarat & Ketentuan Penyewaan
          </h1>

          <p className="text-stone-300 text-center mb-10 max-w-2xl mx-auto text-lg">
            Harap membaca syarat dan ketentuan berikut sebelum melakukan pemesanan barang
            untuk kenyamanan bersama.
          </p>

          {/* LIST SYARAT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            {rules.map((text, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="flex items-start gap-4 bg-stone-900/50 p-5 rounded-xl border border-stone-700/50 hover:border-amber-500/50 transition-colors"
              >
                <CheckCircle className="text-amber-500 shrink-0" size={28} />
                <p className="text-stone-300 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </main>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-stone-300 py-12 mt-10 border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

          {/* Brand */}
          <div>
            <h3 className="text-3xl font-extrabold mb-4 text-amber-500 tracking-tight">SatwaRental</h3>
            <p className="text-stone-400 leading-relaxed">
              Platform rental barang dan perlengkapan gaming terpercaya dengan harga terbaik dan layanan 24 jam.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-stone-100">Menu</h4>
            <ul className="space-y-3 text-stone-400">
              <li><Link to="/" className="hover:text-amber-500 transition">Home</Link></li>
              <li><Link to="/vehicles" className="hover:text-amber-500 transition">Barang</Link></li>
              <li><Link to="/about" className="hover:text-amber-500 transition">Tentang Kami</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold mb-4 text-stone-100">Kontak</h4>
            <ul className="space-y-3 text-stone-400">
              <li className="flex items-center justify-center md:justify-start gap-3">
                <span>📍</span> Medan, Sumatera Utara
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <span>☎</span> 0821-6691-9100
              </li>
              <li className="flex items-center justify-center md:justify-start gap-3">
                <span>✉</span> satwarental@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 text-center text-stone-500 text-sm">
          <p>© {new Date().getFullYear()} SatwaRental — All Rights Reserved</p>
        </div>
      </footer>

    </div>
  );
}
