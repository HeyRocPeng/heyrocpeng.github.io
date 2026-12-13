import { getCollection } from 'astro:content';
import { standalonePosts } from '../data/standalone-posts';

export interface PostSummary {
  title: string;
  excerpt: string;
  date: Date;
  tags: string[];
  url: string;
  isStandalone: boolean;
}

export async function getAllPosts(): Promise<PostSummary[]> {
  const markdownPosts: PostSummary[] = (await getCollection('blog')).map((post) => ({
    title: post.data.title,
    excerpt: post.data.excerpt,
    date: post.data.date,
    tags: post.data.tags,
    url: `/blog/${post.id}/`,
    isStandalone: false,
  }));

  const htmlPosts: PostSummary[] = standalonePosts.map((post) => ({
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    tags: post.tags,
    url: post.url,
    isStandalone: true,
  }));

  return [...markdownPosts, ...htmlPosts].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

export function formatPostMonth(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${year}.${month}`;
}

export function formatPostDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
