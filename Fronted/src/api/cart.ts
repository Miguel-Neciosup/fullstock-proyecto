const BASE_URL = "http://localhost:3001/api";

export async function addToCart(productId: number, quantity: number) {
  const res = await fetch(`${BASE_URL}/cart/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ productId, quantity }),
  });
  if (!res.ok) throw new Error("Error al agregar al carrito");
  return res.json();
}

export async function getCart() {
  const res = await fetch(`${BASE_URL}/cart/items`, {
    credentials: "include", // ← para que envíe la cookie de sesión
  });
  if (!res.ok) throw new Error("Error al obtener el carrito");
  const json = await res.json();
  return json.data ?? json;
}

export async function removeFromCart(cartItemId: number) {
  const res = await fetch(`${BASE_URL}/cart/items/${cartItemId}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Error al eliminar del carrito");
  return res.json();
}

export async function updateCartItem(cartItemId: number, quantity: number) {
  const res = await fetch(`${BASE_URL}/cart/items/${cartItemId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ quantity }),
  });
  if (!res.ok) throw new Error("Error al actualizar cantidad");
  return res.json();
}