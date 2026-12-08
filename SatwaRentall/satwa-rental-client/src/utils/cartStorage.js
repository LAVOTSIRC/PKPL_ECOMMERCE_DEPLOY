const CART_STORAGE_KEY = "satwarentall_cart";

/**
 * Menyimpan item katalog ke keranjang lokal.
 * Bentuk item: { item_type, item_id, name, price_per_day, image_url, quantity }
 */
export function addItemToCart(item) {
  let cart = [];

  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    const parsedCart = savedCart ? JSON.parse(savedCart) : [];
    cart = Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error("Data keranjang tidak valid, membuat keranjang baru:", error);
    cart = [];
  }

  const existingIndex = cart.findIndex(
    (entry) =>
      entry.item_type === item.item_type &&
      String(entry.item_id) === String(item.item_id)
  );

  if (existingIndex >= 0) {
    const currentQuantity = Number(cart[existingIndex].quantity) || 1;
    cart[existingIndex] = {
      ...cart[existingIndex],
      ...item,
      quantity: currentQuantity + (Number(item.quantity) || 1),
    };
  } else {
    cart.push({
      ...item,
      quantity: Number(item.quantity) || 1,
    });
  }

  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent("satwarentall-cart-updated", { detail: cart }));

  return cart;
}

export { CART_STORAGE_KEY };
