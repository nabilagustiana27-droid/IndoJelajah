'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { ArticleCard } from '@/components/shared/ArticleCard';
import { Article } from '@/lib/definitions';
import { Skeleton } from '@/components/ui/skeleton';

export function FeaturedArticles() {
  const firestore = useFirestore();

  const articlesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'published_articles'), 
      orderBy('publishedDate', 'desc'), 
      limit(3)
    );
  }, [firestore]);

  const { data: articles, isLoading } = useCollection<Article>(articlesQuery);

  if (isLoading) {
    return (
      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="h-[200px] w-full rounded-lg" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-5 w-1/2" />
          </div>
        ))}
      </div>
    );
  }
  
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
