export function cartKey(userId) {
  return `satwarental.cart.${userId}`;
}

export function readCart(userId) {
  const stored = localStorage.getItem(cartKey(userId));
  try {
    const items = JSON.parse(stored);
    return Array.isArray(items) ? items.filter((item) =>
      item?.id && ["vehicle", "game"].includes(item.type) && typeof item.name === "string"
    ) : [];
  } catch {
    return [];
  }
}

export function addCartItem(userId, type, record) {
  const items = readCart(userId);
  const id = String(record.id);
  if (items.some((item) => item.type === type && item.id === id)) return;
  items.push({
    id,
    type,
    name: record.name ?? record.nama,
    dailyRate: record.price_per_day ?? record.harga,
  });
  localStorage.setItem(cartKey(userId), JSON.stringify(items));
}

export function removeCartItem(userId, type, id) {
  const items = readCart(userId);
  const remaining = items.filter((item) => item.type !== type || item.id !== String(id));
  if (remaining.length !== items.length) {
    localStorage.setItem(cartKey(userId), JSON.stringify(remaining));
  }
  return remaining;
}
