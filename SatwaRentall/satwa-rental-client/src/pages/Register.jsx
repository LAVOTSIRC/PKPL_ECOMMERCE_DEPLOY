import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (form.password !== form.confirmPassword) {
      setMessage("Password tidak sama!");
      return;
    }

    setLoading(true);

    const res = await register({
      username: form.username,
      email: form.email,
      password: form.password,
    });

    setLoading(false);

    if (!res.ok) {
      setMessage(res.message);
      return;
    }

    setMessage("Berhasil mendaftar!");

    setTimeout(() => navigate("/login"), 1000);
  }

  return (
    <div className="flex justify-center items-center pt-24 pb-12 px-6 min-h-screen">
      <div className="bg-stone-800 shadow-2xl border border-stone-700 rounded-3xl p-10 w-full max-w-md">
        
        <h1 className="text-3xl font-extrabold text-center text-amber-500 mb-8">
          Daftar Akun
        </h1>

        {message && (
          <p className={`mb-6 text-center font-medium ${message === "Berhasil mendaftar!" ? "text-emerald-400" : "text-red-400"}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-sm font-semibold text-stone-300 mb-2">Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full border border-stone-700 bg-stone-900 text-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-300 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-stone-700 bg-stone-900 text-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-300 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border border-stone-700 bg-stone-900 text-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-stone-300 mb-2">Konfirmasi Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              className="w-full border border-stone-700 bg-stone-900 text-stone-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-600 hover:bg-amber-500 text-stone-900 font-bold rounded-xl py-3 transition shadow-lg mt-4"
          >
            {loading ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className="text-center mt-6 text-stone-400 text-sm">
          Sudah punya akun?{" "}
          <Link to="/login" className="text-amber-500 hover:text-amber-400 font-bold transition">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}
