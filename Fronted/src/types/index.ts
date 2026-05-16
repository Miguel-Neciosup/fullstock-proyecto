export interface Category {
  id: number;
  title: string;  // ← no "name", es "title"
  slug: string;
  imgSrc: string; // ← no "imageUrl"
  alt: string;
  description: string; // ← ya viene de la BD!
}
export interface Product {
  id: number;
  title: string;
  slug: string;
  imgSrc: string;
  price: number;
  description: string;
  categoryId: number;
}

export interface CartItem {
  id: number;
  cartId: number;
  productId: number;
  quantity: number;
  title: string;
  imgSrc: string;
  price: number;
  slug: string;
}