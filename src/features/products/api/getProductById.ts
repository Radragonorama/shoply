import { ProductDetailsSchema } from "../model/product.schema";
import type { ProductDetails } from "../model/product.type";

export async function getProductById(id: number): Promise<ProductDetails> {
  const response = await fetch(`https://dummyjson.com/products/${id}`);

  if (!response.ok) {
    throw new Error(`Response status ${response.status}`);
  }

  const data: unknown = await response.json();

  return ProductDetailsSchema.parse(data);
}
