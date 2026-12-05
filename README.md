# ReadingCompanion
Yolanda‘s Reading Work Station

## 启动

```
cd Path\to\ReadingCompanion\frontend
npm run dev
```

## 设计初衷
由于一直找不到一款完美符合我的阅读记录需求的App，于是我决定为自己量身定制一款
书名、阅读日期、作者、喜欢的句子、自己的感想以及AI自动匹配高清封面是最基本的需求，在此基础上还将不断优化完善，实现：
- 阅读进度
- 阅读时长
- AI总结：阅读习惯、偏好书籍种类
- AI整理阅读笔记:
"
AI 根据你的阅读记录生成：
This Week's Reading Reflection
例如：
This week, you finished 2 chapters of Atomic Habits. Your notes focused on identity-based habits and long-term consistency. Compared with last week, you read 35% more and collected 8 favorite quotes.
这才是真正的 Reading Companion。
"

## 特点
🍎 Apple 风格极简设计
🌸 温柔的粉色作为品牌色
📚 像 Apple Books 一样展示书籍
✨ 像 Notion 一样干净的编辑体验
🤖 后期加入 AI 自动总结和书籍封面获取
📕 Add Book核心操作无论切换到哪个页面都会在右下角悬浮

## 代码架构
ReadingCompanion/
│
├── frontend/          ← React 网站
├── backend/           ← 以后 Node API
├── docs/              ← 产品设计文档
├── assets/            ← 图标、图片
├── README.md
└── .gitignore

## 未来完善
- Dynamic Greeting
- On This Day
- AI Summary
- AI Cover Search
- Reading Statistics
- Dark Mode
- 微动画
- Responsive