import { createContext, useState } from "react";

export const MyShop = createContext();

export const MyShopProvider = ({ children }) => {
  const [isaddToCart, setIsAddToCart] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  return (
    <MyShop.Provider
      value={{ isaddToCart, setIsAddToCart, cartItems, setCartItems }}
    >
      {children}
    </MyShop.Provider>
  );
};
