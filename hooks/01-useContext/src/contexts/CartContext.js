import React, { createContext, useState, useContext, useCallback } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  
  // 添加到购物车
  const addToCart = useCallback((product) => {
    setCartItems(prevItems => {
      // 检查商品是否已经在购物车中
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // 如果已存在，增加数量
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // 新增商品
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  }, []);
  
  // 从购物车移除
  const removeFromCart = useCallback((productId) => {
    setCartItems(prevItems => 
      prevItems.filter(item => item.id !== productId)
    );
  }, []);
  
  // 更新商品数量
  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeFromCart]);
  
  // 清空购物车
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);
  
  // 计算总价
  const getTotalPrice = useCallback(() => {
    return cartItems.reduce(
      (total, item) => total + (item.price * item.quantity), 
      0
    );
  }, [cartItems]);
  
  // 计算商品总数
  const getTotalItems = useCallback(() => {
    return cartItems.reduce(
      (total, item) => total + item.quantity, 
      0
    );
  }, [cartItems]);
  
  const value = {
    cartItems,
    showCart,
    setShowCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems
  };
  
  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart 必须在 CartProvider 内部使用');
  }
  return context;
}
