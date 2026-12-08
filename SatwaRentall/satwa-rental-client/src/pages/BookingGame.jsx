import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { removeCartItem } from "../utils/cartStorage";

const API = import.meta.env.VITE_API_URL;

export default function BookingGame() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [account, setAccount] = useState(null);
  const [tanggalMulai, setTanggalMulai] = useState("");
  const [tanggalSelesai, setTanggalSelesai] = useState("");
  const [totalHarga, setTotalHarga] = useState(0);

  useEffect(() => {
    fetch(`${API}/api/game-accounts/${id}`)
      .then((r) => r.json())
      .then((data) => setAccount(data))
      .catch((err) => console.error("Gagal ambil akun game:", err));
  }, [id]);

  useEffect(() => {
    if (!account || !tanggalMulai || !tanggalSelesai) return;

    const start = new Date(tanggalMulai);
    const end = new Date(tanggalSelesai);

    if (end < start) {
      setTotalHarga(0);
      return;
    }

    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    setTotalHarga(days * account.price_per_day);
  }, [tanggalMulai, tanggalSelesai, account]);

  if (!account) {
    return <p className="pt-24 text-center text-lg text-stone-400">Memuat data akun game...</p>;
  }

  const specs =
    typeof account.specification === "string"
      ? account.specification
          .split(/,|\n|;/)
          .map((s) => s.trim())
          .filter((s) => s.length > 0)
      : account.specification || [];

  const handleBooking = async () => {
    if (!tanggalMulai || !tanggalSelesai) return alert("Isi tanggal mulai dan selesai.");

    const payload = {
      game_account_id: account.id,
      start_date: tanggalMulai,
      end_date: tanggalSelesai,
    };

    try {
      const res = await fetch(`${API}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.msg || "Gagal membuat booking.");

      try {
        removeCartItem(user.id, "game_account", id, { oneUnit: true });
      } catch (error) {
        console.warn("Keranjang gagal diperbarui setelah pemesanan.", error);
      }
      navigate(`/payment?bookingId=${data.booking.id}`);
    } catch (err) {
      console.error(err);
      alert("Server error saat membuat booking.");
    }
  };

  return (
    <div className="pt-24 pb-16 container mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-amber-500">Form Sewa Akun Game</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-stone-800 shadow-xl border border-stone-700 rounded-3xl p-8">
          <h2 className="text-xl font-bold mb-6 text-stone-100 border-b border-stone-700 pb-2">Akun Game Dipilih</h2>

          <div className="w-full flex justify-center">
            <img
              src={account.image_url || "https://placehold.co/340x230/1a1a2e/e94560?text=Game+Account"}
              alt={account.name}
              className="rounded-lg object-cover shadow-md"
              style={{
                width: "340px",
                height: "230px",
                objectFit: "cover",
              }}
            />
          </div>

          <h3 className="text-2xl font-bold mt-6 text-stone-100">{account.name}</h3>
          <p className="text-amber-500 font-bold">{account.game}</p>
          {account.description && (
            <p className="text-stone-400 text-sm mt-1">{account.description}</p>
          )}
          <p className="text-amber-500 font-extrabold text-xl mt-2">
            Rp {Number(account.price_per_day).toLocaleString()}/hari
          </p>

          {specs.length > 0 && (
            <div className="mt-6">
              <h4 className="font-bold mb-2 text-stone-200">Detail Akun:</h4>
              <ul className="list-disc ml-5 text-stone-400 space-y-1">
                {specs.map((sp, i) => (
                  <li key={i}>{sp}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="bg-stone-800 shadow-xl border border-stone-700 rounded-3xl p-8">
          <h2 className="text-xl font-bold mb-6 text-stone-100 border-b border-stone-700 pb-2">Isi Data Pemesanan</h2>

          <div className="mb-5">
            <label className="font-semibold block mb-2 text-stone-300">Tanggal Mulai</label>
            <input
              type="date"
              className="border border-stone-700 bg-stone-900 text-stone-200 p-3 w-full rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition"
              value={tanggalMulai}
              onChange={(e) => setTanggalMulai(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label className="font-semibold block mb-2 text-stone-300">Tanggal Selesai</label>
            <input
              type="date"
              className="border border-stone-700 bg-stone-900 text-stone-200 p-3 w-full rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition"
              value={tanggalSelesai}
              onChange={(e) => setTanggalSelesai(e.target.value)}
            />
          </div>

          <div className="mt-8 p-6 bg-stone-900 border border-stone-700 rounded-2xl">
            <h3 className="font-bold text-lg mb-4 text-stone-200">Ringkasan Pemesanan</h3>

            <div className="space-y-2 text-stone-400">
              <p><strong className="text-stone-300">Akun Game:</strong> {account.name}</p>
              <p><strong className="text-stone-300">Game:</strong> {account.game}</p>
              <p><strong className="text-stone-300">Tanggal:</strong> {tanggalMulai || "-"} sampai {tanggalSelesai || "-"}</p>
              <p><strong className="text-stone-300">Harga/Hari:</strong> Rp {Number(account.price_per_day).toLocaleString()}</p>
            </div>

            <hr className="my-4 border-stone-700" />

            <p className="text-2xl font-bold text-amber-500">
              Total: Rp {totalHarga.toLocaleString()}
            </p>
          </div>

          <button
            onClick={handleBooking}
            className="mt-6 w-full bg-amber-600 text-stone-900 font-bold py-4 rounded-xl hover:bg-amber-500 transition shadow-lg"
          >
            Konfirmasi Pesanan
          </button>
        </div>
      </div>
    </div>
  );
}
