/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'The Dallys',

  description: 'E-reader comparisons, reading guides and ebook deal round-ups from The Dallys.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://thedallys.co.uk',

  contactEmail: 'info@thedallys.co.uk',

  categories: [
    {
      id: 'category-1',
      name: 'E-Reader Reviews',
      slug: 'ereader-reviews',
      description: 'E-readers reviewed by people who read a lot',
    },
    {
      id: 'category-2',
      name: 'Best Reader Picks',
      slug: 'best-ereader-picks',
      description: 'Top e-readers by reading style and budget',
    },
    {
      id: 'category-3',
      name: 'Book Comparisons',
      slug: 'book-comparisons',
      description: 'Formats and editions compared',
    },
    {
      id: 'category-4',
      name: 'Reading Guides',
      slug: 'reading-guides',
      description: 'Getting more from every page',
    },
    {
      id: 'category-5',
      name: 'Audiobook Reviews',
      slug: 'audiobook-reviews',
      description: 'Audiobook services and players reviewed',
    },
  ],
};

/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
