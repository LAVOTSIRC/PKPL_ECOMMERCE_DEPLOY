import React from "react";
import { useNavigate } from "react-router-dom";

export default function GameAccountCard({ account }) {
  const nav = useNavigate();

  const handleSewa = () => {
    nav(`/game-accounts/${account.id}`);
  };

  // Count images
  const imageCount = 1 + (Array.isArray(account.images) ? account.images.length : 0);

  return (
    <div className="bg-stone-800 shadow-[0_4px_20px_rgba(0,0,0,0.3)] rounded-3xl overflow-hidden hover:shadow-[0_8px_30px_rgba(217,119,6,0.15)] transition transform hover:-translate-y-2 border border-stone-700">
      <div className="relative overflow-hidden">
        <img
          src={account.image_url || "https://placehold.co/400x250/1a1a2e/e94560?text=Game+Account"}
          alt={account.name}
          className="w-full h-56 object-cover bg-stone-900"
        />
        <span className="absolute top-3 right-3 bg-orange-600 text-stone-100 text-xs font-bold px-3 py-1 rounded-full shadow-md border border-orange-500/50">
          {account.game}
        </span>
        {imageCount > 1 && (
          <span className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
            🖼️ {imageCount} foto
          </span>
        )}
      </div>

      <div className="p-6">
        <h4 className="text-xl font-bold text-stone-100">{account.name}</h4>
        <p className="text-stone-400 text-sm mb-3">{account.description || account.game}</p>

        <p className="text-amber-500 font-extrabold mb-4 text-xl">
          Rp {Number(account.price_per_day).toLocaleString()}/hari
        </p>

        {Array.isArray(account.specification) && account.specification.length > 0 && (
          <ul className="mb-6 text-sm text-stone-400 space-y-1.5 font-medium">
            {account.specification.slice(0, 3).map((sp, i) => (
              <li key={i} className="flex gap-2">
                <span>•</span>
                <span>{sp}</span>
              </li>
            ))}
            {account.specification.length > 3 && (
              <li className="text-amber-500/70 text-xs">+{account.specification.length - 3} lainnya...</li>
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
