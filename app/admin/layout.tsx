import { Sidebar } from "@/shared/components/layout/sidebar";
import { AdminTopbar } from "@/shared/components/layout/admin-topbar";

export const metadata = { title: "Studio · CampusNav" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar />
        <main className="scrollbar-thin flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
