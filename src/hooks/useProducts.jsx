import { useEffect, useState } from "react";
import getProducts from "../services/productService";
function useProducts() {
  const url = import.meta.env.VITE_FAKE_SHOPPING_URL;
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts(url)
      .then((productData) => setProducts(productData))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, [url]);
  return { products, error, loading };
}

export default useProducts;
