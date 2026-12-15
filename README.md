# 商品库存查询 AI 助手交互 Demo

这是一个基于 Figma 设计还原的商品库存查询页面交互 Demo，包含完整页面、消息列表、多角色 AI 对话、权限菜单、分类树、筛选器、分页器及可拖动悬浮助手。

## 直接预览

双击打开离线单文件：

```text
商品库存查询-AI交互Demo.html
```

该文件已内联全部 CSS、JavaScript、SVG/PNG 资源，不依赖本地服务器，适合直接发送给其他人预览和操作。

## 本地运行源码

在当前目录启动静态服务：

```bash
python3 -m http.server 8080
```

浏览器打开：

```text
http://localhost:8080/
```

## 主要功能

- 商品库存查询页：顶部导航、页签、功能标题、分类树、筛选栏、库存表格、分页器。
- 消息列表：小白、小言、小万、小圆、小维 5 个角色。
- 多角色 AI 对话：每个角色有独立欢迎语、对话标题、模拟回复和复制功能。
- 连续发送：消息追加到同一对话流，整个对话区统一滚动。
- AI 权限弹层：每次都问、自动、先出计划、全部放行，支持 4px 选项间距。
- 悬浮 AI 助手：hover 头部跳动一次，支持鼠标拖动，点击仍可打开消息列表。
- 组件封装：`inventory-top-nav`、`inventory-page-header`、`inventory-filter-bar`、`inventory-category-tree`、`inventory-pagination`。

## 目录结构

```text
.
├── index.html
├── styles.css
├── app.js
├── components/
│   ├── category-tree.js
│   ├── filter-bar.js
│   ├── page-header.js
│   ├── pagination-bar.js
│   └── top-nav.js
├── assets/
│   ├── icons/
│   └── images/
└── 商品库存查询-AI交互Demo.html
```

## 说明

- 所有交互均为前端静态模拟，不依赖后端接口。
- 模拟 AI 回复仅用于演示角色区分与对话格式。
