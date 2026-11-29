import { useEffect, useState } from "react";

import { getProductById } from "../api/getProductById";
import type { ProductDetails } from "./product.type";

export function useProduct(id: number) {
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isActive = true;

    async function loadProduct() {
      setProduct(null);
      setIsLoading(true);
      setError(null);

      try {
        const product = await getProductById(id);
        if (isActive) {
          setProduct(product);
        }
      } catch (error) {
        if (isActive) {
          if (error instanceof Error) {
            setError(error);
          } else {
            setError(new Error(String(error)));
          }
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      isActive = false;
    };
  }, [id]);

  return {
    product,
    isLoading,
    error,
  };
}
