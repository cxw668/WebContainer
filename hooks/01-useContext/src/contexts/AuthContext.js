import React, { createContext, useState, useContext, useEffect } from 'react';
// 1. 创建 Context
export const AuthContext = createContext();

// 2. Provider 组件
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // 模拟登录状态检查
  useEffect(() => {
    // 从 localStorage 恢复登录状态
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);
  
  // 登录函数
  const login = async (email, password) => {
    // 模拟 API 请求
    const mockUser = {
      id: 1,
      email,
      name: '张三',
      role: 'customer',
      avatar: '/images/user.jpg'
    };
    
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return mockUser;
  };
  
  // 登出函数
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };
  
  // 更新用户信息
  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };
  
  // Context 提供的值
  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
    updateUser
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. 自定义 Hook - 便于在其他组件中使用
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth 必须在 AuthProvider 内部使用');
  }
  return context;
}
