import { useEffect, useState } from "react";

import { getProducts } from "../api/getProducts";
import type { ProductsResponse } from "./product.type";

export function useProducts() {
  const [productsResponse, setProductsResponse] =
    useState<ProductsResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProductsResponse(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error);
        } else {
          setError(new Error(String(error)));
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  return {
    productsResponse,
    isLoading,
    error,
  };
}
