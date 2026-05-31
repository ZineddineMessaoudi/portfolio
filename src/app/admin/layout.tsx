// Minimal wrapper for all /admin/* routes.
// No Header, no Footer — the authenticated sub-layout adds the sidebar.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-canvas text-fg">{children}</div>;
}
