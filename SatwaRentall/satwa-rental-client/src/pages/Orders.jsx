import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const API = import.meta.env.VITE_API_URL;

export default function Orders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API}/api/bookings/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("load orders:", err);
      }
    };
    load();
  }, []);

  return (
    <div className="pt-24 container mx-auto px-4 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-amber-500">Riwayat Pemesanan</h1>
      {orders.length === 0 && <p className="text-stone-400">Tidak ada pemesanan.</p>}
      {orders.map((b) => (
        <div key={b.id} className="p-5 bg-stone-800 shadow-lg border border-stone-700 rounded-2xl mb-4 hover:shadow-xl transition">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl font-semibold text-stone-100">{b.vehicles?.name || b.game_accounts?.name || "—"}</h2>
            {b.game_accounts?.name && (
              <span className="text-xs bg-orange-600 text-white font-bold px-3 py-1 rounded-full shadow-md">Akun Game</span>
            )}
          </div>
          <p className="text-stone-300">{b.start_date} → {b.end_date}</p>
          <p className="text-amber-500 font-bold mt-2 text-lg">Total: Rp {Number(b.total_price).toLocaleString()}</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <p className="text-sm text-stone-400">Status Pembayaran: <span className="font-semibold text-stone-200">{b.payment_status}</span></p>
            <p className="text-sm text-stone-400">Status Booking: <span className="font-semibold text-stone-200">{b.booking_status}</span></p>
            <p className="text-xs text-stone-500 mt-1">Kode: {b.booking_code}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
