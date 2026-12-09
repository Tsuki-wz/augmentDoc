# Tiny Buddy API Docs - Local Static Site

This is the static documentation site for Tiny Buddy API tutorials, published at [doc.augmentproxy.com/apitop/](https://doc.augmentproxy.com/apitop/). Pages display **English by default**; use the **EN / 中文** switch in the header to toggle, and the choice is remembered for your next visit.

## Contact

- Customer support QQ: **1345246221**
- QQ group: **1127268168**
- Email: [info@tinybuddykids.com](mailto:info@tinybuddykids.com)
- Website / sign-up: <https://www.tinybuddykids.com/>
- API endpoints: `https://api.augmentproxy.top` (general), `https://api.augmentproxy.com` (CDN)

## 📦 Files

- **`index.html`** - main tutorial page (all tools, all platforms)
- `simple-redirect.html` - lightweight redirect/summary page
- `css/style.css` - styles
- `js/main.js` - interaction logic
- `js/i18n.js` - bilingual layer (English dictionary + language switch)
- `js/site-mode.js` - site mode (CN/Global) detection
- `README.md` - this document

## 📚 Content

The main page covers:
- ✅ Claude Code CLI (Windows/macOS/Linux)
- ✅ OpenClawd (Windows WSL2/macOS/Linux)
- ✅ CC-Switch (Windows/macOS/Linux)
- ✅ Opencode (Windows/macOS/Linux)
- ✅ VS Code/Cursor plugin setup

## 🚀 Run locally

### Option 1: open directly
Open `index.html` in a browser.

### Option 2: local server
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```
Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a new GitHub repository
2. Push this folder's contents to the repository
3. Enable GitHub Pages in the repository settings
4. Select the `main` branch as the source

### Quick deploy commands

```bash
git init
git add .
git commit -m "Initial commit: Tiny Buddy API docs"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Then in the repository settings:
- Go to Settings > Pages
- Source: "Deploy from a branch"
- Branch: "main" and "/ (root)"
- Click Save

After a few minutes the site is live at `https://YOUR_USERNAME.github.io/YOUR_REPO/`.

## Tech stack

- Pure static HTML/CSS/JavaScript
- No build tools required
- Responsive design, mobile friendly

## License

This project is for learning and reference. Content © Tiny Buddy.

---

# 中文说明（Tiny Buddy API 文档 - 本地静态站点）

本目录是 Tiny Buddy API 教程的静态文档站点，发布于 [doc.augmentproxy.com/apitop/](https://doc.augmentproxy.com/apitop/)。页面**默认显示英文**，可通过页头 **EN / 中文** 切换语言，选择会在下次访问时保持。

## 联系方式

- 客服 QQ：**1345246221**
- QQ群：**1127268168**
- 邮箱：[info@tinybuddykids.com](mailto:info@tinybuddykids.com)
- 官网 / 注册入口：<https://www.tinybuddykids.com/>
- API 端点：`https://api.augmentproxy.top`（通用）、`https://api.augmentproxy.com`（CDN）

## 📦 文件说明

- **`index.html`** - 教程主页面（全部工具、全部平台）
- `simple-redirect.html` - 轻量跳转/摘要页
- `css/style.css` - 样式文件
- `js/main.js` - 交互脚本
- `js/i18n.js` - 双语层（英文词典 + 语言切换）
- `js/site-mode.js` - 站点模式（CN/Global）检测
- `README.md` - 本说明文档

## 📚 内容

主页面包含：
- ✅ Claude Code CLI（Windows/macOS/Linux）
- ✅ OpenClawd（Windows WSL2/macOS/Linux）
- ✅ CC-Switch（Windows/macOS/Linux）
- ✅ Opencode（Windows/macOS/Linux）
- ✅ VS Code/Cursor 插件配置

## 🚀 本地运行

### 方式一：直接打开
直接在浏览器中打开 `index.html` 即可。

### 方式二：使用本地服务器
```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js
npx http-server

# 使用 PHP
php -S localhost:8000
```

然后在浏览器中访问 `http://localhost:8000`

## 部署到 GitHub Pages

1. 创建新的 GitHub 仓库
2. 将此文件夹内容推送到仓库
3. 在仓库设置中启用 GitHub Pages
4. 选择 `main` 分支作为源

### 快速部署命令

```bash
git init
git add .
git commit -m "Initial commit: Tiny Buddy API docs"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

然后在 GitHub 仓库设置中：
- 进入 Settings > Pages
- Source 选择 "Deploy from a branch"
- Branch 选择 "main" 和 "/ (root)"
- 点击 Save

几分钟后，你的网站将在 `https://YOUR_USERNAME.github.io/YOUR_REPO/` 上线。

## 技术栈

- 纯静态 HTML/CSS/JavaScript
- 无需构建工具
- 响应式设计，支持移动端

## 许可

本项目仅用于学习和参考目的。内容版权归 Tiny Buddy 所有。
