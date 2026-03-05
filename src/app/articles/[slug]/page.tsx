'use client';

import Image from 'next/image';
import { Calendar, User, Tag } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, limit } from 'firebase/firestore';
import { Article } from '@/lib/definitions';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from '@/components/ui/skeleton';

type Props = {
  params: { slug: string };
};

export default function ArticleDetailPage({ params }: Props) {
  const firestore = useFirestore();
  
  const articleQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'published_articles'), where('slug', '==', params.slug), limit(1));
  }, [firestore, params.slug]);

  const { data, isLoading } = useCollection<Article>(articleQuery);
  const article = data?.[0];
  const heroImage = article ? PlaceHolderImages.find(p => p.id === article.imagePlaceholderId) : null;

  if (isLoading) {
    return (
        <main className="bg-background pt-20">
            <section className="pt-12 pb-6">
                <div className="container mx-auto max-w-4xl px-4 md:px-6 space-y-4">
                    <Skeleton className="h-10 w-3/4 mx-auto" />
                    <div className="flex justify-center space-x-6">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-5 w-24" />
                    </div>
                </div>
            </section>
            <div className="container mx-auto max-w-5xl px-4 md:px-6 my-8">
                <Skeleton className="aspect-video w-full" />
            </div>
            <section className="pb-16 lg:pb-24">
                <div className="container mx-auto max-w-3xl px-4 md:px-6 space-y-4">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-6 w-5/6" />
                </div>
            </section>
        </main>
    )
  }

  if (!article) {
    return <div className="pt-32 text-center"><h1>Article not found</h1></div>;
  }

  return (
    <main className="bg-background pt-20">
      <section className="pt-12 pb-6">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <div className="space-y-4 text-center">
            <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {article.title}
            </h1>
            <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center">
                <User className="mr-1.5 h-4 w-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="mr-1.5 h-4 w-4" />
                <span>{article.publishedDate}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {heroImage && (
        <div className="container mx-auto max-w-5xl px-4 md:px-6 my-8">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={heroImage.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
            />
          </div>
        </div>
      )}

      <section className="pb-16 lg:pb-24">
        <div className="container mx-auto max-w-3xl px-4 md:px-6">
          <article className="prose prose-lg dark:prose-invert max-w-none prose-p:text-muted-foreground prose-headings:font-headline prose-headings:text-foreground">
            <p className="lead text-xl text-foreground !leading-relaxed">{article.excerpt}</p>
            <p>{article.content}</p>
          </article>

          <div className="mt-12 flex items-center space-x-2">
            <Tag className="h-5 w-5 text-muted-foreground" />
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
