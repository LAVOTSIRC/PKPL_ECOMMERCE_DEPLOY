import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import supabase from "../config/supabase.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export async function register(req, res) {
  try {
    const { username, email, password } = req.body || {};

    if (!isNonEmptyString(username) || !isNonEmptyString(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ msg: "Username, email, and password are required" });
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return res.status(400).json({ msg: "Invalid email format" });
    }

    if (password.length < 6) {
      return res.status(400).json({ msg: "Password must be at least 6 characters" });
    }

    const { data: existingUser, error: checkError } = await supabase
      .from("users")
      .select("id")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (checkError) {
      return res.status(500).json({ msg: checkError.message });
    }

    if (existingUser) {
      return res.status(409).json({ msg: "Email already registered" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const { error } = await supabase.from("users").insert([
      { username: cleanUsername, email: cleanEmail, password: hashed, role: "user" }
    ]);

    if (error) return res.status(400).json({ msg: error.message });

    return res.status(201).json({ msg: "Registered successfully" });
  } catch (err) {
    console.error("register error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body || {};

    if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const trimmedEmail = email.trim();
    const cleanEmail = trimmedEmail.toLowerCase();

    if (!EMAIL_REGEX.test(cleanEmail)) {
      return res.status(400).json({ msg: "Invalid email format" });
    }

    let { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", cleanEmail)
      .maybeSingle();

    if (!user && !error && trimmedEmail !== cleanEmail) {
      ({ data: user, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", trimmedEmail)
        .maybeSingle());
    }

    if (error || !user)
      return res.status(400).json({ msg: "Invalid email or password" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ msg: "Invalid email or password" });

    // 🔥 TOKEN SEKARANG MEMBAWA ROLE
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      {
        expiresIn: "30d",
      }
    );

    delete user.password;

    return res.json({ msg: "Login success", user, token });
  } catch (err) {
    console.error("login error:", err);
    return res.status(500).json({ msg: "Server error" });
  }
}
