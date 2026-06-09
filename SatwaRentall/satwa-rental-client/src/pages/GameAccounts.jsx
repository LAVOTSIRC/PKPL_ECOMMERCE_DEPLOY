import React, { useState, useEffect } from "react";
import GameAccountCard from "../components/GameAccountCard";
import { Link } from "react-router-dom";

const API = import.meta.env.VITE_API_URL;

export default function GameAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [search, setSearch] = useState("");
  const [filterGame, setFilterGame] = useState("all");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API}/api/game-accounts`);
        const data = await res.json();
        if (Array.isArray(data)) setAccounts(data);
      } catch (err) {
        console.error("Fetch game accounts error:", err);
      }
    };
    load();
  }, []);

  // Get unique game names for filter
  const gameNames = [...new Set(accounts.map((a) => a?.game).filter(Boolean))];

  const filteredAccounts = accounts.filter((a) => {
    if (!a) return false;
    const nameMatch = (a?.name || a?.nama || "").toLowerCase().includes(search.toLowerCase());
    const gameMatch = filterGame === "all" || a?.game === filterGame;
    return nameMatch && gameMatch;
  });

  return (
    <>
      <div className="min-h-screen pt-24 pb-20">
        <h1 className="text-center text-4xl font-bold mb-4 text-amber-500">
          Sewa Akun Game
        </h1>
        <p className="text-center text-stone-400 mb-10">
          Sewa akun game premium dengan harga terjangkau
        </p>

        {/* Search + Filter */}
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-6 mb-10">
          <input
            type="text"
            placeholder="Cari akun game..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-2/3 px-4 py-3 rounded-xl border border-stone-700 bg-stone-800 text-stone-200 shadow-sm outline-none focus:ring-2 focus:ring-amber-500 transition"
          />

          <select
            value={filterGame}
            onChange={(e) => setFilterGame(e.target.value)}
            className="w-full md:w-1/3 px-4 py-3 rounded-xl border border-stone-700 bg-stone-800 text-stone-200 shadow-sm outline-none focus:ring-2 focus:ring-amber-500 transition"
          >
            <option value="all">Semua Game</option>
            {gameNames.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        {/* LIST AKUN GAME */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
          {filteredAccounts.length === 0 ? (
            <p className="text-center col-span-3 text-stone-500 text-lg">
              Memuat Daftar Akun Game...
            </p>
          ) : (
            filteredAccounts.map((a) => (
              <GameAccountCard key={a.id} account={a} />
            ))
          )}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-black/40 border-t border-stone-800 text-stone-400 py-10 mt-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold mb-3 text-stone-200">SatwaRental</h3>
            <p className="text-stone-400">
              Platform rental barang & akun game terpercaya dengan harga terbaik dan layanan 24 jam.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-3 text-stone-200">Menu</h4>
            <ul className="space-y-2 text-stone-400">
              <li><Link to="/" className="hover:text-amber-500 transition">Home</Link></li>
              <li><Link to="/vehicles" className="hover:text-amber-500 transition">Barang</Link></li>
              <li><Link to="/game-accounts" className="hover:text-amber-500 transition">Akun Game</Link></li>
              <li><Link to="/about" className="hover:text-amber-500 transition">Tentang Kami</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-3 text-stone-200">Kontak</h4>
            <p className="text-stone-400">📍 Medan, Sumatera Utara</p>
            <p className="text-stone-400">☎ 0821-6691-9100</p>
            <p className="text-stone-400">✉ satwarental@gmail.com</p>
          </div>
        </div>

        <p className="text-center text-stone-500 mt-8">
          © {new Date().getFullYear()} SatwaRental — All Rights Reserved
        </p>
      </footer>
    </>
  );
}
