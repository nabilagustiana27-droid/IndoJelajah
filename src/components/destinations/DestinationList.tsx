'use client';

import { DestinationCard } from '@/components/shared/DestinationCard';
import { Destination } from '@/lib/definitions';
import { seedDestinations } from '@/lib/seed-data';

export function DestinationList() {
  const destinations: Destination[] = seedDestinations.map(d => ({...d, id: d.slug}));

  if (!destinations || destinations.length === 0) {
      return <p>No destinations found.</p>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {destinations.map((dest) => (
        <DestinationCard key={dest.id} destination={dest} />
      ))}
    </div>
  );
}
