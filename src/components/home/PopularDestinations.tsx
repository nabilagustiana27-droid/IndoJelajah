'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { DestinationCard } from '@/components/shared/DestinationCard';
import { Destination } from '@/lib/definitions';
import { Skeleton } from '@/components/ui/skeleton';

export function PopularDestinations() {
  const firestore = useFirestore();

  const destinationsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'destinations'),
      where('isFeatured', '==', true),
      limit(3)
    );
  }, [firestore]);

  const { data: destinations, isLoading } = useCollection<Destination>(destinationsQuery);

  if (isLoading) {
    return (
      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="h-[266px] w-full rounded-lg" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-12 w-full" />
          </div>
        ))}
      </div>
    );
  }
  
  if (!destinations || destinations.length === 0) {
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
