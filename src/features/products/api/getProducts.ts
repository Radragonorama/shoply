import type { ProductsResponse } from "../model/product.type";
import { ProductsResponseSchema } from "../model/product.schema";

export async function getProducts(): Promise<ProductsResponse> {
  const response = await fetch("https://dummyjson.com/products?limit=10");

  if (!response.ok) {
    throw new Error(`Response status ${response.status}`);
  }

  const data: unknown = await response.json();

  return ProductsResponseSchema.parse(data);
}
