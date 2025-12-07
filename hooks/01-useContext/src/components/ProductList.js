import React from 'react';
import { useCart, useTheme } from '../contexts';

// 模拟商品数据
const products = [
  { id: 1, name: 'iPhone 15', price: 7999, description: '最新款苹果手机' },
  { id: 2, name: 'MacBook Pro', price: 12999, description: '专业级笔记本电脑' },
  { id: 3, name: 'AirPods Pro', price: 1999, description: '降噪无线耳机' },
  { id: 4, name: 'iPad Air', price: 4999, description: '轻薄平板电脑' },
];

function ProductList() {
  const { addToCart } = useCart();
  const { colors } = useTheme();
  
  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ color: colors.text, marginBottom: '2rem' }}>
        热门商品
      </h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '1.5rem'
      }}>
        {products.map(product => (
          <div 
            key={product.id}
            style={{
              backgroundColor: colors.cardBg,
              borderRadius: '8px',
              padding: '1.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s',
              ':hover': {
                transform: 'translateY(-4px)'
              }
            }}
          >
            <h3 style={{ color: colors.primary, marginBottom: '0.5rem' }}>
              {product.name}
            </h3>
            <p style={{ color: colors.text, marginBottom: '0.5rem' }}>
              {product.description}
            </p>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '1rem'
            }}>
              <strong style={{ color: colors.text, fontSize: '1.25rem' }}>
                ¥{product.price.toLocaleString()}
              </strong>
              <button
                onClick={() => addToCart(product)}
                style={{
                  backgroundColor: colors.primary,
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#40a9ff'}
                onMouseOut={(e) => e.target.style.backgroundColor = colors.primary}
              >
                加入购物车
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;