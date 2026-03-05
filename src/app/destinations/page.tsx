import { DestinationCard } from "@/components/shared/DestinationCard";
import { destinations } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export const metadata = {
  title: "Destinasi - IndoJelajah",
  description: "Jelajahi semua destinasi wisata menakjubkan yang ada di seluruh Indonesia.",
};

export default function DestinationsPage() {
  // Search functionality would be implemented here in a client component
  return (
    <div className="bg-background">
      <section className="pt-24 sm:pt-32">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-6xl">Semua Destinasi</h1>
          <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl">
            Temukan petualangan Anda berikutnya di salah satu dari banyak surga tersembunyi di Indonesia.
          </p>
          <div className="max-w-md mx-auto mt-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari destinasi... (cth: Bali)"
                className="w-full pl-10 h-12 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
