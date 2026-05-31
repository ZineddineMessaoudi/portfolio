'use client';

import { useRef, useState } from 'react';

interface DeleteButtonProps {
  documentId: string;
  title: string;
  action: (formData: FormData) => Promise<void>;
}

export function DeleteButton({ documentId, title, action }: DeleteButtonProps) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  async function handleConfirm() {
    if (!formRef.current) return;
    setPending(true);
    try {
      const formData = new FormData(formRef.current);
      await action(formData);
      setOpen(false);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded px-2.5 py-1 text-xs text-fg-muted transition-colors hover:bg-red-500/10 hover:text-red-500 focus-visible:ring-2 focus-visible:ring-red-500"
        aria-label={`Supprimer ${title}`}
      >
        Supprimer
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Panel */}
          <div className="relative w-full max-w-sm rounded-lg border border-stroke bg-surface p-6 shadow-xl">
            <h2 id="delete-modal-title" className="mb-2 text-base font-semibold text-fg">
              Supprimer ce projet ?
            </h2>
            <p className="mb-6 text-sm text-fg-muted">
              <strong className="text-fg">&ldquo;{title}&rdquo;</strong> sera supprimé définitivement.
              Cette action est irréversible.
            </p>

            <form ref={formRef}>
              <input type="hidden" name="documentId" value={documentId} />
            </form>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={pending}
                className="rounded-md border border-stroke px-4 py-2 text-sm text-fg-muted transition-colors hover:border-accent hover:text-fg focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={pending}
                className="rounded-md bg-red-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50"
              >
                {pending ? 'Suppression…' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
