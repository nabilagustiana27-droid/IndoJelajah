import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Destination } from "@/lib/definitions";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const image = PlaceHolderImages.find(p => p.id === destination.imagePlaceholderId);

  return (
    <Link href={`/destinations/${destination.slug}`} className="group block">
      <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1">
        <div className="overflow-hidden aspect-[3/2] relative">
          {image && (
            <Image
              src={image.imageUrl}
              alt={destination.name}
              fill
              className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-headline font-bold text-foreground group-hover:text-primary transition-colors">{destination.name}</h3>
          <div className="flex items-center text-sm text-muted-foreground mt-1">
            <MapPin className="h-4 w-4 mr-1.5" />
            <span>{destination.location}</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
            {destination.description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
