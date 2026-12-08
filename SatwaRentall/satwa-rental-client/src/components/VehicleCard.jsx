import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddToCart from "./AddToCart";

const FALLBACK_IMAGE = "https://placehold.co/800x500/292524/f59e0b?text=Kendaraan+SatwaRentall";

function formatRupiah(value) {
  const amount = Number(value);
  return Number.isFinite(amount) ? `Rp ${amount.toLocaleString("id-ID")}` : "Harga belum tersedia";
}

function formatSpecification(item) {
  if (item == null) return "";
  if (typeof item === "string" || typeof item === "number") return String(item);
  if (typeof item === "object") {
    if (item.key && item.value != null) return `${item.key}: ${item.value}`;
    if (item.label && item.value != null) return `${item.label}: ${item.value}`;
    return Object.entries(item).map(([key, value]) => `${key}: ${value}`).join(" · ");
  }
  return "";
}

export default function VehicleCard({ v }) {
  const navigate = useNavigate();
  const [imageSrc, setImageSrc] = useState(v.gambar ?? v.image_url ?? FALLBACK_IMAGE);
  const name = v.nama ?? v.name ?? "Kendaraan";
  const type = v.jenis ?? v.type ?? "Jenis belum ditentukan";
  const price = v.harga ?? v.price_per_day;
  const specifications = (Array.isArray(v.spesifikasi) ? v.spesifikasi : Array.isArray(v.specification) ? v.specification : [])
    .map(formatSpecification).filter(Boolean);
  const imageCount = Math.max(1, (Array.isArray(v.images) ? v.images.length : 0) + 1);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-700 bg-stone-800 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-amber-600/60 hover:shadow-xl">
      <div className="relative overflow-hidden bg-stone-900">
        <img src={imageSrc || FALLBACK_IMAGE} alt={name} loading="lazy" onError={() => setImageSrc(FALLBACK_IMAGE)} className="h-56 w-full object-cover transition duration-500 hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full border border-amber-500/30 bg-stone-950/80 px-3 py-1 text-xs font-semibold text-amber-300">{type}</span>
        {imageCount > 1 && <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-1 text-xs text-white">{imageCount} foto</span>}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="line-clamp-1 text-xl font-bold text-stone-100" title={name}>{name}</h2>
        <p className="mt-2 text-lg font-extrabold text-amber-400">{formatRupiah(price)}<span className="ml-1 text-xs font-medium text-stone-400">/ hari</span></p>

        <div className="mt-4 min-h-20 flex-1">
          {specifications.length > 0 ? (
            <ul className="space-y-2 text-sm text-stone-300">
              {specifications.slice(0, 3).map((specification, index) => <li key={`${index}-${specification}`} className="flex gap-2"><span className="text-amber-500">•</span><span className="line-clamp-2">{specification}</span></li>)}
              {specifications.length > 3 && <li className="text-xs text-amber-400">+{specifications.length - 3} spesifikasi lainnya</li>}
            </ul>
          ) : <p className="text-sm text-stone-500">Belum ada spesifikasi tambahan.</p>}
        </div>

        <button type="button" onClick={() => navigate(`/vehicles/${v.id}`)} className="mt-5 w-full rounded-xl bg-amber-600 px-4 py-3 font-bold text-stone-950 transition hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2 focus:ring-offset-stone-800">
          Lihat Detail & Sewa
        </button>
        <AddToCart type="vehicle" item={v} />
      </div>
    </article>
  );
}
