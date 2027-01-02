import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const MyStore = createContext();

export const ContextProvider = ({ children }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("cart")) || [],
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    if (cart.some((item) => item.id === product.id)) return;
    setCart([...cart, product]);
    setIsCartOpen(true);
  };

  const getProductsData = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log("Errors in API", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getProductsData();
  }, []);

  const removeFromCart = (id) => setCart(cart.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  return (
    <MyStore.Provider
      value={{
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        cart,
        addToCart,
        showPassword,
        setShowPassword,
        products,
        loading,
        setLoading,
        getProductsData,
      }}
    >
      {children}
    </MyStore.Provider>
  );
};
