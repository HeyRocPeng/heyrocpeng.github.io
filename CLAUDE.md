# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Astro static blog deployed to GitHub Pages at `heyrocpeng.github.io`. Chinese-language content about AI-assisted development. No Hexo source — this is the source of truth.

## Commands

```bash
npm run dev       # Dev server (localhost:4321)
npm run build     # Production build → dist/
npm run preview   # Preview production build locally
```

Requires Node >= 22.12.0.

## Architecture

**Astro 6 + Tailwind CSS 4** with content collections.

```
src/
├── components/    # Navbar, Hero, Footer, PostRow
├── data/          # standalone-posts.ts (独立 HTML 文章元数据)
├── layouts/       # BaseLayout (shell), BlogPost (article + TOC + comments)
├── lib/           # posts.ts (文章合并、排序与日期格式化)
├── pages/         # Routes: /, /blog, /blog/[...slug], /projects, /about, /tools, /404, /rss.xml
├── content/blog/  # Markdown posts (YYYY-MM-DD-title.md)
└── styles/        # global.css — Tailwind + Swiss Minimal Grid theme tokens
```

**Routing**: File-based. Blog posts use `[...slug].astro` catch-all with content collection `blog`.

**Content schema** (`content.config.ts`): `title`, `date`, `tags[]`, `category` (default 'AI'), `excerpt`.

## Design System

Swiss Minimal Grid theme defined in `src/styles/global.css` `@theme` block:
- Background `#fafafa`, card `#ffffff`, subtle `#f4f4f5`, text `#111111`, muted `#52525b`, accent `#d9480f`, border `#e4e4e7`, strong border `#18181b`
- Typography: system sans-serif for headings and body; monospace for metadata, dates, tags, and code.
- Content area: `max-w-3xl w-full mx-auto px-4 sm:px-6`
- Mobile: markdown tables are auto-wrapped in `.table-wrap` (`overflow-x: auto`) via rehype plugin in `astro.config.mjs`.

## External Integrations

- **Giscus** — GitHub Discussions comments (repo: `HeyRocPeng/heyrocpeng.github.io`, theme: `noborder_light`, lang: zh-CN)
- **Busuanzi** — page view counter (busuanzi.ibruce.info)
- Both loaded via inline scripts in `BlogPost.astro`

## 文章工作流

所有文章操作由 Claude Code 完成，用户只需提供完整 markdown 内容。

**发布新文章**：用户提供 markdown + 标题 → 创建 `src/content/blog/YYYY-MM-DD-title.md`（补 frontmatter）→ `npm run build` 验证 → commit + push

**更新文章**：用户提供完整 markdown + 哪篇文章 → 替换文件内容（保留原 frontmatter 的 date，更新其他字段）→ `npm run build` 验证 → commit + push

**删除文章**：用户告知标题 → 确认后删除文件 → `npm run build` 验证 → commit + push

## 独立文章（单文件 HTML）

不转 markdown、不套 BlogPost 布局的自包含交互式文章（自带样式/脚本/导航/页脚）：

- 存放 `public/articles/<slug>/index.html`，原样部署不走构建，URL 即 `/articles/<slug>/`
- 元数据必须登记到 `src/data/standalone-posts.ts`（title/excerpt/date/tags/url），首页、/blog 列表、RSS 均从该文件合并
- 这类页面没有站点 Navbar/Footer/Giscus/busuanzi——它们自带 chrome，不要往里注入

## 工具项目（mbti-test）

`tools/mbti-test/` 是独立维护的单文件 Web 应用（MBTI + 大五人格测试），有自己的 CLAUDE.md——在那个目录下工作遵守它的约定，验证命令也在该目录内运行。

- **唯一事实源是 `tools/mbti-test/`**；`public/mbti-test/` 由 `scripts/sync-mbti.mjs` 在 `predev`/`prebuild` 时自动同步，已 gitignore，不要手工编辑或提交
- 改动 `tools/mbti-test/*.html` 后：进入 `tools/mbti-test/` 跑它 CLAUDE.md 里的验证命令 → 回根目录 `npm run build` → commit + push
- 站内入口在 `src/pages/tools.astro`（仅在页脚提供弱链接入口，不在主导航展示）
- 另托管静态工具 `public/logistics-tools/`（同样通过 `/tools/` 访问）

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`): push to `master` → `npm ci && npm run build` → deploy `dist/` to GitHub Pages.
