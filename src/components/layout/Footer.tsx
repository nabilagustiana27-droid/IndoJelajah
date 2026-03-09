import Link from "next/link";
import { Facebook, Twitter, Instagram } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2" aria-label="IndoJelajah Home">
              <Logo className="h-8 w-auto text-primary" />
              <span className="font-headline text-2xl font-bold">IndoJelajah</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Menjelajahi keindahan, budaya, dan cita rasa Indonesia.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline font-semibold">Navigasi Cepat</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/destinations" className="hover:text-primary transition-colors">Destinasi</Link></li>
              <li><Link href="/articles" className="hover:text-primary transition-colors">Artikel</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">Tentang Kami</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Kontak</Link></li>
              <li><Link href="/admin/seed" className="hover:text-primary transition-colors text-accent-foreground/80">Seed Database</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline font-semibold">Destinasi Populer</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/destinations/bali" className="hover:text-primary transition-colors">Bali</Link></li>
              <li><Link href="/destinations/raja-ampat" className="hover:text-primary transition-colors">Raja Ampat</Link></li>
              <li><Link href="/destinations/labuan-bajo" className="hover:text-primary transition-colors">Labuan Bajo</Link></li>
              <li><Link href="/destinations/yogyakarta" className="hover:text-primary transition-colors">Yogyakarta</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline font-semibold">Ikuti Kami</h4>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} IndoJelajah. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
}
