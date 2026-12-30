import toast from "react-hot-toast";
import { useContext } from "react";
import useProducts from "../hooks/useProducts";
import { CartProductContext } from "../context/CartProductContext";
function ShopPage() {
  const { products, error, loading } = useProducts();
  const { quantities, setQuantities, setSelectedProducts } =
    useContext(CartProductContext);
  function handleQuantityChange(productId, value) {
    setQuantities((current) => ({
      ...current,
      [productId]: Math.max(1, Number(value) || 1),
    }));
  }

  function handleAddToCart(productId) {
    setSelectedProducts((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + (quantities[productId] ?? 1),
    }));
    toast.success("Product added to cart!");
  }

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div className="productGrid">
      {products.map((product) => (
        <div className="productCard" key={product.id}>
          <img src={product.image} alt={product.title} />
          <div className="productInfo">
            <h3>{product.title}</h3>
            <p className="price">₹{product.price}</p>
            <div className="productActions">
              <input
                className="quantityInput"
                type="number"
                min="1"
                value={quantities[product.id] ?? 1}
                onChange={(event) =>
                  handleQuantityChange(product.id, event.target.value)
                }
                aria-label={`Quantity for ${product.title}`}
              />
              <button type="button" onClick={() => handleAddToCart(product.id)}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ShopPage;
