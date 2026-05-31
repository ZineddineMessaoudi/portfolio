'use server';

import { createContact } from '@/services/contactService';
import { ContactFormSchema } from '@/schemas/contact.schema';

export interface ContactActionState {
  success: boolean;
  message: string;
  errors?: Partial<Record<'name' | 'email' | 'subject' | 'message', string[]>>;
}

export async function submitContact(
  _prevState: ContactActionState | null,
  formData: FormData,
): Promise<ContactActionState> {
  const raw = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject') || undefined,
    message: formData.get('message'),
  };

  const parsed = ContactFormSchema.safeParse(raw);

  if (!parsed.success) {
    return {
      success: false,
      message: 'Veuillez corriger les erreurs ci-dessous.',
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await createContact(parsed.data);
    return { success: true, message: 'Message envoyé avec succès !' };
  } catch (err) {
    console.error('submitContact error:', err);
    return { success: false, message: "Une erreur s'est produite. Réessayez plus tard." };
  }
}
