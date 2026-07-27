# Electron 桌面小狗宠物
一款基于 Electron 框架开发的轻量级跨平台桌面宠物。启动应用程序后，一只可爱的小狗(其实是我的小狗奶茶）会悬浮在电脑屏幕右上角，支持简单的鼠标悬停交互，是陪伴你写代码和摸鱼的桌面小助手！

## 功能特性

- **悬浮窗体**：启动即显示，小狗图片悬浮在屏幕右上角。
- **鼠标交互**：当鼠标移入小狗图片时，会自动切换为另一张互动图片。
- **轻量极简**：纯原生前端技术实现，无复杂依赖，开箱即用。

## ️ 技术栈

- **核心框架**：[Electron](https://www.electronjs.org/)
- **前端基础**：HTML5 / CSS3 / JavaScript

## 快速开始

### 1. 克隆项目

bash
```
git clone https://github.com/20jingxiaoling/electron-pet.git
cd my-pet
```

### 2. 安装依赖

bash
```
npm install
```

### 3. 运行项目

bash
```
npm start
```

### 4. 打包成 .exe 应用程序

bash
```
npm run build
```

打包完成后，生成的 `.exe` 安装包会出现在 `dist` 或 `release` 目录下。

## 效果展示

![displaytion](./images/displaytion.gif)

## 项目结构

text
```
1├── main.js          # Electron 主进程（控制窗口大小、位置、透明等）
3├── index.html       # 渲染进程页面
4├── style.css        # 样式文件（控制小狗的定位和动画）
5├── script.js        # 交互逻辑（鼠标悬停切换图片）
6└── package.json     # 项目配置与依赖
```
## 开发者寄语
这是我的第一个 Electron 桌面应用作品，代码结构清晰，非常适合新手学习和参考。如果你也喜欢我的小狗，欢迎点个 Star 支持一下！  