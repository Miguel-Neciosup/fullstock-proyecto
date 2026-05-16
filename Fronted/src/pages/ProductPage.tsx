import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductBySlug } from "../api/products";
import { addToCart } from "../api/cart";
import type { Product } from "../types";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    getProductBySlug(slug)
      .then(setProduct)
      .catch(() => setError("Error al cargar el producto"))
      .finally(() => setLoading(false));
  }, [slug]);

  async function handleAddToCart() {
    if (!product) return;
    setAdding(true);
    setSuccessMessage(null);
    setError(null);
    try {
      await addToCart(product.id, quantity);
      setSuccessMessage("¡Producto agregado al carrito!");
    } catch {
      setError("Error al agregar al carrito");
    } finally {
      setAdding(false);
    }
  }

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Cargando producto...</p>
      </div>
    );

  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>;
  if (!product) return <p className="text-center mt-10">Producto no encontrado</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-10 bg-white rounded-2xl shadow-lg p-8">
        <img
          src={product.imgSrc}
          alt={product.title}
          className="w-full md:w-80 h-80 object-cover rounded-xl"
        />
        <div className="flex flex-col justify-between flex-1">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{product.title}</h1>
            <p className="text-gray-500 mt-4">{product.description}</p>
            <p className="text-2xl font-bold text-indigo-600 mt-6">
              S/. {product.price}
            </p>
          </div>

          {/* Selector de cantidad */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity === 1}
              className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-xl font-bold disabled:opacity-40"
            >
              −
            </button>
            <span className="text-xl font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-xl font-bold"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={adding}
            className="mt-6 bg-indigo-600 text-white py-3 px-8 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 text-lg font-semibold"
          >
            {adding ? "Agregando..." : "🛒 Agregar al carrito"}
          </button>

          {successMessage && (
            <p className="text-green-600 font-semibold mt-4">{successMessage}</p>
          )}
          {error && (
            <p className="text-red-500 mt-4">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}