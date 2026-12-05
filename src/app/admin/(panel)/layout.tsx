import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdminPage } from "@/lib/auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdminPage();
  return (
    <div className="min-h-screen bg-sky-50/60">
      <AdminNav />
      <main className="container-x py-8">{children}</main>
    </div>
  );
}
