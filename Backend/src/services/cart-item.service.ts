import { ApiError } from "../lib/error.ts";
import * as cartItemRepository from "../repositories/cart-item.repository.ts";

export async function createCartItem(
  productId: number,
  cartId: number,
  quantity: number,
): Promise<cartItemRepository.CartItem> {
  //si entra un item existente lanza un error

  const productFind = await cartItemRepository.findByCartAndProduct(
    productId,
    cartId,
  );

  if (productFind) {
    throw new ApiError(409, "El producto ya existe en el carrito");
  }
  return cartItemRepository.create(productId, cartId, quantity);
}

export async function getCartItems(cartId: number): Promise<cartItemRepository.CartItem[]> {
  return cartItemRepository.findByCartId(cartId);
}

export async function deleteCartItem(id: number): Promise<void> {
  const item = await cartItemRepository.findById(id);
  if (!item) throw new ApiError(404, "Item no encontrado");
  return cartItemRepository.remove(id);
}


export async function updateCartItem(id: number, quantity: number) {
  const item = await cartItemRepository.findById(id);
  if (!item) throw new ApiError(404, "Item no encontrado");
  return cartItemRepository.updateQuantity(id, quantity);
}