import { useEffect, useState } from "react";

import { getProductById } from "../api/getProductById";
import type { ProductDetails } from "./product.type";

export function useProduct(id: number) {
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    async function loadProduct() {
      try {
        setError(null);
        const product = await getProductById(id);
        setProduct(product);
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

    loadProduct();
  }, [id]);

  return {
    product,
    isLoading,
    error,
  };
}
