'use client';

import { useState } from 'react';
import { useFirestore } from '@/firebase';
import { collection, writeBatch, serverTimestamp, doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { seedDestinations } from '@/lib/seed-data';
import { seedArticles } from '@/lib/seed-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SeedPage() {
  const [isLoading, setIsLoading] = useState(false);
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleSeedDatabase = async () => {
    if (!firestore) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firestore is not initialized.',
      });
      return;
    }

    setIsLoading(true);
    toast({
      title: 'Seeding Database...',
      description: 'This may take a moment.',
    });

    try {
      const batch = writeBatch(firestore);

      // Seed Destinations
      const destinationsCol = collection(firestore, 'destinations');
      seedDestinations.forEach((destination) => {
        const docRef = doc(destinationsCol); // Auto-generate ID
        batch.set(docRef, {
          ...destination,
          id: docRef.id,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      // Seed Articles
      const articlesCol = collection(firestore, 'published_articles');
      seedArticles.forEach((article) => {
        const docRef = doc(articlesCol); // Auto-generate ID
        batch.set(docRef, {
          ...article,
          id: docRef.id,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      await batch.commit();

      toast({
        title: 'Success!',
        description: 'Database has been seeded with sample data.',
      });
    } catch (error: any) {
      console.error('Error seeding database:', error);
      toast({
        variant: 'destructive',
        title: 'Seeding Failed',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="container mx-auto flex items-center justify-center min-h-screen pt-20">
       <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Database Seed Utility</CardTitle>
          <CardDescription>
            Click the button below to populate your Firestore database with initial sample data for destinations and articles. This will allow you to see the website with content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={handleSeedDatabase}
            disabled={isLoading || !firestore}
            className="w-full"
          >
            {isLoading ? 'Seeding...' : 'Seed Database'}
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
