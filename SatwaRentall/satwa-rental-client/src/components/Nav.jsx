import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Nav() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-stone-900/95 backdrop-blur-md shadow-lg border-b border-stone-800 sticky top-0 z-50 transition-all">
      <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold text-amber-500 tracking-wide">
          <Link to="/">SatwaRental</Link>
        </h1>

        {/* Menu */}
        <ul className="flex space-x-6 text-sm font-medium text-stone-300">
          <li>
            <Link to="/" className="hover:text-amber-500 transition">Beranda</Link>
          </li>
          <li>
            <Link to="/vehicles" className="hover:text-amber-500 transition">Barang</Link>
          </li>
          <li>
            <Link to="/game-accounts" className="hover:text-orange-400 transition">Akun Game</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-amber-500 transition">Tentang</Link>
          </li>
          <li>
            <Link to="/terms" className="hover:text-amber-500 transition">Syarat & Ketentuan</Link>
          </li>

          {user ? (
            <>
              {/* Pesanan Saya */}
              <li><Link to="/keranjang" className="hover:text-amber-500 transition">Keranjang</Link></li>
              <li>
                <Link to="/orders" className="hover:text-amber-500 transition">
                  Pesanan Saya
                </Link>
              </li>

              {/* admin panel */}
              {user.role === "admin" && (
                <li>
                  <Link
                    to="/admin"
                    className="hover:text-amber-500 transition"
                  >
                    Admin
                  </Link>
                </li>
              )}

              {/* Profil */}
              <li>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 hover:text-amber-500 transition"
                >
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-xs font-bold shadow-md border border-amber-600/30">
                    {user.username?.charAt(0)?.toUpperCase() || "U"}
                  </span>
                  <span>{user.username}</span>
                </Link>
              </li>

              {/* logout */}
              <li>
                <button
                  onClick={logout}
                  className="text-sm px-4 py-1.5 rounded-lg bg-stone-800 text-stone-300 hover:bg-stone-700 hover:text-white transition"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link
                to="/login"
                className="text-stone-900 font-bold bg-amber-500 px-5 py-2 rounded-lg hover:bg-amber-400 transition shadow-[0_0_15px_rgba(245,158,11,0.4)]"
              >
                Login
              </Link>
            </li>
          )}

        </ul>
      </nav>
    </header>
  );
}
