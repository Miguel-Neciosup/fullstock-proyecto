import * as categoryRepository from "../repositories/category.repository.ts";
import type { Category } from "../repositories/category.repository.ts";

export async function getCategories(): Promise<Category[]> {
  return categoryRepository.getAll();
}

//Crea una funcion que se llamara getCategory(Slug) y conecta con el repository

export async function getCategory(slug: categoryRepository.CategoryRow["slug"],) {
  return categoryRepository.findBySlug(slug);
}


