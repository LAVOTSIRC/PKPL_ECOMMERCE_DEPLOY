import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { cartKey, readCart, removeCartItem } from "../lib/cart";

export default function Cart() {
  const { user } = useAuth();
  const [items, setItems] = useState(() => readCart(user.id));
  const [error, setError] = useState("");

  useEffect(() => {
    function refresh(event) {
      if (event.key === null || event.key === cartKey(user.id)) setItems(readCart(user.id));
    }
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [user.id]);

  function remove(item) {
    try {
      setItems(removeCartItem(user.id, item.type, item.id));
      setError("");
    } catch {
      setError("Item gagal dihapus. Periksa penyimpanan browser.");
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-stone-100">
      <h1 className="mb-6 text-3xl font-bold">Keranjang sewa</h1>
      {items.length === 0 ? (
        <p className="py-4 text-stone-300">Keranjangmu masih kosong. Pilih barang atau akun game untuk mulai menyewa.</p>
      ) : (
        <ul className="divide-y divide-stone-700 border-y border-stone-700">
          {items.map((item) => (
            <li key={item.type + item.id} className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="min-w-0">
                <p className="text-sm text-stone-400">{item.type === "game" ? "Akun game" : "Barang"}</p>
                <h2 className="break-words text-lg font-semibold">{item.name}</h2>
                <p className="text-stone-300">Rp {Number(item.dailyRate).toLocaleString("id-ID")} / hari</p>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => remove(item)} aria-label={`Hapus ${item.name}`} className="py-2 text-sm text-stone-300 hover:underline">Hapus</button>
                <Link className="rounded-lg bg-amber-500 px-4 py-2 font-bold text-stone-950 hover:bg-amber-400" to={`/${item.type === "game" ? "booking-game" : "booking"}/${item.id}`}>Pilih tanggal</Link>
              </div>
            </li>
          ))}
        </ul>
      )}
      {error && <p role="alert" className="mt-4 text-red-300">{error}</p>}
      <div className="mt-6 flex flex-wrap gap-5 text-amber-400">
        <Link className="underline" to="/vehicles">Lihat barang</Link>
        <Link className="underline" to="/game-accounts">Lihat akun game</Link>
      </div>
    </main>
  );
}
