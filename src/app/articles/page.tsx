import { ArticleCard } from "@/components/shared/ArticleCard";
import { articles } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export const metadata = {
  title: "Artikel & Wawasan - IndoJelajah",
  description: "Dapatkan tips, panduan, dan cerita perjalanan terbaru untuk merencanakan petualangan Anda di Indonesia.",
};

export default function ArticlesPage() {
  return (
    <div className="bg-background">
      <section className="pt-24 sm:pt-32">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-6xl">Artikel & Wawasan</h1>
          <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl">
            Panduan, tips, dan cerita perjalanan untuk menginspirasi petualangan Anda di Indonesia.
          </p>
           <div className="max-w-md mx-auto mt-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari artikel..."
                className="w-full pl-10 h-12 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
