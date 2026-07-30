# Frontend

## 框架


## 细节

### src
src/
├── components/     可重复使用的组件（按钮、卡片等）
├── pages/          每一个页面（首页、书库、设置）
├── styles/         全局样式
├── assets/         图片、图标
├── data/           数据
└── App.jsx         网站首页

- JSX（JavaScript XML） = JavaScript + HTML
npm run dev它不仅启动服务器，还负责把 JSX 转换成浏览器认识的 JavaScript
- React 是怎么知道从 App 开始的？
浏览器
    │
    ▼
index.html
    │
    ▼
main.jsx
    │
    ▼
<App /> 一个组件
    │
    ▼
App.jsx
    │
    ▼
你的整个网站
- React 最核心的思想：把网页拆成很多小零件（组件），再把它们组合起来。
- 页面应该由数据生成，而不是手写。
数据(Data)
      ↓
React
      ↓
BookCard
BookCard
BookCard
BookCard