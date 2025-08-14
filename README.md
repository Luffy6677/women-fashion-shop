# 女装电商网站

一个参考 Zara 和 H&M 设计风格的现代女装电商平台，提供简洁优雅的购物体验和完整的电商功能。

## 项目特色

- 🎨 **现代设计**：简洁优雅的 UI 设计，参考知名时尚品牌风格
- 📱 **响应式布局**：移动端优先的响应式设计，完美适配各种设备
- ⚡ **高性能**：基于 React + TypeScript + Vite 构建，快速加载
- 🛒 **完整功能**：包含商品浏览、购物车、用户认证、订单管理等完整电商功能
- 🎯 **用户体验**：流畅的购物流程，直观的交互设计

## 核心功能

### 用户角色
- **游客用户**：可浏览商品、查看详情
- **注册用户**：可购买商品、管理购物车、查看订单历史

### 主要页面
1. **首页**：轮播图展示、新品推荐、热销商品
2. **商品列表页**：分类筛选、商品展示、排序功能
3. **商品详情页**：图片展示、尺码选择、用户评价、购买操作
4. **购物车页**：商品管理、价格计算、结算功能
5. **用户认证页**：登录注册、多种登录方式
6. **订单确认页**：订单信息、地址管理、支付方式

## 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **路由管理**：React Router DOM
- **状态管理**：Zustand
- **样式方案**：Tailwind CSS
- **UI 组件**：自定义组件 + Lucide React 图标
- **后端服务**：Supabase
- **代码规范**：ESLint + TypeScript

## 快速开始

### 环境要求
- Node.js >= 16
- pnpm >= 7

### 安装依赖
```bash
pnpm install
```

### 启动开发服务器
```bash
pnpm dev
```

### 构建生产版本
```bash
pnpm build
```

### 代码检查
```bash
pnpm lint
```

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── ui/             # 基础 UI 组件
│   ├── Header.tsx      # 头部导航
│   ├── ProductCard.tsx # 商品卡片
│   └── ...
├── pages/              # 页面组件
│   ├── Home.tsx        # 首页
│   ├── ProductList.tsx # 商品列表
│   ├── ProductDetail.tsx # 商品详情
│   ├── Cart.tsx        # 购物车
│   └── ...
├── store/              # 状态管理
├── contexts/           # React Context
├── hooks/              # 自定义 Hooks
├── lib/                # 工具库
├── data/               # 模拟数据
└── assets/             # 静态资源
```

## 设计规范

### 色彩方案
- **主色调**：黑色(#000000)、白色(#FFFFFF)
- **辅助色**：深灰(#333333)、浅灰(#F5F5F5)
- **点缀色**：米色(#F5F5DC)、深蓝色(#2C3E50)

### 设计原则
- 简洁优雅的视觉风格
- 卡片式布局设计
- 大量留白提升阅读体验
- 统一的图标和字体规范

## 部署

项目已配置 Vercel 部署，推送到 main 分支即可自动部署。

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 许可证

MIT License
