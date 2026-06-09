import React from "react";
import { useNavigate } from "react-router-dom";

export default function VehicleCard({ v }) {
  const nav = useNavigate();

  const handleSewa = () => {
    nav(`/vehicles/${v.id}`);
  };

  const nama = v.nama ?? v.name ?? "Unknown";
  const jenis = v.jenis ?? v.type ?? "-";
  const price = v.harga ?? v.price_per_day ?? 0;
  const gambar = v.gambar ?? v.image_url ?? "";
  const spesifikasi = Array.isArray(v.spesifikasi) ? v.spesifikasi : (Array.isArray(v.specification) ? v.specification : []);

  const imageCount = 1 + (Array.isArray(v.images) ? v.images.length : 0);

  return (
    <div className="bg-stone-800 shadow-[0_4px_20px_rgba(0,0,0,0.3)] rounded-3xl overflow-hidden hover:shadow-[0_8px_30px_rgba(217,119,6,0.15)] transition transform hover:-translate-y-2 border border-stone-700">
      <div className="relative overflow-hidden">
        <img src={gambar} alt={nama} className="w-full h-56 object-cover bg-stone-900" />
        {imageCount > 1 && (
          <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
            🖼️ {imageCount} foto
          </span>
        )}
      </div>

      <div className="p-6">
        <h4 className="text-xl font-bold text-stone-100">{nama}</h4>
        <p className="text-stone-400 text-sm mb-3">{jenis}</p>

        <p className="text-amber-500 font-extrabold mb-4 text-xl">
          Rp {Number(price).toLocaleString()}/hari
        </p>

        {spesifikasi.length > 0 && (
          <ul className="mb-6 text-sm text-stone-400 space-y-1.5 font-medium">
            {spesifikasi.slice(0, 3).map((sp, i) => {
              let text = sp;
              if (typeof sp === "object" && sp !== null) {
                text = sp.key && sp.value ? `${sp.key}: ${sp.value}` : JSON.stringify(sp);
              } else {
                text = String(sp);
              }
              if (text === '"[object Object]"' || text === "[object Object]") return null;

              return (
                <li key={i} className="flex gap-2">
                  <span>•</span>
                  <span>{text}</span>
                </li>
              );
            })}
            {spesifikasi.length > 3 && (
              <li className="text-amber-500/70 text-xs">+{spesifikasi.length - 3} lainnya...</li>
            )}
          </ul>
        )}

        <button
          onClick={handleSewa}
          className="w-full bg-amber-600 text-stone-900 font-bold py-3 rounded-xl hover:bg-amber-500 transition shadow-lg"
        >
          Sewa Sekarang
        </button>
      </div>
    </div>
  );
}
