// controllers/bookingController.js
import supabase from "../config/supabase.js";
import {
  checkItemAvailability,
  findBatchSelfConflicts,
  validateBookingTarget,
  validateDateRange,
} from "../utils/bookingAvailability.js";

/**
 * generate booking code like BK-YYYYMMDD-XXXX
 */
function genBookingCode() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const random = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  return `BK-${y}${m}${day}-${random}`;
}

/**
 * Factory handler untuk createBooking agar mendukung dependency injection saat unit testing.
 * Mendukung payload single-item (default) maupun multi-item keranjang ({ items: [...] }).
 */
export function createBookingHandler(supabaseClient = supabase) {
  return async (req, res) => {
    try {
      // req.user set by authMiddleware (decoded jwt => must include id and role)
      const user_id = Number(req.user?.id);
      if (!user_id) return res.status(401).json({ msg: "Unauthorized" });

      // Mode Keranjang Belanja (multi-item checkout) — siap diintegrasikan dengan frontend cart
      if (Array.isArray(req.body?.items)) {
        const { items, pickup_location, dropoff_location } = req.body;
        if (items.length === 0) {
          return res.status(400).json({ msg: "Keranjang belanja tidak boleh kosong." });
        }

        // Cek bentrok antar-item di dalam 1 keranjang yang sama terlebih dahulu
        const selfConflicts = findBatchSelfConflicts(items);
        if (selfConflicts.length > 0) {
          return res.status(409).json({
            msg: "Terdapat jadwal bentrok untuk unit/akun yang sama di dalam keranjang Anda.",
            conflicts: selfConflicts,
          });
        }

        // Validasi ketersediaan jadwal & stok seluruh item (prinsip all-or-nothing)
        const rowsToInsert = [];
        for (const itemReq of items) {
          const availability = await checkItemAvailability(supabaseClient, {
            vehicle_id: itemReq.vehicle_id,
            game_account_id: itemReq.game_account_id,
            start_date: itemReq.start_date,
            end_date: itemReq.end_date,
          });

          if (!availability.available) {
            return res.status(availability.status).json({
              msg: availability.msg,
              ...(availability.conflicts ? { conflicts: availability.conflicts } : {}),
            });
          }

          const resolvedTotalPrice =
            itemReq.total_price ??
            availability.durationDays * Number(availability.item.price_per_day || 0);

          if (!resolvedTotalPrice || Number(resolvedTotalPrice) <= 0) {
            return res.status(400).json({ msg: "Missing required fields" });
          }

          rowsToInsert.push({
            user_id,
            vehicle_id: availability.itemType === "vehicle" ? availability.target.itemId : null,
            game_account_id:
              availability.itemType === "game_account" ? availability.target.itemId : null,
            booking_code: genBookingCode(),
            start_date: itemReq.start_date,
            end_date: itemReq.end_date,
            total_price: resolvedTotalPrice,
            pickup_location: itemReq.pickup_location || pickup_location || null,
            dropoff_location: itemReq.dropoff_location || dropoff_location || null,
            payment_method: null,
            payment_status: "pending",
            booking_status: "booked",
          });
        }

        const { data, error } = await supabaseClient
          .from("bookings")
          .insert(rowsToInsert)
          .select();

        if (error) return res.status(400).json({ msg: error.message });

        return res.status(201).json({
          msg: "Bookings created",
          bookings: data,
          booking: data?.[0] || null,
        });
      }

      // Mode Single-Item Booking (standar Booking.jsx & BookingGame.jsx)
      const {
        vehicle_id,
        game_account_id,
        start_date,
        end_date,
        total_price,
        pickup_location,
        dropoff_location,
      } = req.body;

      // 1. Validasi target item & rentang tanggal (400 Bad Request jika invalid)
      const targetCheck = validateBookingTarget({ vehicle_id, game_account_id });
      if (!targetCheck.valid) {
        return res.status(targetCheck.status).json({ msg: targetCheck.msg });
      }

      const dateCheck = validateDateRange(start_date, end_date);
      if (!dateCheck.valid) {
        return res.status(dateCheck.status).json({ msg: dateCheck.msg });
      }

      if (total_price === undefined || total_price === null || Number(total_price) <= 0) {
        return res.status(400).json({ msg: "Missing required fields" });
      }

      // 2. Cek keberadaan item, stok, dan bentrok jadwal di database (syarat TC-02)
      const availability = await checkItemAvailability(supabaseClient, {
        vehicle_id,
        game_account_id,
        start_date,
        end_date,
      });

      if (!availability.available) {
        return res.status(availability.status).json({
          msg: availability.msg,
          ...(availability.conflicts ? { conflicts: availability.conflicts } : {}),
        });
      }

      const booking_code = genBookingCode();

      const { data, error } = await supabaseClient
        .from("bookings")
        .insert([
          {
            user_id,
            vehicle_id: availability.itemType === "vehicle" ? availability.target.itemId : null,
            game_account_id:
              availability.itemType === "game_account" ? availability.target.itemId : null,
            booking_code,
            start_date,
            end_date,
            total_price,
            pickup_location: pickup_location || null,
            dropoff_location: dropoff_location || null,
            payment_method: null,
            payment_status: "pending",
            booking_status: "booked",
          },
        ])
        .select()
        .single();

      if (error) return res.status(400).json({ msg: error.message });

      return res.status(201).json({ msg: "Booking created", booking: data });
    } catch (err) {
      console.error("createBooking:", err);
      return res.status(500).json({ msg: "Server error" });
    }
  };
}

