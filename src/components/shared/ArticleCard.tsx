import Link from "next/link";
import Image from "next/image";
import { Calendar, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@/lib/definitions";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const image = PlaceHolderImages.find(p => p.id === article.imagePlaceholderId);

  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 h-full flex flex-col">
        <div className="overflow-hidden aspect-[3/2] relative">
          {image && (
            <Image
              src={image.imageUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <CardContent className="p-4 flex-grow flex flex-col">
          <div className="flex-grow">
            <h3 className="text-lg font-headline font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">{article.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
              {article.excerpt}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex items-center text-xs text-muted-foreground">
              <div className="flex items-center mr-4">
                <User className="h-3 w-3 mr-1.5" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-3 w-3 mr-1.5" />
                <span>{article.publishedDate}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
