/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'The Dallys',

  description: 'E-reader comparisons, reading guides and ebook deal round-ups from The Dallys.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://thedallys.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'E-Reader Reviews',
      slug: 'ereader-reviews',
      description: 'E-Reader Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Reading Guides',
      slug: 'reading-guides',
      description: 'Reading Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Ebook Deals & Subscriptions',
      slug: 'ebook-deals',
      description: 'Ebook Deals & Subscriptions articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Audiobook Reviews',
      slug: 'audiobook-reviews',
      description: 'Audiobook Reviews articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Reading Lists',
      slug: 'reading-lists',
      description: 'Reading Lists articles and buying advice',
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
