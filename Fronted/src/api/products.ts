const BASE_URL = "http://localhost:3001/api";

export async function getProductsByCategory(slug: string) {
  const res = await fetch(`${BASE_URL}/categories/${slug}/products`);
  if (!res.ok) throw new Error("Error al obtener productos");
  const json = await res.json();
  return json.data ?? json;
}

export async function getProductBySlug(slug: string) {
  const res = await fetch(`${BASE_URL}/products/${slug}`);
  if (!res.ok) throw new Error("Error al obtener producto");
  const json = await res.json();
  return json.data ?? json;
}