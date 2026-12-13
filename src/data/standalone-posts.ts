import type { PostSourceType } from '../lib/posts';

// 独立文章（public/articles/<slug>/index.html）的元数据登记处。
// 首页、/blog 列表、RSS 均从此处合并，新增独立文章只需在此追加一条。
export interface StandalonePost {
  title: string;
  excerpt: string;
  date: Date;
  tags: string[];
  /** 站内绝对路径，如 /articles/android-pixel-density/ */
  url: string;
  /** 文章来源类型，默认 original（原创不显示角标） */
  sourceType?: PostSourceType;
}

export const standalonePosts: StandalonePost[] = [
  {
    title: 'Android Text 布局与 CJK Fallback：中文单行文字为什么会被「顶」高',
    excerpt: '从 fonts.xml 字体回退链、FontMetrics 五线谱到 BoringLayout 行盒度量：用 3 个交互实验拆解 Android 13+ 三星/Pixel 设备中文单行偏高与行高膨胀的底层原理，并附原生、Compose、Flutter 与 RN 适配方案。',
    date: new Date('2026-12-13'),
    tags: ['Android', 'Text 排版', 'CJK Fallback'],
    url: '/articles/android-cjk-fallback-line-height/',
  },
  {
    title: '黄仁勋，英伟达 CEO，1993–2026 — Stratechery 中译',
    excerpt: 'Stratechery 长文汉译：芯片管制、AI 泡沫与一个人的外骨骼——黄仁勋离场与英伟达护城河的崩解。',
    date: new Date('2026-11-21'),
    tags: ['英伟达', '黄仁勋', 'Stratechery', 'AI'],
    url: '/articles/jensen-huang/',
    sourceType: 'translation',
  },
  {
    title: '5 个词，重新搞懂 Android 像素密度',
    excerpt: 'px、ppi、dpi、dp、sp 一次讲透：4 个可交互实验，从「按钮失踪案」建立密度直觉。',
    date: new Date('2026-11-21'),
    tags: ['Android'],
    url: '/articles/android-pixel-density/',
  },
];
