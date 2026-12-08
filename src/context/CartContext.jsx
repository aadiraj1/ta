import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export function parseNumericPrice(rawPrice) {
  if (typeof rawPrice === 'number' && Number.isFinite(rawPrice)) return rawPrice;
  const cleaned = String(rawPrice ?? '').replace(/[^0-9.]/g, '');
  const num = Number(cleaned);
  return cleaned && Number.isFinite(num) ? num : 0;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('takamasu_preview_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('takamasu_preview_cart', JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const addItem = (product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.route === product.route);
      if (existing) {
        return prev.map((i) => (i.route === product.route ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (route, delta) => {
    setItems((prev) =>
      prev
        .map((i) => (i.route === route ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeItem = (route) => {
    setItems((prev) => prev.filter((i) => i.route !== route));
  };

  const clearCart = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const hasUnpricedItems = items.some((item) => parseNumericPrice(item.unitPrice ?? item.price) <= 0);
  const subtotal = items.reduce((sum, i) => sum + parseNumericPrice(i.unitPrice ?? i.price) * i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, count, subtotal, hasUnpricedItems, cartOpen, setCartOpen, addItem, updateQty, removeItem, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
