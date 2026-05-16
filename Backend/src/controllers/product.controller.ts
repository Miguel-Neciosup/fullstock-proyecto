// Primero librerías externas
import type { Request, Response } from "express";
import { ApiError } from "../lib/error.ts";
//  Luego repositorios (antes que servicios)
import type {ProductSlug} from "../repositories/product.repository.ts";
//  Luego servicios
import * as categoryService from "../services/category.service.ts";
import * as productService from "../services/product.service.ts";
//  Luego otros controladores
import * as categoryController from "./category.controller.ts";

export interface Filters{
  minPrice?: number;
  maxPrice?: number;

}


//Listar productos de una categoría
export async function getProductsByCategory(
  req: Request<
  categoryController.SlugParams, //params
  unknown, //resbody
  unknown, //reqbody
  {minPrice?: string; maxPrice?:string} //queryStriing
   >,

  res: Response
) {
  const { slug } = req.params;
  const {minPrice,maxPrice} = req.query;
  const filters : Filters = {}


  const category = await categoryService.getCategory(slug);

  if(minPrice !==undefined) filters.minPrice = Number(minPrice); 
  if(maxPrice !==undefined) filters.maxPrice = Number(maxPrice);

  if (!category) {
    throw new ApiError(404, "Categoria no encontrada");
  }

  const products = await productService.getProductsByCategory(slug, filters);
  
  // Para terminar la función y que 'res' y 'products' se usen:
  res.json({status :"success", data: products});
}

export interface ProductSlugParams{
  slug:ProductSlug;
}

//Ver detalle de un producto
//El Controller habla HTTP — extrae del req y escribe al res
export async function getProduct(
  req: Request<ProductSlugParams>,
  res: Response
) {
  const { slug } = req.params;
  const product = await productService.getProduct(slug);

  if (!product) {
    throw new ApiError(404, "Producto no existe");
  }

  res.json({ status: "success", data: product });
}


export async function searchProducts(
  req: Request<object, unknown, unknown, { q: string }>,
  res: Response,
) {
  const { q } = req.query;
  if (!q || typeof q !== "string") {
    throw new ApiError(400, "Query de búsqueda requerido");
  }
  const products = await productService.searchProducts(q);
  res.json({ status: "success", data: products });
}