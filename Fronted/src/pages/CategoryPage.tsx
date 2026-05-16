import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductsByCategory } from "../api/products";
import type { Product } from "../types";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!slug) return;
    getProductsByCategory(slug)
      .then(setProducts)
      .catch(() => setError("Error al cargar productos"))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Cargando productos...</p>
      </div>
    );

  if (error)
    return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Productos</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => navigate(`/products/${product.slug}`)}
            className="cursor-pointer rounded-xl overflow-hidden shadow hover:shadow-lg transition hover:-translate-y-1 bg-white"
          >
            <img
              src={product.imgSrc}
              alt={product.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-3">
              <h3 className="font-semibold text-gray-700">{product.title}</h3>
              <p className="text-indigo-600 font-bold mt-1">S/. {product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}