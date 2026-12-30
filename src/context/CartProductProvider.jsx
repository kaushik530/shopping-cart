import { useState } from "react";
import { CartProductContext } from "./CartProductContext";
export function CartProductProvider({ children }) {
  const [quantities, setQuantities] = useState({});
  const [selectedProducts, setSelectedProducts] = useState({});
  return (
    <CartProductContext.Provider
      value={{
        quantities,
        setQuantities,
        selectedProducts,
        setSelectedProducts,
      }}
    >
      {children}
    </CartProductContext.Provider>
  );
}
