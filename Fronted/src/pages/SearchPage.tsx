import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import type { Product } from "../types";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


    useEffect(() => {
  if (!query) return;
  
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3001/api/products/search?q=${encodeURIComponent(query)}`);
      const json = await res.json();
      setProducts(json.data ?? json);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, [query]);



  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">Buscando "{query}"...</p>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Resultados para: <span className="text-indigo-600">"{query}"</span>
      </h1>
      <p className="text-gray-500 mb-8">{products.length} productos encontrados</p>

      {products.length === 0 ? (
        <p className="text-center text-gray-400 mt-20">
          No encontramos productos para "{query}"
        </p>
      ) : (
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
      )}
    </div>
  );
}