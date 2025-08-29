import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

  //Setting localStorage Cart

  const data = JSON.parse(localStorage.getItem("cart"))

  const [cart, setCart] = useState(data? data :[]);

  // Add item
  const handleCart = (item) => {
    setCart((prevCart) => {
      const exists = prevCart.find((cartItem) => cartItem.id === item.id);
      if (exists) return prevCart; // prevent duplicates

      // Show alert only when item added first time
      // alert("Item Added Successfully");

      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  //Local Storage

  useEffect(()=>{
    localStorage.setItem("cart",JSON.stringify(cart));
  },[cart])

  // Increase quantity
  const increaseQuantity = (item) => {
    setCart((prevCart) =>
      prevCart.map((prevItem) =>
        prevItem.id === item.id
          ? { ...prevItem, quantity: prevItem.quantity + 1 }
          : prevItem
      )
    );
  };

  // Decrease quantity / auto-remove if 0
  const decreaseQuantity = (item) => {
    setCart((prevCart) =>
      prevCart
        .map((prevItem) =>
          prevItem.id === item.id
            ? { ...prevItem, quantity: prevItem.quantity - 1 }
            : prevItem
        )
        .filter((citem) => citem.quantity > 0)
    );
  };

  // ✅ Remove item completely
  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((citem) => citem.id !== itemId));
    toast.error("Item Removed");
  };

  // Watch cart updates
  useEffect(() => {
    console.log("Cart updated:", cart);
  }, [cart]);

  const clearCart = () => {
  cart.length === 0
    ? toast.warn("Cart is empty! 🛒")
    : (toast.success("Order Placed!!!"), setCart([]));
};

  return (
    <CartContext.Provider
      value={{
        cart,
        handleCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart, // ✅ added here
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook for easy access
export const useStore = () => useContext(CartContext);
