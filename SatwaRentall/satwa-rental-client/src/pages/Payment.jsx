import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, AlertTriangle, XCircle } from "lucide-react";
import qris_image from "../assets/qris_image.png";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Payment() {
  const [openCategory, setOpenCategory] = useState(null);
  const [openMethod, setOpenMethod] = useState(null);
  const [copied, setCopied] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("pending");
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    whatsapp: "081234567890",
  });

  const location = useLocation();
  const navigate = useNavigate();
  const { token } = useAuth();
  const params = new URLSearchParams(location.search);
  const bookingId = params.get("bookingId");

  const paymentData = {
    ewallet: {
      label: "E-Wallet",
      methods: {
        dana: { label: "Dana", number: "081293735336 (a.n. Muhammad Affan Afyga)", logo: "https://images.seeklogo.com/logo-png/39/2/dana-e-wallet-app-logo-png_seeklogo-399948.png" },
        gopay: { label: "GoPay", number: "081293735336 (a.n. Muhammad Affan Afyga)", logo: "https://images.seeklogo.com/logo-png/36/2/gopay-logo-png_seeklogo-369813.png" },
        shopeepay: { label: "ShopeePay", number: "081293735336 (a.n. Muhammad Affan Afyga)", logo: "https://images.seeklogo.com/logo-png/50/2/shopeepay-logo-png_seeklogo-504053.png" },
        qris: { label: "QRIS", number: "SCAN QR", logo: "https://images.seeklogo.com/logo-png/39/2/quick-response-code-indonesia-standard-qris-logo-png_seeklogo-391791.png", qris_image },
      },
    },
    bank: {
      label: "Bank Transfer",
      methods: {
        mandiri: { label: "Bank Mandiri", number: "1050021027291 (a.n. Muhammad Affan Afyga)", logo: "https://images.seeklogo.com/logo-png/1/2/bank-mandiri-logo-png_seeklogo-16290.png" },
        bca: { label: "Bank BCA", number: "COMING SOON", logo: "https://images.seeklogo.com/logo-png/23/2/bca-bank-logo-png_seeklogo-232742.png" },
        bri: { label: "Bank BRI", number: "COMING SOON", logo: "https://images.seeklogo.com/logo-png/47/2/bank-rakyat-indonesia-logo-png_seeklogo-474339.png" },
      },
    },
  };

  const copyText = (text, key) => {
    const numberToCopy = text.split(" ")[0];
    if (numberToCopy === "SCAN" || numberToCopy === "COMING") return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(numberToCopy).then(() => {
        setCopied(key);
        setTimeout(() => setCopied(""), 1400);
      });
    } else {
      const temp = document.createElement("textarea");
      temp.value = numberToCopy;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      setCopied(key);
      setTimeout(() => setCopied(""), 1400);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isFormValid = formData.name && formData.email && formData.whatsapp;

  /**
   * Important: Konfirmasi pembayaran sekarang juga melakukan PATCH ke backend
   * untuk menandai booking sebagai 'paid' (simulasi). Setelah sukses, redirect ke /orders.
   */
  const handleConfirmation = async () => {
    if (!isFormValid) {
      alert("Mohon lengkapi semua Detail Pelanggan.");
      return;
    }
    if (!openMethod) {
      alert("Pilih metode pembayaran.");
      return;
    }
    if (!bookingId) {
      alert("Booking ID tidak ditemukan. Kembali ke riwayat atau ulangi pemesanan.");
      return;
    }

    // Optimistik: tampilkan confirmation UI sejenak
    setPaymentStatus("confirmed");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/bookings/${bookingId}/pay`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          payment_method: `${openCategory || "manual"}:${openMethod || "unknown"}`,
          set_status_to: "paid",
        }),
      });

      // jika server balik bukan OK -> ambil teks fallback (bisa jadi HTML 404)
      if (!res.ok) {
        const text = await res.text();
        console.error("Payment confirm failed:", res.status, text);
        alert("Gagal konfirmasi pembayaran. Cek console untuk detail.");
        // kembali ke mode pending agar user bisa coba lagi
        setPaymentStatus("pending");
        return;
      }

      // kalau OK biasanya JSON; parse safe
      let data;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      // sukses: arahkan ke order log
      alert("Pembayaran berhasil (simulasi). Terima kasih!");
      navigate("/orders");
    } catch (err) {
      console.error("Server error saat konfirmasi pembayaran:", err);
      alert("Server error saat konfirmasi pembayaran.");
      setPaymentStatus("pending");
    }
  };

  const ConfirmationScreen = () => (
    <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center p-8 sm:p-12 bg-stone-800 rounded-2xl shadow-xl border-4 border-amber-500">
      <Check size={80} className="mx-auto text-amber-500 mb-4" />
      <h2 className="text-3xl font-extrabold text-stone-100 mb-2">Pembayaran Terkonfirmasi!</h2>
      <p className="text-lg text-stone-300 mb-6">Detail pembayaran Anda telah diterima dan sedang diproses.</p>
      <div className="p-4 bg-stone-900 border border-stone-700 rounded-xl text-left">
        <p className="font-semibold text-amber-500 mb-2">Status Pesanan:</p>
        <div className="flex items-center space-x-3 p-3 bg-stone-800 rounded-lg shadow-inner">
          <svg className="animate-spin h-5 w-5 text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-stone-200 font-medium">Menunggu Verifikasi Admin</span>
        </div>
        <p className="text-sm text-stone-400 mt-3">Admin akan memverifikasi pembayaran Anda menggunakan metode <strong className="text-stone-200">{paymentData[openCategory]?.methods[openMethod]?.label}</strong> dan menghubungi via WhatsApp <strong className="text-stone-200">{formData.whatsapp}</strong>.</p>
      </div>

      <button onClick={() => setPaymentStatus("pending")} className="w-full mt-6 py-3 bg-stone-700 hover:bg-stone-600 text-stone-200 font-semibold rounded-xl transition-colors shadow-md">
        Kembali ke Pembayaran
      </button>
    </motion.div>
  );

  return (
    <div className="max-w-xl mx-auto mt-12 p-4 pt-16 min-h-screen">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-amber-500 drop-shadow-md">Simulasi Pembayaran</h1>

      {paymentStatus === "confirmed" ? (
        <ConfirmationScreen />
      ) : (
        <>
          <div className="bg-stone-800 p-6 rounded-3xl shadow-xl mb-6 border border-stone-700">
            <h2 className="text-2xl font-bold text-stone-100 mb-4">Detail Pelanggan <span className="text-amber-500">(Simulasi)</span></h2>
            <div className="space-y-4">
              <input type="text" name="name" placeholder="Atas Nama" value={formData.name} onChange={handleFormChange} className="w-full p-3 border border-stone-700 bg-stone-900 text-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
              <input type="email" name="email" placeholder="Email Aktif" value={formData.email} onChange={handleFormChange} className="w-full p-3 border border-stone-700 bg-stone-900 text-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
              <input type="tel" name="whatsapp" placeholder="Nomor WhatsApp" value={formData.whatsapp} onChange={handleFormChange} className="w-full p-3 border border-stone-700 bg-stone-900 text-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
            </div>
            <div className="mt-5 p-4 bg-orange-500/20 text-orange-400 border border-orange-500/50 rounded-xl flex items-start text-sm font-medium"><AlertTriangle size={20} className="mr-2 mt-0.5 shrink-0" /><span>Pastikan detail ini benar karena digunakan untuk konfirmasi pemesanan Anda.</span></div>
          </div>

          <h2 className="text-2xl font-bold text-stone-100 mb-4 px-2">Pilih Metode Pembayaran</h2>
          {Object.entries(paymentData).map(([catKey, cat]) => (
            <div key={catKey} className="mb-4">
              <button onClick={() => setOpenCategory(openCategory === catKey ? null : catKey)} className="w-full bg-stone-800 p-5 rounded-2xl shadow-lg flex justify-between items-center font-bold text-stone-200 border border-stone-700 hover:bg-stone-700 transition">
                <span>{cat.label}</span>
                <span className="text-amber-500">{openCategory === catKey ? "▲" : "▼"}</span>
              </button>

              <AnimatePresence>
                {openCategory === catKey && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-2 mt-3">
                    <div className="space-y-3">
                      {Object.entries(cat.methods).map(([methodKey, method]) => (
                        <div key={methodKey}>
                          <button onClick={() => setOpenMethod(openMethod === methodKey ? null : methodKey)} className={`w-full flex items-center gap-4 bg-stone-800 shadow-md rounded-2xl border p-4 transition ${openMethod === methodKey ? "border-amber-500 ring-2 ring-amber-500/20" : "border-stone-700 hover:border-stone-600"}`}>
                            <img src={method.logo} className="w-12 h-12 rounded-xl object-contain p-1 border border-stone-600 bg-white" alt={method.label} onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/48x48/CCCCCC/333333?text=Logo"; }} />
                            <span className="font-semibold text-lg flex-grow text-stone-200 text-left">{method.label}</span>
                            <span className="text-amber-500">{openMethod === methodKey ? "▲" : "▼"}</span>
                          </button>

                          <AnimatePresence>
                            {openMethod === methodKey && (
                              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                <div className="bg-stone-900 border border-stone-700 rounded-2xl p-5 shadow-inner mt-2">
                                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-3">
                                    <div>
                                      <p className="text-sm text-stone-400">{method.number.includes("SCAN QR") ? "Instruksi" : "Nomor Pembayaran"}</p>
                                      <p className="font-mono font-bold text-lg sm:text-xl text-amber-500">{method.number}</p>
                                    </div>

                                    {method.number !== "SCAN QR" && method.number !== "COMING SOON" && (
                                      <button onClick={() => copyText(method.number, methodKey)} className="flex items-center justify-center gap-2 bg-stone-700 hover:bg-stone-600 border border-stone-600 text-stone-200 px-4 py-2 rounded-xl transition">
                                        {copied === methodKey ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}{copied === methodKey ? "Tersalin" : "Salin No."}
                                      </button>
                                    )}
                                  </div>

                                  {method.label === "QRIS" && (
                                    <div className="mt-4 p-5 bg-stone-800 rounded-xl text-center border border-stone-700">
                                      <img src={method.qris_image} className="w-56 mx-auto shadow-lg rounded-lg border-4 border-stone-600 bg-white" alt="QRIS Code" />
                                      <p className="text-center text-sm mt-4 text-stone-300">Scan QR untuk melanjutkan pembayaran.</p>
                                    </div>
                                  )}

                                  {method.number === "COMING SOON" && (
                                    <div className="text-center p-4 bg-stone-800 border border-stone-700 rounded-xl text-stone-400 flex items-center justify-center space-x-2">
                                      <XCircle size={20} className="text-red-400" />
                                      <span>Metode pembayaran ini akan segera tersedia.</span>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <button onClick={handleConfirmation} disabled={!isFormValid || !openMethod} className={`w-full p-4 mt-8 rounded-2xl text-stone-900 font-bold text-lg transition shadow-xl ${!isFormValid || !openMethod ? "bg-stone-600 text-stone-400 cursor-not-allowed shadow-none" : "bg-amber-600 hover:bg-amber-500"}`}>
            Konfirmasi Pembayaran
          </button>

          {(!isFormValid || !openMethod) && <p className="text-center text-sm mt-3 text-red-400">Lengkapi detail pelanggan & pilih metode pembayaran.</p>}
        </>
      )}
    </div>
  );
}
