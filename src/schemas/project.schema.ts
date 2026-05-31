import { z } from 'zod';

export const ProjectFormSchema = z.object({
  title: z
    .string()
    .min(2, 'Le titre doit contenir au moins 2 caractères')
    .max(200, 'Titre trop long'),
  description: z.string().min(10, 'La description doit contenir au moins 10 caractères'),
  excerpt: z
    .string()
    .min(5, "L'extrait doit contenir au moins 5 caractères")
    .max(500, 'Extrait trop long'),
  technologies: z.string().max(500, 'Technologies trop longues').optional(),
  url: z
    .union([z.string().url('URL invalide'), z.literal('')])
    .optional(),
  year: z
    .number()
    .int()
    .min(2000, 'Année invalide (min 2000)')
    .max(2030, 'Année invalide (max 2030)')
    .optional(),
});

export type ProjectFormData = z.infer<typeof ProjectFormSchema>;
