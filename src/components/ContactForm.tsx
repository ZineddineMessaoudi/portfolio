'use client';

import { useEffect, useActionState, startTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ContactFormSchema, type ContactFormData } from '@/schemas/contact.schema';
import { submitContact, type ContactActionState } from '@/actions/contactActions';

function FieldError({ message }: { message: string }) {
  return (
    <p role="alert" className="mt-1 font-mono text-xs text-red-500 dark:text-red-400">
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, action, isPending] = useActionState<ContactActionState | null, FormData>(
    submitContact,
    null,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
  });

  useEffect(() => {
    if (state?.success) reset();
  }, [state, reset]);

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        formData.append(key, String(value));
      }
    });
    startTransition(() => action(formData));
  });

  const fieldClass =
    'w-full border-b border-stroke bg-transparent py-2.5 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none aria-invalid:border-red-500';
  const labelClass = 'text-label text-fg-muted mb-2 block';

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <div>
        <label htmlFor="contact-name" className={labelClass}>
          Nom <span aria-hidden="true" className="text-accent">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          placeholder="Votre nom complet"
          {...register('name')}
          className={fieldClass}
        />
        {errors.name && (
          <span id="contact-name-error">
            <FieldError message={errors.name.message!} />
          </span>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className={labelClass}>
          Email <span aria-hidden="true" className="text-accent">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          placeholder="vous@exemple.com"
          {...register('email')}
          className={fieldClass}
        />
        {errors.email && (
          <span id="contact-email-error">
            <FieldError message={errors.email.message!} />
          </span>
        )}
      </div>

      <div>
        <label htmlFor="contact-subject" className={labelClass}>
          Sujet
        </label>
        <input
          id="contact-subject"
          type="text"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          placeholder="Objet de votre message"
          {...register('subject')}
          className={fieldClass}
        />
        {errors.subject && (
          <span id="contact-subject-error">
            <FieldError message={errors.subject.message!} />
          </span>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message <span aria-hidden="true" className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Votre message…"
          {...register('message')}
          className={`${fieldClass} resize-y`}
        />
        {errors.message && (
          <span id="contact-message-error">
            <FieldError message={errors.message.message!} />
          </span>
        )}
      </div>

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-accent px-6 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? 'Envoi…' : 'Envoyer'}
        </button>
      </div>

      {state && (
        <div
          role={state.success ? 'status' : 'alert'}
          aria-live="polite"
          className={`font-mono text-sm ${
            state.success
              ? 'text-fg-muted'
              : 'text-red-500 dark:text-red-400'
          }`}
        >
          {state.success ? '✓ ' : '✗ '}{state.message}
        </div>
      )}
    </form>
  );
}
