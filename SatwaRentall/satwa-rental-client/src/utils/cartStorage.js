export const CART_STORAGE_KEY = "satwarentall_cart";
export const cartKey = (userId) => userId == null ? CART_STORAGE_KEY : `satwarental.cart.${userId}`;

export function readCart(userId) {
  const stored = localStorage.getItem(cartKey(userId));
  let rows;
  try {
    rows = JSON.parse(stored);
  } catch {
    return [];
  }
  if (!Array.isArray(rows)) return [];
  // Keranjang per akun versi awal memakai type, id dan dailyRate.
  return rows.map((row) => {
    if (row?.type === "vehicle" || row?.type === "game") {
      return {
        item_type: row.type === "vehicle" ? "vehicle" : "game_account",
        item_id: row.id, name: row.name, price_per_day: row.dailyRate, quantity: 1,
      };
    }
    return row;
  }).filter((row) => row?.item_id && ["vehicle", "game_account"].includes(row.item_type)
    && typeof row.name === "string");
}

function sameItem(a, b) {
  return a.item_type === b.item_type && String(a.item_id) === String(b.item_id);
}

function appendItem(cart, item) {
  const index = cart.findIndex((entry) => sameItem(entry, item));
  const quantity = Number(item.quantity) || 1;
  if (index === -1) {
    cart.push({ ...item, quantity });
  } else {
    const existing = cart[index];
    cart[index] = { ...existing, ...item, quantity: (Number(existing.quantity) || 1) + quantity };
  }
}

function saveCart(userId, cart) {
  localStorage.setItem(cartKey(userId), JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("satwarentall-cart-updated", { detail: cart }));
  return cart;
}

export function addItemToCart(item, userId) {
  const cart = readCart(userId);
  appendItem(cart, item);
  return saveCart(userId, cart);
}

export function claimGuestCart(userId) {
  if (userId == null) return;
  const guest = readCart();
  if (!guest.length) return;
  const cart = readCart(userId);
  for (const item of guest) appendItem(cart, item);
  saveCart(userId, cart);
  localStorage.removeItem(CART_STORAGE_KEY);
}

export function removeCartItem(userId, type, id, { oneUnit = false } = {}) {
  const cart = readCart(userId);
  const index = cart.findIndex((entry) => sameItem(entry, { item_type: type, item_id: id }));
  if (index === -1) return cart;
  if (oneUnit && cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  return saveCart(userId, cart);
}
