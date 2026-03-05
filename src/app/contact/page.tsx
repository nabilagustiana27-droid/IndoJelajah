import { ContactForm } from "@/components/contact/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata = {
  title: "Kontak Kami - IndoJelajah",
  description: "Hubungi kami untuk pertanyaan, kerja sama, atau masukan.",
};

export default function ContactPage() {
  return (
    <div className="bg-background pt-20">
      <section className="py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Hubungi Kami</div>
              <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
                Kami Siap Membantu
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Punya pertanyaan, saran, atau ingin bekerja sama? Jangan ragu untuk menghubungi tim kami. Kami akan merespons sesegera mungkin.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="h-6 w-6 text-primary" />
                  <a href="mailto:info@indojelajah.com" className="text-lg hover:text-primary">info@indojelajah.com</a>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-6 w-6 text-primary" />
                  <span className="text-lg">+62 21 1234 5678</span>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1" />
                  <span className="text-lg">Jalan Sudirman No. 123, Jakarta, Indonesia</span>
                </div>
              </div>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
