<p align="right">
  <b>简体中文</b> | <a href="./README.md">English</a>
</p>

# 马思宁 3D 作品集

基于 **Three.js** 与 **GSAP ScrollTrigger** 构建的沉浸式 **3D 滚动交互个人作品集**。通过 WebGL 场景与流畅的滚动动画，展示技能、项目与联系方式。

---

## 链接

- **在线预览：** [david-hckh.com](https://david-hckh.com/)
- **代码仓库：** [coolxiaoma/masining-3d-portfolio](https://github.com/coolxiaoma/masining-3d-portfolio)

---

## 技术栈

| 类别 | 技术 |
| ---- | ---- |
| 基础 | HTML5、CSS3、JavaScript (ES6+) |
| 3D | Three.js、WebGL |
| 动画 | GSAP、ScrollTrigger |
| UI | SVG、Font Awesome、Noto Sans SC |

---

## 主要功能

- **滚动驱动 3D 叙事** — 3D 场景与镜头运动随页面滚动联动
- **GSAP 动画时间线** — 落地页过渡、区块入场与微交互
- **关于与技能模块** — 个人简介、工作经历与技能标签，配合 SVG 动画布局
- **项目展示** — 可交互的作品卡片，支持跳转在线预览
- **联系方式** — 微信 / QQ / 邮箱一键复制
- **站点通知** — 首次访问时的主题化 Toast 提示
- **环境音效** — 可选房间环境音，支持静音切换
- **响应式布局** — 适配桌面端与移动端

---

## 项目结构

```
├── index.html          # 入口页面
├── index.js            # 打包后的主程序（Three.js + GSAP + 场景逻辑）
├── index.css           # 全局样式
├── addcards.js         # 项目卡片数据与渲染
├── notification.js     # Toast 通知组件
├── head/               # 图标、Manifest、PWA 资源
├── images/             # 头像与项目图片
├── sounds/             # 环境音效
└── textures/           # 3D 材质贴图
```

---

## 本地运行

本项目为纯静态前端，**无需构建步骤**。

### 方式一：本地静态服务器（推荐）

```bash
# 使用 npx
npx serve .

# 或使用 Python
python -m http.server 8080
```

然后在浏览器中打开 `http://localhost:8080`（或终端显示的端口）。

### 方式二：VS Code Live Server

安装 **Live Server** 扩展，右键 `index.html`，选择 **Open with Live Server**。

> **注意：** 直接通过 `file://` 打开 `index.html` 可能导致模块加载与资源路径异常，请始终使用本地 HTTP 服务。

---

## 自定义修改

| 修改内容 | 对应文件 |
| -------- | -------- |
| 页面标题与 Meta 信息 | `index.html` |
| 落地页文案、关于、联系方式 | `index.html` |
| 项目列表 | `addcards.js` |
| 欢迎语 / 站点通知 | `notification.js` |
| 颜色与布局 | `index.css` |

---

## 素材说明

本项目中的 3D 模型与贴图素材 **来自第三方市场购买**。仓库重点在于前端开发、动画实现与素材集成，而非 3D 建模本身。

---

## 致谢

本项目基于 **Yash Chauhan** 的 [3D Animated Portfolio](https://github.com/Yashchauhan008/portfolio-3d) 进行二次定制与扩展。

---

## 作者

**马思宁** — 前端工程师 · 杭州

- **邮箱：** [598138645@qq.com](mailto:598138645@qq.com)
- **博客：** [CSDN](https://blog.csdn.net/m0_46165586)
- **GitHub：** [@coolxiaoma](https://github.com/coolxiaoma)

---

## 许可

本项目仅供个人作品集展示使用。如需复用或分发，请遵守相关第三方素材的授权协议。
