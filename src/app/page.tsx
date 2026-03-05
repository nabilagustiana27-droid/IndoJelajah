import Image from 'next/image';
import Link from 'next/link';
import { MapPin, ArrowRight, BookOpen } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DestinationCard } from '@/components/shared/DestinationCard';
import { ArticleCard } from '@/components/shared/ArticleCard';
import { destinations, articles } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');
const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

export default function Home() {
  const popularDestinations = destinations.slice(0, 3);
  const featuredArticles = articles.slice(0, 3);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="relative w-full h-[80vh] min-h-[500px] flex items-center justify-center text-center p-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              priority
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="relative z-20 container mx-auto px-4 md:px-6 space-y-6">
            <h1 className="text-4xl font-headline font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Temukan Pesona Indonesia
            </h1>
            <p className="max-w-[700px] mx-auto text-primary-foreground md:text-xl">
              Jelajahi keindahan alam, kekayaan budaya, dan cita rasa kuliner yang tak terlupakan di seluruh nusantara.
            </p>
            <div>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/destinations">
                  Mulai Menjelajah <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="destinations" className="bg-background">
          <div className="container mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Destinasi Populer</div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Surga Tersembunyi Indonesia</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Dari pantai eksotis hingga puncak gunung yang megah, temukan destinasi impian Anda.
              </p>
            </div>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
              {popularDestinations.map((destination) => (
                <DestinationCard key={destination.slug} destination={destination} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild variant="outline">
                <Link href="/destinations">
                  Lihat Semua Destinasi <MapPin className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="articles" className="bg-secondary/50">
          <div className="container mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm">Wawasan Perjalanan</div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Artikel & Tips Terbaru</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Dapatkan inspirasi dan informasi praktis untuk merencanakan petualangan Anda berikutnya.
              </p>
            </div>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
              {featuredArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
             <div className="text-center mt-12">
              <Button asChild>
                <Link href="/articles">
                  Baca Artikel Lainnya <BookOpen className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-background">
          <div className="container mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Galeri Visual</div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Indonesia dalam Lensa</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Potret-potret menakjubkan yang menangkap esensi keindahan alam dan budaya Indonesia.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
              {galleryImages.map((image, index) => (
                <div key={index} className="overflow-hidden rounded-lg shadow-lg aspect-w-1 aspect-h-1">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
