import { AdminNav } from '@/components/admin/AdminNav';

export default function AdminAuthenticatedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <aside className="hidden w-56 shrink-0 border-r border-stroke bg-surface lg:flex lg:flex-col">
        <AdminNav />
      </aside>
      <div className="flex flex-1 flex-col overflow-auto">
        {children}
      </div>
    </div>
  );
}
