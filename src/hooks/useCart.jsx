import { useContext } from "react";
import { CartProductContext } from "../context/CartProductContext";
import useProducts from "./useProducts";
import toast from "react-hot-toast";
const useCart = () => {
  const { selectedProducts, setSelectedProducts } =
    useContext(CartProductContext);

  function removeFromCart(productId) {
    setSelectedProducts((current) => {
      const updated = { ...current };
      delete updated[productId];
      return updated;
    });
    toast.success("product removed from cart!");
  }
  const { products, loading, error } = useProducts();

  const cartProducts = Object.entries(selectedProducts)
    .map(([productId, quantity]) => {
      const product = products.find((item) => item.id === Number(productId));
      return product ? { ...product, quantity } : null;
    })
    .filter(Boolean);

  const totalPrice = cartProducts.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return { cartProducts, totalPrice, loading, error, removeFromCart };
};

export default useCart;
