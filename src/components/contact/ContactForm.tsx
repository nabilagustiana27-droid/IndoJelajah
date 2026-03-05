"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';


import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, { message: "Nama harus memiliki setidaknya 2 karakter." }),
  email: z.string().email({ message: "Harap masukkan alamat email yang valid." }),
  message: z.string().min(10, { message: "Pesan harus memiliki setidaknya 10 karakter." }),
});

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const firestore = useFirestore();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!firestore) {
      toast({
        variant: "destructive",
        title: "Gagal Mengirim Pesan",
        description: "Database tidak tersedia.",
      });
      return;
    }

    setIsSubmitting(true);
    
    const submissionsCollection = collection(firestore, 'contact_submissions');
    
    addDocumentNonBlocking(submissionsCollection, {
        ...values,
        submittedAt: serverTimestamp(),
        isRead: false,
    }).then((docRef) => {
      if (docRef) { // It will be undefined if there was an error
          toast({
              title: "Pesan Terkirim!",
              description: "Terima kasih! Pesan Anda telah berhasil dikirim.",
          });
          form.reset();
      } else {
          // Error already handled by the global emitter, maybe show a generic toast.
          toast({
              variant: "destructive",
              title: "Gagal Mengirim Pesan",
              description: "Terjadi kesalahan. Silakan coba lagi.",
            });
      }
    }).finally(() => {
        setIsSubmitting(false);
    });
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Kirim Pesan</CardTitle>
        <CardDescription>Isi formulir di bawah ini dan kami akan segera menghubungi Anda.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Lengkap</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="anda@contoh.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pesan Anda</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tulis pesan Anda di sini..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={!firestore || isSubmitting}>
              {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
