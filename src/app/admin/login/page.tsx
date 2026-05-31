'use client';

import { useState, useTransition, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const LoginSchema = z.object({
  username: z.string().min(1, "Identifiant requis"),
  password: z.string().min(1, "Mot de passe requis"),
});

type LoginData = z.infer<typeof LoginSchema>;

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get('from') ?? '/admin';
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginData>({ resolver: zodResolver(LoginSchema) });

  const onSubmit = handleSubmit((data) => {
    setServerError(null);
    startTransition(async () => {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push(from);
        router.refresh();
      } else {
        const json = (await res.json()) as { error?: string };
        setServerError(json.error ?? 'Identifiants invalides');
      }
    });
  });

  return (
    <main className="flex min-h-dvh items-center justify-center bg-canvas px-6">
      <div className="w-full max-w-sm">
        <header className="mb-8 text-center">
          <p className="font-mono text-xs text-accent">~/admin</p>
          <h1 className="mt-1 text-2xl font-bold text-fg">Connexion admin</h1>
        </header>

        <form
          onSubmit={onSubmit}
          noValidate
          className="flex flex-col gap-4 rounded-lg border border-stroke bg-surface p-6"
        >
          <div>
            <label htmlFor="login-username" className="mb-1.5 block text-sm font-medium text-fg">
              Identifiant
            </label>
            <input
              id="login-username"
              type="text"
              autoComplete="username"
              aria-required="true"
              aria-invalid={!!errors.username}
              aria-describedby={errors.username ? 'login-username-error' : undefined}
              {...register('username')}
              className="w-full rounded-md border border-stroke bg-canvas px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent aria-invalid:border-red-500"
            />
            {errors.username && (
              <p id="login-username-error" role="alert" className="mt-1 text-xs text-red-500">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-fg">
              Mot de passe
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              aria-required="true"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? 'login-password-error' : undefined}
              {...register('password')}
              className="w-full rounded-md border border-stroke bg-canvas px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent aria-invalid:border-red-500"
            />
            {errors.password && (
              <p id="login-password-error" role="alert" className="mt-1 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {serverError && (
            <div role="alert" className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-500">
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent-dim focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60"
          >
            {isPending ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
