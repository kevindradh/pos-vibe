// src/context/CartContext.jsx
import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const CartContext = createContext(null);

const TAX_RATE = 0.11; // PPN 11%

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [discount, setDiscount] = useState(0); // percentage 0-100

  const addToCart = useCallback((product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, qty: item.qty + 1, subtotal: (item.qty + 1) * item.price }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          icon: product.icon,
          qty: 1,
          subtotal: product.price,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const updateQty = useCallback((productId, newQty) => {
    if (newQty < 1) {
      setCartItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, qty: newQty, subtotal: newQty * item.price }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setDiscount(0);
  }, []);

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
    const discountAmount = Math.round(subtotal * (discount / 100));
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = Math.round(afterDiscount * TAX_RATE);
    const total = afterDiscount + taxAmount;
    const itemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    return { subtotal, discountAmount, taxAmount, total, itemCount, afterDiscount };
  }, [cartItems, discount]);

  const value = {
    cartItems,
    discount,
    setDiscount,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    ...totals,
    TAX_RATE,
    isEmpty: cartItems.length === 0,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
