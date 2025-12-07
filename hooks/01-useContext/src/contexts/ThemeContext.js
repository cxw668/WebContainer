import React, { createContext, useState, useContext, useEffect } from 'react';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // 从 localStorage 读取主题偏好，默认为 light
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });
  
  // 保存主题到 localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    
    // 应用到 body 元素，方便 CSS 变量使用
    document.body.setAttribute('data-theme', theme);
    
    // 也可以设置根元素的 class
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark-mode');
      root.classList.remove('light-mode');
    } else {
      root.classList.add('light-mode');
      root.classList.remove('dark-mode');
    }
  }, [theme]);
  
  // 切换主题
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };
  
  // 主题相关的颜色配置
  const themeColors = {
    light: {
      primary: '#1890ff',
      background: '#ffffff',
      text: '#333333',
      cardBg: '#f8f9fa'
    },
    dark: {
      primary: '#177ddc',
      background: '#141414',
      text: '#ffffffd9',
      cardBg: '#1f1f1f'
    }
  };
  
  const value = {
    theme,
    colors: themeColors[theme],
    toggleTheme,
    isDarkMode: theme === 'dark'
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme 必须在 ThemeProvider 内部使用');
  }
  return context;
}