<div align="center">
<img src="./source/img/avatar.png" alt="Whisper 的头像" width="120" />

# Whisper's Blog

Tomorrow everything will be fine.

记录成长，记录学习，记录生活。

[![Hexo](https://img.shields.io/badge/Hexo-0E83CD?style=flat-square&logo=hexo&logoColor=white)](https://hexo.io/)
[![Theme](https://img.shields.io/badge/Theme-Aurora-8A2BE2?style=flat-square)](https://github.com/auroral-ui/hexo-theme-aurora)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-181717?style=flat-square&logo=github)](https://pages.github.com/)

[🏠 访问博客](https://whisperye.github.io/) ·
[👋 关于我](https://whisperye.github.io/about/) ·
[🌱 成长时间轴](https://whisperye.github.io/page/timeline/) ·
[📷 生活随笔](https://whisperye.github.io/page/life/)

</div>

---

## 👋 关于我

你好，我是 Whisper，西南石油大学的一名大学生。

从最开始连 printf 都不知道，到现在拥有了自己的个人博客，
我希望能够通过文字记录自己学习编程的过程，
也记录大学生活中那些值得纪念的瞬间。

希望多年以后回头看时，依然能够感受到最初的热爱。

## 📚 博客内容

- ☕ Java 学习笔记
- 💻 C / C++ 学习记录
- 🧩 算法与数据结构
- 🌱 个人成长记录
- 📷 大学生活与随笔

## ✨ 博客特色

- 交互式算法可视化动画
- 系列文章阅读导航
- 个人成长时间轴
- 自动统计的文章更新热力图
- 首页打字机效果
- 移动端适配

## 🛠️ 技术栈

| 技术 | 用途 |
| --- | --- |
| Hexo | 静态博客框架 |
| Aurora | 博客主题 |
| Markdown | 文章编写 |
| HTML / CSS / JavaScript | 页面定制与算法动画 |
| GitHub Actions | 自动构建与部署 |
| GitHub Pages | 网站托管 |

## 📂 目录结构

```text
.
├── .github/          # 自动部署配置
├── scripts/          # 自定义脚本
├── source/
│   ├── _posts/       # 博客文章
│   ├── about/        # 关于页面
│   ├── demos/        # 交互式算法演示
│   └── img/          # 图片资源
├── themes/
│   └── aurora/       # 当前主题
│       ├── journal/  # 时间轴、随笔、系列阅读和更新足迹
│       └── source/   # 样式、脚本和主题资源
├── _config.yml       # Hexo 站点配置
├── _config.aurora.yml  # Aurora 主题配置
├── package.json      # 依赖和预览命令
└── README.md         # 仓库介绍
```

## 🚀 本地运行

```bash
# 1. 安装依赖（首次克隆后执行一次）
npm install

# 2. 本地预览（默认 http://localhost:4000）
npm run server

# 3. 本地生成静态文件到 public/（发布前检查用）
npm run build
```

> 预览时浏览器打开 Hexo 输出的地址（通常 http://localhost:4000），
> 修改 `source/_posts` 下的文章后刷新即可看到效果。

## 📤 发布流程

本项目通过 **GitHub Actions 自动部署**，无需手动构建：

```bash
git add .
git commit -m "描述本次改动"
git push origin main
```

推送后 `.github/workflows/pages.yml` 会自动执行 `hexo generate` 并部署到
GitHub Pages，稍等片刻即可在 <https://whisperye.github.io/> 看到更新。

### 提交信息约定

为方便日后翻阅历史，建议遵循简单的前缀约定：

| 前缀 | 用途 | 示例 |
| --- | --- | --- |
| `post:` | 发布/更新文章 | `post: 发布 Java 08 集合框架` |
| `fix:` | 修复问题 | `fix: 修复移动端动画高度` |
| `feat:` | 新增功能/页面 | `feat: 首页添加学习路线` |
| `chore:` | 配置、依赖等杂项 | `chore: 更新依赖版本` |

## 📄 许可证

博客内容（文章、图片）采用
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
许可——署名、非商业使用、相同方式共享。代码部分可按需使用。
