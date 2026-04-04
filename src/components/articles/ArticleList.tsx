'use client';

import { ArticleCard } from '@/components/shared/ArticleCard';
import { Article } from '@/lib/definitions';
import { seedArticles } from '@/lib/seed-data';

export function ArticleList() {
  const articles: Article[] = seedArticles.map(a => ({...a, id: a.slug}));

  if (!articles || articles.length === 0) {
      return <p>No articles found.</p>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
