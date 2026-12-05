import { AccessForms } from "@/components/admin/AccessForms";
import { requireAdminPage } from "@/lib/auth";

export default async function AccessPage() {
  await requireAdminPage();
  return (
    <>
      <h1 className="h2 mb-6">Доступ</h1>
      <AccessForms />
    </>
  );
}
