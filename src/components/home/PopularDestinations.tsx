'use client';

import { DestinationCard } from '@/components/shared/DestinationCard';
import type { Destination } from '@/lib/definitions';
import { seedDestinations } from '@/lib/seed-data';

export function PopularDestinations() {
  const destinations: Destination[] = seedDestinations
    .filter(d => d.isFeatured)
    .slice(0, 3)
    .map(d => ({ ...d, id: d.slug })); 

  if (destinations.length === 0) {
      return <div className="pt-12"><p>No featured destinations found.</p></div>
  }

  return (
    <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
      {destinations.map((destination) => (
        <DestinationCard key={destination.id} destination={destination} />
      ))}
    </div>
  );
}
