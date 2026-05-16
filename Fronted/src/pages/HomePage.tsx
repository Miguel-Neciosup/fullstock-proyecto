import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../api/categories";
import type { Category } from "../types";

export default function HomePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setError("Error al cargar categorías"))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500 text-lg">Cargando categorías...</p>
      </div>
    );

  if (error)
    return <p className="text-center text-red-500 mt-10">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      {/* Encabezado */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Compra por categoría
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Explora nuestra selección de productos especialmente diseñados para
          desarrolladores web. Encuentra lo que buscas navegando por nuestras
          categorías de polos, tazas, stickers y más.
        </p>
      </div>

      {/* Grid de categorías */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => navigate(`/categories/${category.slug}`)}
            className="cursor-pointer group"
          >
            {/* Imagen */}
            <div className="overflow-hidden rounded-2xl mb-4">
              <img
                src={category.imgSrc}
                alt={category.alt}
                className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Título y descripción desde la BD */}
            <h2 className="text-xl font-bold text-gray-900 mb-1">
              {category.title}
            </h2>
            <p className="text-gray-500 text-sm">
              {category.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}