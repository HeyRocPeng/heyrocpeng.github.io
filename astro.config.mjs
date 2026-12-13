// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import { standalonePosts } from './src/data/standalone-posts.ts';

const SITE = 'https://heyrocpeng.github.io';

/** Wrap markdown <table> in a horizontally scrollable container for mobile. */
function rehypeWrapTable() {
  /** @param {any} node */
  function visit(node) {
    if (!node || !Array.isArray(node.children)) return;
    for (let i = 0; i < node.children.length; i++) {
      const child = node.children[i];
      if (child && child.type === 'element' && child.tagName === 'table') {
        node.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: { className: ['table-wrap'] },
          children: [child],
        };
      } else {
        visit(child);
      }
    }
  }
  /** @param {any} tree */
  return (tree) => visit(tree);
}

// https://astro.build/config
export default defineConfig({
  site: SITE,
  integrations: [
    sitemap({
      customPages: standalonePosts.map((post) => new URL(post.url, SITE).toString()),
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeSlug, rehypeWrapTable],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
