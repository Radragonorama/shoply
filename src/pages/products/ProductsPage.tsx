import { useProducts } from "../../features/products/model/useProducts";

export function ProductsPage() {
  const { productsResponse, isLoading, error } = useProducts();
  const products = productsResponse === null ? [] : productsResponse.products;

  return (
    <main>
      <h1>Products</h1>

      {isLoading && <p>Loading products...</p>}
      {error && <p>Error: {error.message}</p>}

      {!isLoading && !error && (
        <div>
          {products.length === 0 && <p>No products found</p>}

          {products.length > 0 &&
            products.map(({ id, title, price, category, thumbnail }) => (
              <div key={id}>
                <h4>{title}</h4>
                <p>Price: {price}</p>
                <p>Category: {category}</p>
                <img src={thumbnail} alt={title} />
              </div>
            ))}
        </div>
      )}
    </main>
  );
}
