import { getCollection } from 'astro:content';
import { standalonePosts } from '../data/standalone-posts';

export type PostSourceType = 'original' | 'translation' | 'repost';

export interface PostSummary {
  title: string;
  excerpt: string;
  date: Date;
  tags: string[];
  url: string;
  isStandalone: boolean;
  sourceType: PostSourceType;
}

export interface SourceBadgeMeta {
  label: string;
  prefix: string;
  className: string;
}

export function getSourceBadgeMeta(sourceType?: PostSourceType): SourceBadgeMeta | null {
  if (sourceType === 'translation') {
    return {
      label: '翻译',
      prefix: '本文翻译自',
      className: 'bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]',
    };
  }
  if (sourceType === 'repost') {
    return {
      label: '转载',
      prefix: '本文转载自',
      className: 'bg-bg-subtle text-text-muted border-[#d4d4d8]',
    };
  }
  return null;
}

export async function getAllPosts(): Promise<PostSummary[]> {
  const markdownPosts: PostSummary[] = (await getCollection('blog')).map((post) => ({
    title: post.data.title,
    excerpt: post.data.excerpt,
    date: post.data.date,
    tags: post.data.tags,
    url: `/blog/${post.id}/`,
    isStandalone: false,
    sourceType: post.data.sourceType,
  }));

  const htmlPosts: PostSummary[] = standalonePosts.map((post) => ({
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    tags: post.tags,
    url: post.url,
    isStandalone: true,
    sourceType: post.sourceType ?? 'original',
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
