'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { ArticleCard } from '@/components/shared/ArticleCard';
import { Article } from '@/lib/definitions';
import { Skeleton } from '@/components/ui/skeleton';

export function ArticleList() {
  const firestore = useFirestore();

  const articlesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // The backend.json says the collection is /published_articles/{articleId}
    return query(collection(firestore, 'published_articles'), orderBy('publishedDate', 'desc'));
  }, [firestore]);

  const { data: articles, isLoading } = useCollection<Article>(articlesQuery);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
