import * as z from "zod";

import type {
  ProductDetailsSchema,
  ProductSchema,
  ProductsResponseSchema,
} from "./product.schema";

export type Product = z.infer<typeof ProductSchema>;
export type ProductDetails = z.infer<typeof ProductDetailsSchema>;
export type ProductsResponse = z.infer<typeof ProductsResponseSchema>;
