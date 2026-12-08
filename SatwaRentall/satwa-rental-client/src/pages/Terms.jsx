import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Terms() {
  const sections = [
    {
      title: "Pemesanan dan Pembayaran",
      rules: [
        "Harga sewa dihitung berdasarkan tarif yang tercantum pada detail barang atau akun game dan tanggal yang dipilih. Periksa kembali rincian pesanan sebelum mengonfirmasi.",
        "Pembayaran dilakukan sesuai total tagihan dan petunjuk yang tersedia pada halaman pembayaran.",
        "Apabila uang jaminan berlaku untuk barang yang disewa, nominalnya disampaikan sebelum transaksi. Uang jaminan dikembalikan paling lambat 2 × 24 jam setelah barang dikembalikan dan pemeriksaan selesai.",
      ],
    },
    {
      title: "Serah Terima dan Pengembalian",
      rules: [
        "Untuk barang fisik, periksa kondisi dan kelengkapannya saat serah terima. Untuk akun game, pastikan akses yang diberikan dapat digunakan.",
        "Penyewa wajib merekam video kondisi barang fisik saat serah terima sebagai dokumentasi.",
        "Kembalikan barang fisik beserta kelengkapannya sesuai kondisi saat diterima. Kerusakan atau kehilangan selama masa sewa harus segera dilaporkan kepada SatwaRental.",
        "Jika terjadi kerusakan atau kehilangan, penanganan dan biaya penggantian ditentukan setelah pemeriksaan dan disampaikan kepada penyewa.",
      ],
    },
    {
      title: "Ketentuan Khusus Kendaraan",
      rules: [
        "Kendaraan tidak boleh dibawa ke luar kota tanpa izin terlebih dahulu dari SatwaRental. Pelanggaran dikenai denda Rp5.000.000.",
        "Kendaraan harus dikembalikan dengan jumlah bahan bakar minyak (BBM) yang sama seperti saat diterima. Kekurangan BBM dikenai biaya Rp50.000 per kotak.",
        "Penyewa tidak diperbolehkan mengganti suku cadang kendaraan tanpa persetujuan SatwaRental.",
        "Keterlambatan pengembalian dikenai biaya 10% dari tarif sewa harian untuk setiap jam keterlambatan. Jika keterlambatan melebihi 3 jam, biaya keterlambatan dihitung setara 1 hari sewa.",
      ],
    },
    {
      title: "Ketentuan Khusus Akun Game",
      rules: [
        "Akun game hanya boleh digunakan oleh penyewa selama periode sewa. Penyewa tidak diperbolehkan mengubah informasi akses akun atau membagikan akses kepada pihak lain.",
        "Laporkan kendala akses atau masalah pada akun kepada SatwaRental selama masa sewa.",
      ],
    },
    {
      title: "Tanggung Jawab dan Pengembalian Dana",
      rules: [
        "SatwaRental tidak bertanggung jawab atas barang pribadi milik penyewa yang tertinggal.",
        "Pembayaran tidak dapat dikembalikan apabila penyewa melanggar ketentuan penyewaan.",
      ],
    },
  ];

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
          className="max-w-4xl mx-auto bg-stone-800 p-6 sm:p-10 md:p-12 rounded-3xl shadow-2xl border border-stone-700"
        >
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500 mb-3">
              SatwaRental
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 mb-5">
              Syarat dan Ketentuan Penyewaan
            </h1>
            <p className="text-stone-300 max-w-2xl mx-auto leading-relaxed">
              Mohon membaca ketentuan berikut sebelum mengajukan pemesanan. Jika ada
              ketentuan yang belum jelas, silakan menghubungi pihak SatwaRental sebelum
              transaksi.
            </p>
          </div>

          <div className="space-y-6">
            {sections.map((section) => (
              <section
                key={section.title}
                className="rounded-2xl border border-stone-700 bg-stone-900/40 p-5 sm:p-7"
              >
                <h2 className="text-xl sm:text-2xl font-bold text-stone-100 mb-4">
                  {section.title}
                </h2>
                <motion.div
                  variants={container}
                  initial="hidden"
                  animate="show"
                  className="space-y-3"
                >
                  {section.rules.map((text) => (
                    <motion.div
                      key={text}
                      variants={item}
                      className="flex items-start gap-3 py-2"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 mt-2 rounded-full bg-amber-500 shrink-0"
                      />
                      <p className="text-stone-300 leading-relaxed">{text}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </section>
            ))}
          </div>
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
