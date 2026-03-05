import Image from "next/image";
import { Mountain, Users, Heart } from "lucide-react";

export const metadata = {
  title: "Tentang Kami - IndoJelajah",
  description: "Kenali lebih jauh tentang misi, visi, dan tim di balik IndoJelajah.",
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <section className="w-full py-12 md:py-24 lg:py-32 pt-24 sm:pt-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Tentang IndoJelajah</div>
                <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Membuka Jendela Keajaiban Indonesia
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  IndoJelajah lahir dari kecintaan kami terhadap kekayaan alam, budaya, dan keragaman Indonesia. Misi kami adalah menjadi portal pariwisata terdepan yang menginspirasi dan mempermudah setiap orang untuk menjelajahi pesona nusantara.
                </p>
              </div>
            </div>
            <Image
              alt="Hero"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
              height="550"
              src="https://picsum.photos/seed/abouthero/550/550"
              width="550"
              data-ai-hint="team smiling"
            />
          </div>
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Misi Kami</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Kami percaya bahwa perjalanan adalah tentang pengalaman. Kami berkomitmen untuk menyediakan informasi yang akurat, inspirasi visual yang memukau, dan platform yang mudah digunakan bagi para pelancong.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="bg-background p-4 rounded-full">
                <Mountain className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Menginspirasi Petualangan</h3>
              <p className="text-muted-foreground text-sm">Menampilkan destinasi-destinasi terbaik Indonesia untuk membangkitkan jiwa petualang Anda.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
               <div className="bg-background p-4 rounded-full">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Menghubungkan Komunitas</h3>
              <p className="text-muted-foreground text-sm">Membangun komunitas pelancong yang saling berbagi cerita dan tips perjalanan.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
               <div className="bg-background p-4 rounded-full">
                <Heart className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-headline">Mempromosikan Pariwisata</h3>
              <p className="text-muted-foreground text-sm">Turut serta dalam memajukan pariwisata berkelanjutan yang menghargai alam dan budaya lokal.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
