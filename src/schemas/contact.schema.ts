import { z } from 'zod';

export const ContactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Le nom doit contenir au moins 2 caractères')
    .max(100, 'Nom trop long'),
  email: z.string().email('Adresse email invalide'),
  subject: z
    .union([
      z.literal(''),
      z
        .string()
        .min(3, 'Le sujet doit contenir au moins 3 caractères')
        .max(200, 'Sujet trop long'),
    ])
    .optional(),
  message: z
    .string()
    .min(10, 'Le message doit contenir au moins 10 caractères')
    .max(2000, 'Message trop long'),
});

export type ContactFormData = z.infer<typeof ContactFormSchema>;