export const createBooking = createBookingHandler(supabase);

/**
 * Endpoint publik untuk mengecek ketersediaan jadwal & stok sebuah unit/akun sebelum checkout.
 * Query params: ?vehicle_id=<id>&start_date=YYYY-MM-DD&end_date=YYYY-MM-DD
 * atau         ?game_account_id=<uuid>&start_date=YYYY-MM-DD&end_date=YYYY-MM-DD
 */
export function checkAvailabilityHandler(supabaseClient = supabase) {
  return async (req, res) => {
    try {
      const { vehicle_id, game_account_id, start_date, end_date } = req.query;

      const availability = await checkItemAvailability(supabaseClient, {
        vehicle_id,
        game_account_id,
        start_date,
        end_date,
      });

      if (!availability.available) {
        return res.status(availability.status).json({
          available: false,
          msg: availability.msg,
          conflicts: availability.conflicts || [],
          remaining_stock: availability.remainingStock ?? 0,
        });
      }

      return res.status(200).json({
        available: true,
        msg: "Unit/akun tersedia untuk rentang tanggal yang dipilih.",
        duration_days: availability.durationDays,
        price_per_day: Number(availability.item.price_per_day || 0),
        max_stock: availability.maxStock,
        remaining_stock: availability.remainingStock,
      });
    } catch (err) {
      console.error("checkAvailability:", err);
      return res.status(500).json({ msg: "Server error" });
    }
  };
}

export const checkAvailability = checkAvailabilityHandler(supabase);

export const getMyBookings = async (req, res) => {
  try {
    const user_id = Number(req.user?.id);
    if (!user_id) return res.status(401).json({ msg: "Unauthorized" });

    const { data, error } = await supabase
      .from("bookings")
      .select("*, vehicles(*), game_accounts(*)")
      .eq("user_id", user_id)
      .order("created_at", { ascending: false });

    if (error) return res.status(400).json({ msg: error.message });
    return res.json(data);
  } catch (err) {
    console.error("getMyBookings:", err);
    return res.status(500).json({ msg: "Server error" });
  }
};

export const getAllBookings = async (req, res) => {
  try {
    // require admin
    if (req.user?.role !== "admin") return res.status(403).json({ msg: "Forbidden" });

    const { data, error } = await supabase
      .from("bookings")
      .select("*, users(username,email), vehicles(*), game_accounts(*)")
      .order("created_at", { ascending: false });

    if (error) return res.status(400).json({ msg: error.message });
    return res.json(data);
  } catch (err) {
    console.error("getAllBookings:", err);
    return res.status(500).json({ msg: "Server error" });
  }
};

/**
 * Mark booking as paid (simulation) or update payment status.
 * Body: { payment_method?: string, set_status_to?: 'paid'|'pending'|'failed' }
 */
export const markPaid = async (req, res) => {
  try {
    const { id } = req.params;
    const { payment_method = "manual", set_status_to = "paid" } = req.body;

    // fetch booking owner
    const bookingQ = await supabase.from("bookings").select("user_id").eq("id", id).single();
    if (bookingQ.error) return res.status(404).json({ msg: bookingQ.error.message });

    const isOwner = String(bookingQ.data.user_id) === String(req.user?.id);
    const isAdmin = req.user?.role === "admin";
    if (!isOwner && !isAdmin) return res.status(403).json({ msg: "Forbidden" });

    const updates = {
      payment_status: set_status_to,
      payment_method,
      // only set booking_status to 'active' or keep booked; choose simple logic:
      booking_status: set_status_to === "paid" ? "booked" : "booked",
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from("bookings")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) return res.status(400).json({ msg: error.message });

    return res.json({ msg: "Booking updated", booking: data });
  } catch (err) {
    console.error("markPaid:", err);
    return res.status(500).json({ msg: "Server error" });
  }
};

export const getActiveBookings = async (req, res) => {
  try {
    // ambil booking yang sedang 'booked' atau 'active'
    const { data, error } = await supabase
      .from("bookings")
      .select("id, booking_code, start_date, end_date, total_price, booking_status, vehicles(id,name,image_url), users(username)")
      .in("booking_status", ["booked", "active"])
      .order("start_date", { ascending: true })
      .limit(20);

    if (error) return res.status(400).json({ msg: error.message });
    // kembalikan minimal fields (aman untuk publik)
    const publicData = data.map((r) => ({
      id: r.id,
      booking_code: r.booking_code,
      start_date: r.start_date,
      end_date: r.end_date,
      booking_status: r.booking_status,
      vehicle: r.vehicles ? { id: r.vehicles.id, name: r.vehicles.name, image_url: r.vehicles.image_url } : null,
      renter: r.users?.username ? { username: r.users.username } : null
    }));
    return res.json(publicData);
  } catch (err) {
    console.error("getActiveBookings:", err);
    return res.status(500).json({ msg: "Server error" });
  }
};
