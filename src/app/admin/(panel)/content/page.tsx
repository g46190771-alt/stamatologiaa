import { ContentForm } from "@/components/admin/ContentForm";
import { requireAdminPage } from "@/lib/auth";
import { getContent } from "@/lib/content";

export default async function ContentPage() {
  await requireAdminPage();
  return (
    <>
      <h1 className="h2 mb-6">Тексты и контакты</h1>
      <ContentForm content={await getContent()} />
    </>
  );
}
