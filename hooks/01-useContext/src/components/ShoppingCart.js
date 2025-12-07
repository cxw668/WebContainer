import React from 'react';
import { useCart, useTheme, useAuth } from '../contexts';

function ShoppingCart() {
  const { 
    cartItems, 
    showCart, 
    setShowCart, 
    removeFromCart, 
    updateQuantity,
    getTotalPrice,
    clearCart
  } = useCart();
  
  const { colors } = useTheme();
  const { isAuthenticated } = useAuth();
  
  if (!showCart) return null;
  
  const handleCheckout = () => {
    if (!isAuthenticated) {
      alert('请先登录！');
      return;
    }
    
    if (cartItems.length === 0) {
      alert('购物车为空！');
      return;
    }
    
    alert(`订单提交成功！总金额：¥${getTotalPrice()}`);
    clearCart();
    setShowCart(false);
  };
  
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: '400px',
      backgroundColor: colors.background,
      boxShadow: '-2px 0 8px rgba(0,0,0,0.15)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* 标题栏 */}
      <div style={{
        padding: '1.5rem',
        borderBottom: `1px solid ${colors.cardBg}`,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h2 style={{ color: colors.text, margin: 0 }}>购物车</h2>
        <button
          onClick={() => setShowCart(false)}
          style={{
            background: 'none',
            border: 'none',
            color: colors.text,
            fontSize: '1.5rem',
            cursor: 'pointer'
          }}
        >
          ×
        </button>
      </div>
      
      {/* 购物车内容 */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '1.5rem'
      }}>
        {cartItems.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            color: colors.text,
            padding: '3rem 0'
          }}>
            🛒 购物车空空如也
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cartItems.map(item => (
              <div 
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem',
                  backgroundColor: colors.cardBg,
                  borderRadius: '8px'
                }}
              >
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: colors.text, margin: '0 0 0.5rem 0' }}>
                    {item.name}
                  </h4>
                  <p style={{ color: colors.primary, margin: 0, fontWeight: 'bold' }}>
                    ¥{item.price.toLocaleString()} × {item.quantity}
                  </p>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{
                      background: colors.primary,
                      color: 'white',
                      border: 'none',
                      width: '28px',
                      height: '28px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    -
                  </button>
                  
                  <span style={{ color: colors.text, minWidth: '30px', textAlign: 'center' }}>
                    {item.quantity}
                  </span>
                  
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{
                      background: colors.primary,
                      color: 'white',
                      border: 'none',
                      width: '28px',
                      height: '28px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    +
                  </button>
                  
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      background: 'transparent',
                      border: `1px solid #ff4d4f`,
                      color: '#ff4d4f',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginLeft: '0.5rem'
                    }}
                  >
                    删除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* 底部结算栏 */}
      {cartItems.length > 0 && (
        <div style={{
          padding: '1.5rem',
          borderTop: `1px solid ${colors.cardBg}`,
          backgroundColor: colors.cardBg
        }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginBottom: '1rem'
          }}>
            <span style={{ color: colors.text }}>总计：</span>
            <strong style={{ color: colors.primary, fontSize: '1.25rem' }}>
              ¥{getTotalPrice().toLocaleString()}
            </strong>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={clearCart}
              style={{
                flex: 1,
                background: 'transparent',
                border: `1px solid ${colors.text}`,
                color: colors.text,
                padding: '0.75rem',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              清空购物车
            </button>
            
            <button
              onClick={handleCheckout}
              style={{
                flex: 1,
                background: colors.primary,
                color: 'white',
                border: 'none',
                padding: '0.75rem',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              去结算
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoppingCart;