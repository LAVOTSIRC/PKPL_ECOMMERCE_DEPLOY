// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import supabase from "../config/supabase.js";

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "No token provided" });
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    return res.status(401).json({ msg: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded || !decoded.id) {
      return res.status(401).json({ msg: "Invalid token" });
    }

    req.user = decoded; // harus berisi { id, role, ... }
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ msg: "Token expired" });
    }
    return res.status(401).json({ msg: "Invalid token" });
  }
}

export async function adminOnly(req, res, next) {
  if (!req.user || !req.user.id) {
    return res.status(401).json({ msg: "Unauthorized" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ msg: "Admins only" });
  }

  try {
    const { data: user, error } = await supabase
      .from("users")
      .select("role")
      .eq("id", req.user.id)
      .maybeSingle();

    if (error) {
      return res.status(500).json({ msg: "Server error" });
    }

    if (!user || user.role !== "admin") {
      return res.status(403).json({ msg: "Admins only" });
    }

    next();
  } catch (err) {
    console.error("adminOnly error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
}
