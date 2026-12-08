import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { addItemToCart } from "../utils/cartStorage";

export default function AddToCart({ type, item }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  if (!user) return null;

  function add() {
    try {
      addItemToCart({
        item_type: type === "game" ? "game_account" : "vehicle",
        item_id: item.id,
        name: item.name ?? item.nama,
        price_per_day: item.price_per_day ?? item.harga,
      }, user.id);
      navigate("/keranjang");
    } catch {
      setError("Keranjang gagal disimpan. Periksa penyimpanan browser.");
    }
  }

  return (
    <>
      <button type="button" onClick={add} className="mt-2 rounded-xl border border-stone-600 px-4 py-3 font-semibold text-stone-200 hover:border-amber-500">
        Tambah ke keranjang
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-red-300">{error}</p>}
    </>
  );
}
