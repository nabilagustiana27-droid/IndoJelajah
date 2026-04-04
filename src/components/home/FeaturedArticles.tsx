'use client';

import { ArticleCard } from '@/components/shared/ArticleCard';
import { Article } from '@/lib/definitions';
import { seedArticles } from '@/lib/seed-data';

export function FeaturedArticles() {
  const articles: Article[] = seedArticles
    .slice(0, 3)
    .map(a => ({...a, id: a.slug}));

  if (!articles || articles.length === 0) {
      return <div className="pt-12"><p>No featured articles found.</p></div>
  }

  return (
    <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
