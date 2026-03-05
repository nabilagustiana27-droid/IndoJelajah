"use server";

import * as z from "zod";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

type ContactFormState = {
  success: boolean;
  message: string;
};

export async function handleContactForm(
  data: z.infer<typeof contactFormSchema>
): Promise<ContactFormState> {
  const parsed = contactFormSchema.safeParse(data);

  if (!parsed.success) {
    return {
      success: false,
      message: "Data tidak valid. Silakan periksa kembali isian Anda.",
    };
  }

  // In a real application, you would process the data here,
  // e.g., send an email, save to a database, etc.
  console.log("Contact form submitted:", parsed.data);

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    message: "Terima kasih! Pesan Anda telah berhasil dikirim.",
  };
}
