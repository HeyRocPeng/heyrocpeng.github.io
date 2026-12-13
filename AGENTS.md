# AGENTS.md

本文件是本仓库的唯一项目规范源，适用于所有 AI Coding Agent；`CLAUDE.md` 仅作为兼容入口。

## 项目定位

个人技术博客（`https://heyrocpeng.github.io`），基于 **Astro 6 + Tailwind CSS 4** 构建，聚焦 AI 辅助开发相关的中文技术内容。本仓库即为唯一内容源（无 Hexo 源仓库），通过 GitHub Actions 从 `master` 分支自动部署至 GitHub Pages。

## 开发与验证命令

环境要求：`Node.js >= 22.12.0`。

```bash
npm install        # 安装依赖
npm run dev        # 启动本地开发服务（localhost:4321，自动执行 predev 同步 mbti-test）
npm run build      # 生产构建至 dist/（自动执行 prebuild 同步 mbti-test，也是主要验证入口）
npm run preview    # 本地预览生产构建结果
```

- 任何涉及站点源码、文章、元数据、配置或构建脚本的改动，交付前都必须执行 `npm run build` 验证通过。
- 改动 `tools/mbti-test/` 时，须先在 `tools/mbti-test/` 内运行其局部验证命令，再回到根目录执行 `npm run build`。

## 核心目录与职责

```text
.
├── astro.config.mjs           # 站点域名、sitemap（合并独立文章）与 rehype 插件（移动端表格包裹）
├── scripts/sync-mbti.mjs      # predev/prebuild 钩子：同步 tools/mbti-test/{index,big5}.html -> public/mbti-test/
├── src/
│   ├── content.config.ts      # blog 集合 schema：title、date、tags[]、category（默认 AI）、excerpt、sourceType（original/translation/repost）、sourceName、sourceUrl
│   ├── content/blog/          # Markdown 文章，命名规范 YYYY-MM-DD-title.md
│   ├── data/standalone-posts.ts # 独立单文件 HTML 文章元数据登记表
│   ├── lib/posts.ts           # 合并 Markdown 与独立文章、排序与日期格式化
│   ├── layouts/               # BaseLayout（站壳）、BlogPost（正文 + 目录 + Giscus + Busuanzi）
│   ├── components/            # Navbar、Hero、Footer、PostRow
│   ├── pages/                 # 文件路由：/、/blog、/blog/[...slug]、/projects、/ai-hubreader、/about、/tools、/404、/rss.xml
│   └── styles/global.css      # Tailwind CSS 4 与 Swiss Minimal Grid 主题 token
├── public/
│   ├── articles/<slug>/       # 独立交互式单文件 HTML 文章（原样部署，不走 Astro 构建）
│   ├── img/                   # 文章静态图片资源
│   ├── logistics-tools/       # 静态托管小工具（经 /tools/ 访问）
│   └── mbti-test/             # 自动同步生成的产物目录（已 gitignore，禁止手改）
├── tools/mbti-test/           # 独立维护的人格测试单文件 Web 应用（唯一事实源，含局部规范）
└── .github/workflows/deploy.yml # push master -> npm ci && npm run build -> 部署 GitHub Pages
```

## 常用工作流

### 1. Markdown 博客文章

- **发布新文章**：按 `src/content/blog/YYYY-MM-DD-title.md` 创建文件，补齐符合 `src/content.config.ts` 的 frontmatter，运行 `npm run build` 验证。
- **更新文章**：替换正文内容，保留原 frontmatter 的 `date` 字段并按需更新其他字段，运行 `npm run build` 验证。
- **删除文章**：先向用户确认，再删除文件并运行 `npm run build` 验证。

### 2. 独立交互式文章（单文件 HTML）

适用于不转 Markdown、不套 `BlogPost` 布局的自包含页面：

1. 将完整页面放入 `public/articles/<slug>/index.html`（线上访问路径 `/articles/<slug>/`）。
2. 在 `src/data/standalone-posts.ts` 中登记 `title`、`excerpt`、`date`、`tags`、`url`（如为翻译或转载一并设置 `sourceType`），确保首页、`/blog`、`/rss.xml` 与 `sitemap` 自动收录。
3. 运行 `npm run build` 验证。

### 3. 子工具维护（`tools/mbti-test/`）

`tools/mbti-test/` 是独立维护的子应用，局部约束与测试命令见 `tools/mbti-test/CLAUDE.md`（渐进披露，在此不重复）。

- 入口在 `src/pages/tools.astro`，站内仅在页脚提供弱链接，不放进主导航栏。

## 视觉与外部集成约定

- **设计体系**：Swiss Minimal Grid，token 定义在 `src/styles/global.css` 的 `@theme` 块（背景 `#fafafa`、卡片 `#ffffff`、弱背景 `#f4f4f5`、正文 `#111111`、次级文字 `#52525b`、强调色 `#d9480f`、边框 `#e4e4e7` / `#18181b`）。
- **字体与排版**：正文和标题使用系统无衬线字体，元数据、日期、标签和代码使用等宽字体；主内容区宽度约束为 `max-w-3xl w-full mx-auto px-4 sm:px-6`；Markdown 表格由 `astro.config.mjs` 的 `rehypeWrapTable` 自动包裹 `.table-wrap` 适配移动端。
- **外部集成**：`src/layouts/BlogPost.astro` 内联加载 **Giscus**（仓库 `HeyRocPeng/heyrocpeng.github.io`，主题 `noborder_light`，语言 `zh-CN`）与 **Busuanzi**（访问量统计）。

## 工程边界与项目红线

- **禁止手工编辑或提交 `public/mbti-test/`**：它是 `scripts/sync-mbti.mjs` 的自动同步产物，所有改动必须落在 `tools/mbti-test/`。
- **禁止向独立 HTML 文章注入站点组件**：`public/articles/` 下的页面自带导航、页脚和样式，不要注入 `Navbar`、`Footer`、Giscus 或 Busuanzi。
- **禁止破坏默认部署分支与静态输出约定**：GitHub Actions 仅监听 `master` 分支并发布 `dist/`；静态资源路径与 `astro.config.mjs` 的 `SITE`（`https://heyrocpeng.github.io`）必须保持一致。
- **禁止引入 `fonts.googleapis.com`**：全站及所有工具均使用系统字体栈。

## 文档指针

- 项目概览与本地运行说明：`README.md`
- MBTI / 大五人格工具局部规范与测试：`tools/mbti-test/CLAUDE.md`
- 部署流水线：`.github/workflows/deploy.yml`
