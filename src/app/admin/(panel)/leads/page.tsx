import { LeadsTable } from "@/components/admin/LeadsTable";
import { requireAdminPage } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function LeadsPage() {
  await requireAdminPage();
  const leads = await prisma.lead.findMany({ orderBy: { id: "desc" }, take: 200 });
  return (
    <>
      <h1 className="h2 mb-6">Заявки</h1>
      <LeadsTable
        leads={leads.map(({ createdAt, ...lead }) => ({
          ...lead,
          // Время клиники; поменяйте пояс при необходимости
          date: createdAt.toLocaleString("ru-RU", { timeZone: "Asia/Yekaterinburg" }),
        }))}
      />
    </>
  );
}
