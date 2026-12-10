import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const userId = user?.id || user?._id;
  const storageKey = userId ? `campora_shop_cart_${userId}` : "campora_shop_cart_guest";

  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // When user changes, load their cart
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setCart(raw ? JSON.parse(raw) : []);
    } catch {
      setCart([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  // Persist the current user's cart
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart, storageKey]);

  const addItem = (product, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex((it) => it.productId === product._id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
        },
      ];
    });
  };

  const removeItem = (productId) => {
    setCart((prev) => prev.filter((it) => it.productId !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart((prev) => prev.map((it) => (it.productId === productId ? { ...it, quantity: Math.max(1, quantity) } : it)));
  };

  const clearCart = () => setCart([]);

  const total = useMemo(() => cart.reduce((sum, it) => sum + it.price * it.quantity, 0), [cart]);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;


