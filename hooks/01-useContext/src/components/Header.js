import React from 'react';
import { useAuth, useCart, useTheme } from '../contexts';

function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { showCart, setShowCart, getTotalItems } = useCart();
  const { theme, toggleTheme, colors } = useTheme();
  
  return (
    <header style={{
      backgroundColor: colors.cardBg,
      padding: '1rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
        🛒 电商商城
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {/* 主题切换 */}
        <button 
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: `1px solid ${colors.primary}`,
            color: colors.primary,
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {theme === 'light' ? '🌙 夜间模式' : '☀️ 白天模式'}
        </button>
        
        {/* 购物车按钮 */}
        <button 
          onClick={() => setShowCart(!showCart)}
          style={{
            position: 'relative',
            background: colors.primary,
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🛍️ 购物车
          {getTotalItems() > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: 'red',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {getTotalItems()}
            </span>
          )}
        </button>
        
        {/* 用户信息 */}
        {isAuthenticated ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img 
              src={user.avatar} 
              alt={user.name}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%'
              }}
            />
            <span style={{ color: colors.text }}>{user.name}</span>
            <button 
              onClick={logout}
              style={{
                background: 'transparent',
                border: `1px solid ${colors.text}`,
                color: colors.text,
                padding: '0.25rem 0.75rem',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              退出
            </button>
          </div>
        ) : (
          <div style={{ color: colors.text }}>请登录</div>
        )}
      </div>
    </header>
  );
}

export default Header;