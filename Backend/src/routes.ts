import { Router } from "express";
import * as cartItemController from "./controllers/cart-item.controller.ts";
import * as categoryController from "./controllers/category.controller.ts";
import * as productController from "./controllers/product.controller.ts";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ message: "Fulltock Api" });
});

router.get("/categories", categoryController.getCategories);

//Otra ruta para obtener una categoria especifica
//http://localhost:3001/api/categories/tazas
router.get("/categories/:slug", categoryController.getCategory);

//obtener productos de una categoria
//http://localhost:3001/api/categories/tazas/products
router.get("/categories/:slug/products", productController.getProductsByCategory);

//Obtener detalle de un producto
//http://localhost:3001/api/products/taza-javascript

router.get("/products/search", productController.searchProducts);
//PRIMER PASO
router.get("/products/:slug", productController.getProduct);

//Agregar  un producto al carrito
router.post("/cart/items", cartItemController.createCartItem)

// Ver los items del carrito
router.get("/cart/items", cartItemController.getCartItems);

// Eliminar un item del carrito
router.delete("/cart/items/:id", cartItemController.deleteCartItem);


router.patch("/cart/items/:id", cartItemController.updateCartItem);



export default router;
