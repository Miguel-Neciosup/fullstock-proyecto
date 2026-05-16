import camelCaseKeys from "camelcase-keys";
import * as db from "../db/index.ts";

interface CartItemRow {
  id: number;
  cart_id: number;
  product_id: number;
  quantity: number;
  created_at: Date;
  updated_at: Date;
}

export type CartItem = ReturnType<typeof camelCaseKeys<CartItemRow>>;

//crear un carrito
export async function create(
  productid: number,
  cartid: number,
  quantity: number,
): Promise<CartItem> {
  const result = await db.query<CartItemRow>(
    `INSERT INTO cart_items(cart_id,product_id,quantity) 
    VALUES ($1,$2,$3)
    RETURNING *`,
    [cartid, productid, quantity],
  );

  if (result.rows[0] === undefined)
    throw new Error("Inserción no devolvio una fila");

  return camelCaseKeys(result.rows[0]);
}

//buscar por carrito y por producto
export async function findByCartAndProduct(
  productid: number,
  cartid: number,
): Promise<CartItem | null> {
  const result = await db.query<CartItemRow>(
    `SELECT  * FROM cart_items
    WHERE cart_id= $1  and product_id= $2;`,
    [cartid, productid],
  );

  return result.rows[0] !== undefined ? camelCaseKeys(result.rows[0]) : null;
}

export async function findById(id: number): Promise<CartItem | null> {
  const result = await db.query<CartItemRow>(
    `
    SELECT * FROM cart_items
    WHERE id = $1
    `,
    [id],
  );

  return result.rows[0] !== undefined ? camelCaseKeys(result.rows[0]) : null;
}

export async function updateQuantity(
  id: number,
  quantity: number,
): Promise<CartItem> {
  // Completa el cuerpo de la función.
  const result = await db.query<CartItemRow>(
    `
    UPDATE cart_items
    SET quantity = $1, update_at = NOW() 
    WHERE id = $2 RETURNING *`,
    [quantity, id],
  );

  if (result.rows[0] === undefined)
    throw new Error("Actualización no devolvio una fila");

  return camelCaseKeys(result.rows[0]);
}

export async function remove(id: number): Promise<void> {
  // Completa el cuerpo de la función.
  await db.query<CartItemRow>(
    `
    DELETE FROM cart_items
    WHERE id = $1`,
    [id],
  );
}

interface CartItemWithProductRow {
  id: number;
  cart_id: number;
  product_id: number;
  quantity: number;
  created_at: Date;
  updated_at: Date;
  title: string;
  img_src: string;
  price: number;
  slug: string;
}

export type CartItemWithProduct = ReturnType<typeof camelCaseKeys<CartItemWithProductRow>>;

export async function findByCartId(cartId: number): Promise<CartItemWithProduct[]> {
  const result = await db.query<CartItemWithProduct>(
    `SELECT 
      ci.id, ci.cart_id, ci.product_id, ci.quantity, ci.create_at, ci.update_at,
      p.title, p.img_src, p.price, p.slug
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = $1`,
    [cartId],
  );

   return result.rows.map((row) => camelCaseKeys(row));

}

