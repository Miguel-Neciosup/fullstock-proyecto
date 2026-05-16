import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../api/categories";
import type { Category } from "../types";

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
    }
  }

  return (
    <>
      {/* Navbar */}
      <nav className="flex items-center gap-4 px-8 py-4 bg-white shadow-md">
        
        {/* Logo */}
        <span
          onClick={() => navigate("/")}
          className="text-xl font-bold cursor-pointer text-indigo-600 shrink-0"
        >
          Fullstock 🛍️
        </span>

        {/* Botón menú hamburguesa */}
        <button
          onClick={() => setMenuOpen(true)}
          className="flex flex-col gap-1 cursor-pointer shrink-0"
        >
          <span className="w-6 h-0.5 bg-gray-700 block" />
          <span className="w-6 h-0.5 bg-gray-700 block" />
          <span className="w-6 h-0.5 bg-gray-700 block" />
        </button>

        {/* Barra de búsqueda */}
        <form onSubmit={handleSearch} className="flex flex-1 items-center border-2 border-gray-200 rounded-full overflow-hidden hover:border-indigo-400 transition">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="¿Qué estás buscando hoy?"
            className="flex-1 px-5 py-2.5 outline-none text-gray-700 bg-white"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 transition px-5 py-2.5 text-white"
          >
            🔍
          </button>
        </form>

        {/* Carrito */}
        <button
          onClick={() => navigate("/cart")}
          className="shrink-0 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          🛒 Carrito
        </button>
      </nav>

      {/* Overlay oscuro */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Panel lateral */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-5 border-b">
          <h2 className="text-lg font-bold text-gray-800">Categorías</h2>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-gray-500 hover:text-gray-800 text-2xl"
          >
            ✕
          </button>
        </div>

        <ul className="flex flex-col">
          {categories.map((category) => (
            <li
              key={category.id}
              onClick={() => {
                navigate(`/categories/${category.slug}`);
                setMenuOpen(false);
              }}
              className="flex justify-between items-center px-6 py-4 border-b hover:bg-gray-50 cursor-pointer transition"
            >
              <span className="text-gray-700 font-medium">{category.title}</span>
              <span className="text-gray-400">›</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}