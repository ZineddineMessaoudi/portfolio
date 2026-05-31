'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useRef, useTransition, useState, Suspense } from 'react';

const MIN_CHARS = 3;
const DEBOUNCE_MS = 400;

function FilterBarInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [inputValue, setInputValue] = useState(searchParams.get('q') ?? '');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pushSearch = useCallback(
    (value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set('q', value);
      } else {
        params.delete('q');
      }
      startTransition(() => {
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [router, pathname, searchParams],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setInputValue(value);

      if (timerRef.current) clearTimeout(timerRef.current);

      if (!value) {
        pushSearch('');
        return;
      }

      if (value.length < MIN_CHARS) return;

      timerRef.current = setTimeout(() => pushSearch(value), DEBOUNCE_MS);
    },
    [pushSearch],
  );

  const hint =
    inputValue.length > 0 && inputValue.length < MIN_CHARS
      ? `Encore ${MIN_CHARS - inputValue.length} caractère${MIN_CHARS - inputValue.length > 1 ? 's' : ''}…`
      : null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div className="relative w-full max-w-xs">
          <label htmlFor="projects-search" className="sr-only">
            Rechercher un projet (minimum {MIN_CHARS} caractères)
          </label>
          <input
            id="projects-search"
            type="search"
            value={inputValue}
            onChange={handleChange}
            placeholder="Titre, technologie…"
            aria-label={`Rechercher un projet — minimum ${MIN_CHARS} caractères`}
            aria-describedby={hint ? 'search-hint' : undefined}
            className="w-full border-b border-stroke bg-transparent py-2 pl-6 pr-3 font-mono text-sm text-fg placeholder:text-fg-muted transition-colors focus:border-accent focus:outline-none"
          />
          <svg
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-fg-muted"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>

        {isPending && (
          <span role="status" aria-live="polite" className="shrink-0 font-mono text-xs text-fg-muted">
            …
          </span>
        )}
      </div>

      {hint && (
        <p id="search-hint" aria-live="polite" className="mt-1 font-mono text-xs text-fg-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

export function ProjectsFilterBar() {
  return (
    <Suspense>
      <FilterBarInner />
    </Suspense>
  );
}
