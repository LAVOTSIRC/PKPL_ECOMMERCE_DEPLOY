import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="bg-stone-900 text-stone-300">

      {/* HERO */}
      <section className="bg-stone-900 border-b border-stone-800 text-stone-100 py-24 text-center">
        <div className="w-[90%] max-w-[1000px] mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-amber-500 drop-shadow-md">Kami Adalah Mitra Perjalanan Anda</h1>
          <p className="text-lg md:text-xl text-stone-400 mb-6 font-medium">Membangun kepercayaan, menyediakan kebutuhan Anda.</p>
        </div>
      </section>

      {/* KISAH SATWARENTAL */}
      <section className="py-20 text-center relative overflow-hidden bg-stone-900">
        <div className="w-[90%] max-w-[1000px] mx-auto relative z-10">
          <h2 className="text-3xl font-bold mb-10 text-center text-amber-500">Kisah SatwaRental</h2>
          <div className="bg-stone-800 border border-stone-700 p-8 md:p-12 rounded-3xl shadow-2xl hover:shadow-amber-900/20 hover:scale-[1.02] transition transform duration-300 leading-relaxed text-[16px] space-y-6 text-stone-300 text-left">
            <p>
              SatwaRental bukan sekadar bisnis rental biasa. Kami lahir dari frustrasi tiga anak muda di sebuah rumah makan di jl pembangunan pada awal tahun 2025.
            </p>
            <p className="text-xl font-medium text-stone-200 border-l-4 border-amber-500 pl-4 py-2 bg-stone-900/50 rounded-r-lg">
              Kami muak dengan proses sewa yang ribet, barang yang kurang terawat, dan harga yang nggak transparan. Kami bertanya:
              <br/>
              <strong className="text-amber-500 mt-2 block">"Kenapa mencari barang harus serumit ini?"</strong>
            </p>
            <p>
              Dari pertanyaan itu, lahir SatwaRental: sebuah platform yang menjembatani teknologi dengan kenyamanan berkendara.
              Kami berkomitmen untuk menghadirkan armada yang <strong className="text-amber-500">#SiapJalan</strong>, proses yang 100% digital, dan layanan support
              yang se-responsif chat teman. Kami percaya, petualangan keren dimulai dengan barang yang tepat—dan itu harus mudah diakses oleh siapa saja!
            </p>
          </div>
        </div>
      </section>

      {/* VISI MISI */}
      <section className="py-20 bg-stone-950 border-y border-stone-800">
        <div className="w-[90%] max-w-[1000px] mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center text-amber-500">Visi & Misi Kami</h2>
          <div className="grid md:grid-cols-2 gap-8 mt-6">

            {/* Visi */}
            <div className="bg-stone-800 border border-stone-700 p-8 rounded-3xl shadow-xl transition transform duration-300 hover:shadow-amber-900/20 hover:-translate-y-2">
              <h4 className="text-2xl font-bold text-amber-500 mb-4 flex items-center gap-3">
                <span className="p-2 bg-stone-900 rounded-lg">👁️</span> Visi
              </h4>
              <p className="text-stone-300 leading-relaxed text-lg">
                Menjadi platform rental barang online terdepan di Indonesia yang dikenal karena keandalan, inovasi, dan kualitas pelayanannya.
              </p>
            </div>

            {/* Misi */}
            <div className="bg-stone-800 border border-stone-700 p-8 rounded-3xl shadow-xl transition transform duration-300 hover:shadow-amber-900/20 hover:-translate-y-2">
              <h4 className="text-2xl font-bold text-amber-500 mb-4 flex items-center gap-3">
                <span className="p-2 bg-stone-900 rounded-lg">🎯</span> Misi
              </h4>
              <ul className="space-y-4 text-stone-300 text-lg">
                <li className="flex gap-3">
                  <span className="text-amber-500 font-bold">✓</span>
                  Menyediakan armada barang yang beragam, terbaru, dan selalu dalam kondisi terbaik.
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-500 font-bold">✓</span>
                  Memberikan proses penyewaan yang cepat dan transparan melalui teknologi.
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-500 font-bold">✓</span>
                  Menjaga kepuasan pelanggan melalui dukungan 24/7 dan asuransi komprehensif.
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* HUBUNGI KAMI */}
      <section className="py-20 text-center bg-stone-900">
        <div className="w-[90%] max-w-[800px] mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-stone-100">Mari Terhubung!</h2>
          <p className="mb-6 text-stone-400 text-lg">
            Jika Anda memiliki pertanyaan lebih lanjut, jangan ragu untuk menghubungi kami. Tim SatwaRental selalu siap membantu Anda.
          </p>
        </div>
      </section>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/6282166919100"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-xl 
                    hover:bg-green-600 transition transform hover:scale-110"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-10 h-10"
        />
      </a>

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