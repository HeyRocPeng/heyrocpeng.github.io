# PENG Blog

个人技术博客，基于 Astro 6 + Tailwind CSS 4 构建，通过 GitHub Actions 自动部署至 GitHub Pages（`https://heyrocpeng.github.io`）。

## 本地开发

需要 Node.js >= 22.12.0。

```bash
npm install
npm run dev       # 本地开发服务（localhost:4321）
npm run build     # 生产构建，输出至 dist/
npm run preview   # 本地预览生产构建结果
```

## 目录结构

```text
src/
├── components/    # Navbar、Hero、Footer、PostRow
├── content/blog/  # Markdown 博客文章
├── data/          # 独立 HTML 文章元数据（standalone-posts.ts）
├── layouts/       # BaseLayout、BlogPost
├── lib/           # 文章合并、排序与日期工具（posts.ts）
├── pages/         # 站点路由（/、/blog、/projects、/ai-hubreader、/about、/tools、/404、/rss.xml）
└── styles/        # global.css（Tailwind CSS 4 与瑞士极简网格主题变量）
public/
├── articles/      # 独立交互式单文件 HTML 文章
├── img/           # 文章静态图片
└── logistics-tools/ # 临时托管的静态小工具
tools/
└── mbti-test/     # 独立维护的性格测试工具（构建前自动同步至 public/mbti-test/）
```

详细维护约定见 [AGENTS.md](./AGENTS.md)。
