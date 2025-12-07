import React, { useState } from 'react';
import { AuthProvider, CartProvider, ThemeProvider, useTheme, useCart } from './contexts';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';
import UserProfile from './components/UserProfile';
function App() {
  const [currentPage, setCurrentPage] = useState('home');
  
  // 导航组件
  const Navigation = () => {
    const { colors } = useTheme();
    
    return (
      <nav style={{
        backgroundColor: colors.cardBg,
        padding: '1rem',
        display: 'flex',
        gap: '2rem',
        justifyContent: 'center',
        marginBottom: '2rem'
      }}>
        <button
          onClick={() => setCurrentPage('home')}
          style={{
            background: currentPage === 'home' ? colors.primary : 'transparent',
            color: currentPage === 'home' ? 'white' : colors.text,
            border: 'none',
            padding: '0.5rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          首页
        </button>
        
        <button
          onClick={() => setCurrentPage('profile')}
          style={{
            background: currentPage === 'profile' ? colors.primary : 'transparent',
            color: currentPage === 'profile' ? 'white' : colors.text,
            border: 'none',
            padding: '0.5rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          我的资料
        </button>
      </nav>
    );
  };
  
  return (
    // 包裹所有 Provider（顺序不重要，但要保证需要用到其他 Context 的 Provider 放在上层）
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <div style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
            <Header />
            <Navigation />
            
            {currentPage === 'home' ? (
              <ProductList />
            ) : (
              <UserProfile />
            )}
            
            <ShoppingCart />
            
            {/* 全局遮罩层，点击关闭购物车 */}
            <GlobalOverlay />
          </div>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

// 全局遮罩层组件
function GlobalOverlay() {
  const { showCart, setShowCart } = useCart();
  const { colors } = useTheme();
  
  if (!showCart) return null;
  
  return (
    <div
      onClick={() => setShowCart(false)}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: `${colors.text}22`, // 带透明度的背景
        zIndex: 999,
        backdropFilter: 'blur(2px)'
      }}
    />
  );
}

export default App