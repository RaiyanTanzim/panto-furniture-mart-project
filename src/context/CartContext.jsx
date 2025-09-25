import { createContext, useState } from "react";
import Swal from "sweetalert2";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    if (cartItems.some((item) => item.id === product.id)) {
      Swal.fire({
        title: "Ooops...",
        text: "This Product Is Already In Your Cart",
        icon: "warning",
      });
    } else {
      setCartItems((prevItem) => [...prevItem, product]);
      Swal.fire({
        title: "Successful",
        text: "This Product Is Added In Your Cart",
        icon: "success",
      });
    }
  };

  const cartCount = cartItems.length;

  return (
    <CartContext.Provider value={{ cartCount, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};
