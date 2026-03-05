import { notFound } from "next/navigation";
import Image from 'next/image';
import { MapPin, Star } from 'lucide-react';
import { Metadata } from 'next';

import { destinations } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const destination = destinations.find((d) => d.slug === params.slug);
  if (!destination) {
    return { title: "Destinasi Tidak Ditemukan" };
  }
  return {
    title: `${destination.name} - IndoJelajah`,
    description: destination.description,
  };
}

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

export default function DestinationDetailPage({ params }: Props) {
  const destination = destinations.find((d) => d.slug === params.slug);

  if (!destination) {
    notFound();
  }

  const heroImage = PlaceHolderImages.find(p => p.id === destination.imagePlaceholderId);
  const galleryImages = destination.galleryImageIds
    .map(id => PlaceHolderImages.find(p => p.id === id))
    .filter(Boolean);

  return (
    <main>
      <section className="relative w-full h-[60vh] min-h-[400px] p-0">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent z-10" />
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={destination.name}
            fill
            priority
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="relative z-20 h-full flex flex-col justify-end container mx-auto pb-12">
          <h1 className="text-4xl font-headline font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
            {destination.name}
          </h1>
          <div className="flex items-center text-lg text-muted-foreground mt-2">
            <MapPin className="h-5 w-5 mr-2" />
            <span>{destination.location}</span>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-headline text-3xl font-bold">Tentang {destination.name}</h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                {destination.description}
              </p>
            </div>
            <Separator />
            <div>
               <h3 className="font-headline text-2xl font-bold mb-6">Galeri Foto</h3>
              <Carousel className="w-full" opts={{ loop: true }}>
                <CarouselContent>
                  {galleryImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <Card className="overflow-hidden">
                        <div className="aspect-video relative">
                          {image && (
                            <Image
                              src={image.imageUrl}
                              alt={image.description}
                              fill
                              className="object-cover"
                              data-ai-hint={image.imageHint}
                            />
                          )}
                        </div>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="ml-16" />
                <CarouselNext className="mr-16" />
              </Carousel>
            </div>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-headline text-xl font-bold mb-4">Atraksi Populer</h3>
                <ul className="space-y-3">
                  {destination.popularAttractions.map((attraction) => (
                    <li key={attraction} className="flex items-center">
                      <Star className="h-5 w-5 mr-3 text-accent-foreground fill-accent" />
                      <span className="text-foreground">{attraction}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
