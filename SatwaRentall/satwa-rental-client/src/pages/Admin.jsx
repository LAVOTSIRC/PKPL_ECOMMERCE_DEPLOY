import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const { user, token, logout } = useAuth();
  const nav = useNavigate();

  const API = import.meta.env.VITE_API_URL;

  // ==========================
  // TAB STATE
  // ==========================
  const [activeTab, setActiveTab] = useState("barang");

  // ==========================
  // BARANG STATE
  // ==========================
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nama: "",
    jenis: "",
    harga: "",
    gambar: "",
    spesifikasi: "",
    images: ""
  });

  // ==========================
  // AKUN GAME STATE
  // ==========================
  const [gameAccounts, setGameAccounts] = useState([]);
  const [gameForm, setGameForm] = useState({
    id: null,
    nama: "",
    game: "",
    harga: "",
    gambar: "",
    deskripsi: "",
    spesifikasi: "",
    images: ""
  });

  // ==========================
  // LOG STATE
  // ==========================
  const [logs, setLogs] = useState([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  // ==========================
  // FETCH FUNCTIONS
  // ==========================
  const loadVehicles = async () => {
    try {
      const res = await fetch(`${API}/api/vehicles`);
      const data = await res.json();
      if (Array.isArray(data)) setVehicles(data);
    } catch (err) {
      console.error("Fetch vehicles error:", err);
    }
  };

  const loadGameAccounts = async () => {
    try {
      const res = await fetch(`${API}/api/game-accounts`);
      const data = await res.json();
      if (Array.isArray(data)) setGameAccounts(data);
    } catch (err) {
      console.error("Fetch game accounts error:", err);
    }
  };

  const loadLogs = async () => {
    setLoadingLogs(true);
    try {
      const res = await fetch(`${API}/api/bookings/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        const text = await res.text();
        console.error("Failed load logs:", res.status, text);
        setLogs([]);
        setLoadingLogs(false);
        return;
      }
      const data = await res.json();
      setLogs(data || []);
    } catch (err) {
      console.error("Load logs error:", err);
      setLogs([]);
    } finally {
      setLoadingLogs(false);
    }
  };

  // ==========================
  // CHECK ADMIN & LOAD DATA
  // ==========================
  useEffect(() => {
    if (!user || user.role !== "admin") {
      alert("Akses ditolak! Anda bukan admin.");
      nav("/login");
      return;
    }
    loadVehicles();
    loadGameAccounts();
    loadLogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // ==========================
  // BARANG CRUD
  // ==========================
  const resetForm = () =>
    setForm({ id: null, nama: "", jenis: "", harga: "", gambar: "", spesifikasi: "", images: "" });

  const save = async (e) => {
    e.preventDefault();
    if (!form.nama || !form.harga) return alert("Isi nama dan harga.");

    const payload = {
      name: form.nama,
      type: form.jenis,
      price_per_day: Number(form.harga),
      image_url: form.gambar,
      specification: form.spesifikasi.split("\n").map((s) => s.trim()).filter((s) => s !== ""),
      images: form.images.split("\n").map((s) => s.trim()).filter((s) => s !== "")
    };

    const method = form.id ? "PUT" : "POST";
    const endpoint = form.id ? `${API}/api/vehicles/${form.id}` : `${API}/api/vehicles`;

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg || "Gagal menyimpan.");
      loadVehicles();
      resetForm();
    } catch (err) {
      console.error("Save vehicle error:", err);
      alert("Server error saat menyimpan barang.");
    }
  };

  const edit = (v) => {
    let specText = "";
    if (v.specification && Array.isArray(v.specification)) {
      specText = v.specification.map(s => {
        if (typeof s === "object" && s !== null) {
          return s.key && s.value ? `${s.key}: ${s.value}` : JSON.stringify(s);
        }
        return String(s);
      }).join("\n");
    }

    setForm({
      id: v.id,
      nama: v.name,
      jenis: v.type,
      harga: v.price_per_day,
      gambar: v.image_url,
      spesifikasi: specText,
      images: v.images?.join("\n") || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const remove = async (id) => {
    if (!confirm("Hapus barang ini?")) return;
    try {
      const res = await fetch(`${API}/api/vehicles/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg || "Gagal menghapus.");
      loadVehicles();
    } catch (err) {
      console.error("Delete vehicle error:", err);
      alert("Server error saat menghapus barang.");
    }
  };

  // ==========================
  // AKUN GAME CRUD
  // ==========================
  const resetGameForm = () =>
    setGameForm({ id: null, nama: "", game: "", harga: "", gambar: "", deskripsi: "", spesifikasi: "", images: "" });

  const saveGame = async (e) => {
    e.preventDefault();
    if (!gameForm.nama || !gameForm.harga || !gameForm.game) return alert("Isi nama, game, dan harga.");

    const payload = {
      name: gameForm.nama,
      game: gameForm.game,
      price_per_day: Number(gameForm.harga),
      image_url: gameForm.gambar,
      description: gameForm.deskripsi,
      specification: gameForm.spesifikasi.split("\n").map((s) => s.trim()).filter((s) => s !== ""),
      images: gameForm.images.split("\n").map((s) => s.trim()).filter((s) => s !== "")
    };

    const method = gameForm.id ? "PUT" : "POST";
    const endpoint = gameForm.id ? `${API}/api/game-accounts/${gameForm.id}` : `${API}/api/game-accounts`;

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg || "Gagal menyimpan.");
      loadGameAccounts();
      resetGameForm();
    } catch (err) {
      console.error("Save game account error:", err);
      alert("Server error saat menyimpan akun game.");
    }
  };

  const editGame = (a) => {
    let specText = "";
    if (a.specification && Array.isArray(a.specification)) {
      specText = a.specification.map(s => {
        if (typeof s === "object" && s !== null) {
          return s.key && s.value ? `${s.key}: ${s.value}` : JSON.stringify(s);
        }
        return String(s);
      }).join("\n");
    }

    setGameForm({
      id: a.id,
      nama: a.name,
      game: a.game,
      harga: a.price_per_day,
      gambar: a.image_url || "",
      deskripsi: a.description || "",
      spesifikasi: specText,
      images: a.images?.join("\n") || ""
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removeGame = async (id) => {
    if (!confirm("Hapus akun game ini?")) return;
    try {
      const res = await fetch(`${API}/api/game-accounts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) return alert(data.msg || "Gagal menghapus.");
      loadGameAccounts();
    } catch (err) {
      console.error("Delete game account error:", err);
      alert("Server error saat menghapus akun game.");
    }
  };

  // ==========================
  // ADMIN ACTIONS ON BOOKINGS
  // ==========================
  const markPaid = async (bookingId) => {
    if (!confirm("Tandai pembayaran sebagai LUNAS untuk booking ini?")) return;
    try {
      const res = await fetch(`${API}/api/bookings/${bookingId}/pay`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ set_status_to: "paid", payment_method: "admin_verify" })
      });
      if (!res.ok) {
        const text = await res.text();
        console.error("markPaid failed:", res.status, text);
        alert("Gagal menandai lunas. Cek console.");
        return;
      }
      await loadLogs();
      alert("Booking ditandai sebagai LUNAS.");
    } catch (err) {
      console.error("markPaid error:", err);
      alert("Server error saat menandai lunas.");
    }
  };

  const markCompleted = async (bookingId) => {
    if (!confirm("Tandai booking ini sebagai SELESAI?")) return;
    try {
      const res = await fetch(`${API}/api/bookings/${bookingId}/pay`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ set_status_to: "completed", payment_method: "admin_update" })
      });
      if (!res.ok) {
        const text = await res.text();
        console.error("markCompleted failed:", res.status, text);
        alert("Gagal menandai selesai. Cek console.");
        return;
      }
      await loadLogs();
      alert("Booking ditandai sebagai SELESAI.");
    } catch (err) {
      console.error("markCompleted error:", err);
      alert("Server error saat menandai selesai.");
    }
  };

  // ==========================
  // RENDER
  // ==========================
  return (
    <div className="p-6 container mx-auto min-h-screen text-stone-200">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-amber-500">Dashboard Admin</h1>
        <div>
          <span className="mr-4">Halo, {user?.username}</span>
          <button
            onClick={() => { logout(); nav("/login"); }}
            className="bg-stone-800 text-stone-300 px-4 py-1.5 rounded-lg hover:bg-stone-700 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-2 mb-8 border-b border-stone-700 pb-3">
        <button
          onClick={() => setActiveTab("barang")}
          className={`px-5 py-2.5 rounded-t-xl font-semibold transition ${activeTab === "barang" ? "bg-amber-600 text-stone-900" : "bg-stone-800 text-stone-400 hover:bg-stone-700"}`}
        >
          📦 Barang
        </button>
        <button
          onClick={() => setActiveTab("game")}
          className={`px-5 py-2.5 rounded-t-xl font-semibold transition ${activeTab === "game" ? "bg-orange-600 text-stone-100" : "bg-stone-800 text-stone-400 hover:bg-stone-700"}`}
        >
          Akun Game
        </button>
        <button
          onClick={() => setActiveTab("logs")}
          className={`px-5 py-2.5 rounded-t-xl font-semibold transition ${activeTab === "logs" ? "bg-emerald-600 text-white" : "bg-stone-800 text-stone-400 hover:bg-stone-700"}`}
        >
          📋 Log Transaksi
        </button>
      </div>

      {/* ===== TAB: BARANG ===== */}
      {activeTab === "barang" && (
        <>
          {/* FORM INPUT */}
          <div className="bg-stone-800 p-8 rounded-2xl shadow-xl border border-stone-700 mb-8 max-w-lg">
            <h2 className="font-semibold mb-4 text-amber-500 text-xl border-b border-stone-700 pb-2">
              {form.id ? "Edit Barang" : "Tambah Barang"}
            </h2>
            <form onSubmit={save} className="space-y-4">
              <input value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} placeholder="Nama Barang" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
              <input value={form.jenis} onChange={(e) => setForm({ ...form, jenis: e.target.value })} placeholder="Jenis (Elektronik/Kamera dll)" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
              <input value={form.harga} onChange={(e) => setForm({ ...form, harga: e.target.value })} placeholder="Harga per hari" type="number" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
              <input value={form.gambar} onChange={(e) => setForm({ ...form, gambar: e.target.value })} placeholder="URL Gambar" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none" />
              <textarea value={form.spesifikasi} onChange={(e) => setForm({ ...form, spesifikasi: e.target.value })} placeholder={`Spesifikasi (1 baris = 1 poin)\nAC Dingin\n7 Kursi\nTransmisi Manual`} className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl h-32 focus:ring-2 focus:ring-amber-500 outline-none" />
              <textarea value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} placeholder={`Foto Detail (1 URL per baris)\nhttps://example.com/foto1.jpg\nhttps://example.com/foto2.jpg`} className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl h-24 focus:ring-2 focus:ring-amber-500 outline-none" />
              <div className="flex gap-3 pt-2">
                <button type="submit" className="bg-amber-600 text-stone-900 font-bold px-6 py-2.5 rounded-xl hover:bg-amber-500 transition">{form.id ? "Update" : "Simpan"}</button>
                <button type="button" onClick={resetForm} className="bg-stone-700 text-stone-300 px-6 py-2.5 rounded-xl hover:bg-stone-600 transition">Reset</button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {vehicles.filter(Boolean).map((v) => (
              <div key={v.id} className="bg-stone-800 p-5 rounded-2xl shadow border border-stone-700">
                <img src={v.image_url} alt={v.name} className="h-40 w-full object-cover mb-4 rounded-xl" />
                <h3 className="font-bold text-stone-100">{v.name}</h3>
                <p className="text-sm text-stone-400 mb-1">{v.type}</p>
                <p className="text-amber-500 font-bold">Rp {Number(v.price_per_day).toLocaleString()}</p>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => edit(v)} className="px-4 py-1.5 bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 rounded hover:bg-yellow-500 hover:text-stone-900 transition">Edit</button>
                  <button onClick={() => remove(v.id)} className="px-4 py-1.5 bg-red-500/20 text-red-400 border border-red-500/50 rounded hover:bg-red-500 hover:text-white transition">Hapus</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ===== TAB: AKUN GAME ===== */}
      {activeTab === "game" && (
        <>
          {/* FORM INPUT GAME */}
          <div className="bg-stone-800 p-8 rounded-2xl shadow-xl border-l-4 border-l-orange-500 border-stone-700 mb-8 max-w-lg">
            <h2 className="font-semibold mb-4 text-orange-500 text-xl border-b border-stone-700 pb-2">
              {gameForm.id ? "Edit Akun Game" : "Tambah Akun Game"}
            </h2>
            <form onSubmit={saveGame} className="space-y-4">
              <input value={gameForm.nama} onChange={(e) => setGameForm({ ...gameForm, nama: e.target.value })} placeholder="Nama Akun (contoh: Akun ML Sultan)" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
              <input value={gameForm.game} onChange={(e) => setGameForm({ ...gameForm, game: e.target.value })} placeholder="Nama Game (contoh: Mobile Legends)" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
              <input value={gameForm.harga} onChange={(e) => setGameForm({ ...gameForm, harga: e.target.value })} placeholder="Harga per hari" type="number" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
              <input value={gameForm.gambar} onChange={(e) => setGameForm({ ...gameForm, gambar: e.target.value })} placeholder="URL Gambar" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
              <input value={gameForm.deskripsi} onChange={(e) => setGameForm({ ...gameForm, deskripsi: e.target.value })} placeholder="Deskripsi singkat" className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" />
              <textarea value={gameForm.spesifikasi} onChange={(e) => setGameForm({ ...gameForm, spesifikasi: e.target.value })} placeholder={`Detail Akun (1 baris = 1 poin)\nRank Mythical Glory\n150+ Skin\nEmblemsAll Max`} className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl h-32 focus:ring-2 focus:ring-orange-500 outline-none" />
              <textarea value={gameForm.images} onChange={(e) => setGameForm({ ...gameForm, images: e.target.value })} placeholder={`Foto Detail/Screenshot (1 URL per baris)\nhttps://example.com/screenshot1.jpg\nhttps://example.com/screenshot2.jpg`} className="w-full border border-stone-700 bg-stone-900 text-stone-200 px-4 py-3 rounded-xl h-24 focus:ring-2 focus:ring-orange-500 outline-none" />
              <div className="flex gap-3 pt-2">
                <button type="submit" className="bg-orange-600 text-stone-100 font-bold px-6 py-2.5 rounded-xl hover:bg-orange-500 transition">{gameForm.id ? "Update" : "Simpan"}</button>
                <button type="button" onClick={resetGameForm} className="bg-stone-700 text-stone-300 px-6 py-2.5 rounded-xl hover:bg-stone-600 transition">Reset</button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {gameAccounts.filter(Boolean).map((a) => (
              <div key={a.id} className="bg-stone-800 p-5 rounded-2xl shadow border-l-4 border-l-orange-500 border border-stone-700">
                <img src={a.image_url || "https://placehold.co/400x200/1a1a2e/e94560?text=Game"} alt={a.name} className="h-40 w-full object-cover mb-4 rounded-xl" />
                <h3 className="font-bold text-stone-100">{a.name}</h3>
                <p className="text-sm text-orange-500 font-medium mb-1">{a.game}</p>
                {a.description && <p className="text-sm text-stone-400 mb-2">{a.description}</p>}
                <p className="text-amber-500 font-bold">Rp {Number(a.price_per_day).toLocaleString()}/hari</p>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => editGame(a)} className="px-4 py-1.5 bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 rounded hover:bg-yellow-500 hover:text-stone-900 transition">Edit</button>
                  <button onClick={() => removeGame(a.id)} className="px-4 py-1.5 bg-red-500/20 text-red-400 border border-red-500/50 rounded hover:bg-red-500 hover:text-white transition">Hapus</button>
                </div>
              </div>
            ))}
            {gameAccounts.length === 0 && (
              <p className="text-stone-500 col-span-3 text-center py-8">Belum ada akun game. Tambahkan akun game pertama Anda!</p>
            )}
          </div>
        </>
      )}

      {/* ===== TAB: LOG TRANSAKSI ===== */}
      {activeTab === "logs" && (
        <>
          <h2 className="text-xl font-bold mt-2 mb-4 text-amber-500">Log Transaksi</h2>
          <div className="bg-stone-800 p-6 shadow-xl border border-stone-700 rounded-2xl">
            {loadingLogs && <p className="text-stone-400">Memuat log...</p>}
            {!loadingLogs && logs.length === 0 && <p className="text-stone-400">Tidak ada transaksi.</p>}

            {logs.map((l) => (
              <div key={l.id} className="border-b border-stone-700 py-4 flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-baseline gap-3 mb-1">
                    <h3 className="font-bold text-stone-100">
                      {l.vehicles?.name || l.game_accounts?.name || "— Item"}
                    </h3>
                    {l.game_accounts?.name && (
                      <span className="text-xs bg-orange-500/20 text-orange-400 border border-orange-500/30 px-2 py-0.5 rounded-full font-bold">Akun Game</span>
                    )}
                    {l.vehicles?.name && (
                      <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">📦 Barang</span>
                    )}
                    <span className="text-xs text-stone-500">({l.booking_code})</span>
                  </div>
                  <p className="text-sm text-stone-400">{l.start_date} → {l.end_date}</p>
                  <p className="text-sm text-amber-500 font-bold mt-1">Rp {Number(l.total_price).toLocaleString()}</p>
                  <p className="text-sm text-stone-400 mt-1">Pembayaran: <span className="font-semibold text-stone-200">{l.payment_status}</span> — Status: <span className="font-semibold text-stone-200">{l.booking_status}</span></p>
                  <p className="text-sm text-stone-400">Pelanggan: <span className="font-semibold text-stone-200">{l.users?.username || l.users?.email || "Anon"}</span></p>
                  <p className="text-xs text-stone-500">Email: {l.users?.email || "-"}</p>
                </div>

                <div className="mt-4 md:mt-0 flex gap-2">
                  <button onClick={() => markPaid(l.id)} className="px-4 py-2 bg-emerald-600/20 text-emerald-400 border border-emerald-500/50 rounded-lg hover:bg-emerald-600 hover:text-white transition font-medium text-sm">Tandai Lunas</button>
                  <button onClick={() => markCompleted(l.id)} className="px-4 py-2 bg-amber-600/20 text-amber-500 border border-amber-500/50 rounded-lg hover:bg-amber-600 hover:text-stone-900 transition font-medium text-sm">Tandai Selesai</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
