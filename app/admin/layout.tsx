import { Navbar } from "@/shared/components/layout/navbar";
import { Sidebar } from "@/shared/components/layout/sidebar";

export const metadata = { title: "Studio · CampusNav" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="scrollbar-thin flex-1 overflow-y-auto p-6 md:p-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
