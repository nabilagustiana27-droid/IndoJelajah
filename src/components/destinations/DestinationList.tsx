'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { DestinationCard } from '@/components/shared/DestinationCard';
import { Destination } from '@/lib/definitions';
import { Skeleton } from '@/components/ui/skeleton';

export function DestinationList() {
  const firestore = useFirestore();

  const destinationsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // The backend.json says the collection is /destinations/{destinationId}
    return query(collection(firestore, 'destinations'), orderBy('name'));
  }, [firestore]);

  const { data: destinations, isLoading } = useCollection<Destination>(destinationsQuery);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
