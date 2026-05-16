import * as productController  from "../controllers/product.controller.ts";
import * as categoryRepository from "../repositories/category.repository.ts";
import * as productRepository from "../repositories/product.repository.ts";


//Listar productos de una categoría
export function getProductsByCategory(
    categorySlug: categoryRepository.CategoryRow["slug"],
     filters : productController.Filters,
){
    return productRepository.getByCategorySlug(categorySlug, filters);

} 

//Ver detalle de un producto

export async function getProduct(
  slug: productRepository.ProductSlug,  
) {
 return productRepository.findBySlug(slug)
}

export async function searchProducts(query: string) {
  return productRepository.search(query);
}