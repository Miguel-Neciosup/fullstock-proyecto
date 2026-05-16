const BASE_URL = "http://localhost:3001/api";

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/categories`);
  if (!res.ok) throw new Error("Error al obtener categorías");
  const json = await res.json();
  return json.data ?? json; // ← si viene con data lo extrae, sino lo usa directo
}

export async function getCategoryBySlug(slug: string) {
  const res = await fetch(`${BASE_URL}/categories/${slug}`);
  if (!res.ok) throw new Error("Error al obtener categoría");
  const json = await res.json();
  return json.data ?? json;
}