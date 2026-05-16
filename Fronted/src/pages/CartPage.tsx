import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, removeFromCart, updateCartItem } from "../api/cart";
import type { CartItem } from "../types";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getCart()
      .then(setItems)
      .catch(() => setError("Error al cargar el carrito"))
      .finally(() => setLoading(false));
  }, []);

  async function handleRemove(cartItemId: number) {
    try {
      await removeFromCart(cartItemId);
      setItems((prev) => prev.filter((item) => item.id !== cartItemId));
    } catch {
      setError("Error al eliminar el producto");
    }
  }

  async function handleQuantityChange(cartItemId: number, newQuantity: number) {
    if (newQuantity < 1) return;
    try {
      await updateCartItem(cartItemId, newQuantity);
      setItems((prev) =>
        prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: newQuantity } : item,
        ),
      );
    } catch {
      setError("Error al actualizar la cantidad");
    }
  }

  const total = items.reduce((sum, item) => sum + item.quantity, 0);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Cargando carrito...</p>
      </div>
    );

  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;

  if (items.length === 0)
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-gray-500 text-lg">Tu carrito está vacío 🛒</p>
        <button
          onClick={() => navigate("/")}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Ver productos
        </button>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Mi Carrito 🛒</h1>

      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white rounded-xl shadow p-4"
          >
            {/* Imagen */}
            <img
              src={item.imgSrc}
              alt={item.title}
              className="w-20 h-20 object-cover rounded-lg"
            />

            {/* Info */}
            <div className="flex-1">
              <p
                onClick={() => navigate(`/products/${item.slug}`)}
                className="font-semibold text-gray-700 cursor-pointer hover:text-indigo-600"
              >
                {item.title}
              </p>
              <p className="text-indigo-600 font-bold">S/. {item.price}</p>
            </div>

            {/* Cantidad */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 font-bold"
              >
                −
              </button>
              <span className="font-semibold text-lg w-6 text-center">
                {item.quantity}
              </span>
              <button
                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 font-bold"
              >
                +
              </button>
            </div>

            {/* Subtotal */}
            <p className="font-semibold text-gray-600 w-20 text-right">
              S/. {item.price * item.quantity}
            </p>

            {/* Eliminar */}
            <button
              onClick={() => handleRemove(item.id)}
              className="text-red-500 hover:text-red-700 transition text-xl"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>



      <div className="mt-8 flex justify-between items-center bg-white rounded-xl shadow p-4">
        <p className="font-semibold text-gray-700">
          Total items: <span className="text-indigo-600">{total}</span>
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Seguir comprando
        </button>
      </div>
    </div>
  );
}
