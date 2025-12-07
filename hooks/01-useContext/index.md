# 电商商城项目说明文档

## 项目概述

这是一个基于 React 和 useContext 构建的电商商城示例项目，展示了如何使用 React Context API 进行状态管理，实现用户认证、购物车、主题切换等核心功能。

## 技术栈

- **前端框架**: React 18+
- **状态管理**: React Context API + useContext Hook
- **样式**: 内联样式 + CSS 变量
- **数据存储**: localStorage（模拟持久化）
- **构建工具**: Create React App（推荐）

## 项目结构

```
src/
├── contexts/                 # Context 上下文管理
│   ├── AuthContext.js       # 用户认证上下文
│   ├── CartContext.js       # 购物车上下文
│   ├── ThemeContext.js      # 主题上下文
│   └── index.js            # 统一导出
├── components/              # 业务组件
│   ├── Header.js           # 头部导航
│   ├── ProductList.js      # 商品列表
│   ├── ShoppingCart.js     # 购物车侧边栏
│   └── UserProfile.js      # 用户资料页
├── App.js                   # 根组件
└── index.js                 # 应用入口
```

## 核心功能

### 1. 用户认证系统 (AuthContext)
- 用户登录/登出
- 登录状态持久化（localStorage）
- 用户信息管理
- 权限控制

### 2. 购物车管理 (CartContext)
- 商品添加/删除
- 数量增减
- 总价计算
- 购物车持久化
- 侧边栏展示

### 3. 主题切换 (ThemeContext)
- 明暗主题切换
- 主题配置管理
- 主题持久化
- CSS 变量应用

## 快速开始

### 环境要求
- Node.js 16+ 
- npm 或 yarn

### 安装依赖
```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install
```

### 启动开发服务器
```bash
# 使用 npm
npm start

# 或使用 yarn
yarn start
```

访问 http://localhost:3000 查看应用。

### 构建生产版本
```bash
# 使用 npm
npm run build

# 或使用 yarn
yarn build
```

## 核心 Context 说明

### AuthContext
```javascript
// 提供的方法和状态
const {
  user,           // 当前用户信息
  loading,        // 加载状态
  isAuthenticated, // 是否已认证
  login,         // 登录方法
  logout,        // 登出方法
  updateUser     // 更新用户信息
} = useAuth();
```

### CartContext
```javascript
// 提供的方法和状态
const {
  cartItems,      // 购物车商品列表
  showCart,       // 是否显示购物车
  setShowCart,    // 控制购物车显示
  addToCart,      // 添加商品
  removeFromCart, // 移除商品
  updateQuantity, // 更新数量
  clearCart,      // 清空购物车
  getTotalPrice,  // 计算总价
  getTotalItems   // 计算商品总数
} = useCart();
```

### ThemeContext
```javascript
// 提供的方法和状态
const {
  theme,          // 当前主题（light/dark）
  colors,         // 主题颜色配置
  toggleTheme,    // 切换主题
  isDarkMode      // 是否为暗色模式
} = useTheme();
```

## 组件说明

### Header 组件
- 显示应用标题
- 主题切换按钮
- 购物车按钮（显示商品数量）
- 用户信息展示
- 登录/登出功能

### ProductList 组件
- 展示商品列表
- 商品卡片样式
- 加入购物车功能
- 响应式网格布局

### ShoppingCart 组件
- 侧边栏购物车
- 商品数量调整
- 商品删除
- 总价计算
- 结算功能

### UserProfile 组件
- 用户信息展示
- 资料编辑模式
- 头像展示
- 信息更新功能

## 数据模拟

项目使用模拟数据展示功能：

```javascript
// 模拟商品数据
const products = [
  { id: 1, name: 'iPhone 15', price: 7999, description: '最新款苹果手机' },
  { id: 2, name: 'MacBook Pro', price: 12999, description: '专业级笔记本电脑' },
  { id: 3, name: 'AirPods Pro', price: 1999, description: '降噪无线耳机' },
  { id: 4, name: 'iPad Air', price: 4999, description: '轻薄平板电脑' },
];

// 模拟用户登录
const mockUser = {
  id: 1,
  email: 'user@example.com',
  name: '张三',
  role: 'customer',
  avatar: 'https://example.com/avatar.jpg'
};
```

## 样式设计

### 主题系统
- 使用 CSS 变量定义主题颜色
- 通过 JavaScript 动态切换主题
- 支持明暗两种模式
- 主题配置可扩展

### 响应式布局
- 使用 CSS Grid 和 Flexbox
- 商品列表响应式网格
- 移动端友好设计

## 性能优化

### 1. 避免不必要的重渲染
- 使用 `useCallback` 包装函数
- 使用 `useMemo` 缓存计算结果
- 合理拆分组件

### 2. Context 优化
- 按功能拆分多个 Context
- 避免单个 Context 包含过多状态
- 使用 `React.memo` 优化子组件

## 扩展建议

### 1. 添加路由
```bash
npm install react-router-dom
```
- 实现多页面导航
- 商品详情页
- 订单页面

### 2. 状态管理升级
- 使用 Redux Toolkit 管理复杂状态
- 集成 RTK Query 处理 API 请求

### 3. 样式方案
- 使用 styled-components 或 Emotion
- 集成 CSS-in-JS 方案
- 添加 UI 组件库（Ant Design、Material-UI）

### 4. API 集成
- 替换模拟数据为真实 API
- 添加错误处理
- 实现加载状态

### 5. 测试
- 添加单元测试（Jest + React Testing Library）
- 集成测试
- E2E 测试（Cypress）

## 开发规范

### 代码风格
- 使用 ESLint + Prettier
- 遵循 React Hooks 规则
- 组件命名使用 PascalCase
- 文件命名使用 camelCase

### 提交规范
- 使用 Conventional Commits
- 添加 commitlint 检查

## 部署

### 静态部署
- 使用 `npm run build` 构建
- 部署到 Netlify、Vercel、GitHub Pages

### 服务器部署
- 使用 Nginx 或 Apache
- 配置 HTTPS
- 设置缓存策略

## 常见问题

### 1. Context 重渲染问题
- 避免在 Context 中存储过多状态
- 合理拆分 Context 层级
- 使用 `useMemo` 优化 Provider value

### 2. 类型错误
- 建议集成 TypeScript
- 添加 PropTypes 检查

### 3. 样式冲突
- 使用 CSS Modules 或 CSS-in-JS
- 避免全局样式污染

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交代码
4. 创建 Pull Request
5. 等待代码审查

## 许可证

MIT License - 详见 LICENSE 文件

---

**注意**: 这是一个示例项目，实际生产环境需要添加错误处理、数据验证、安全防护等完整功能。