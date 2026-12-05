import { requireAdminPage } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  await requireAdminPage();
  const [services, leads, newLeads, activity] = await Promise.all([
    prisma.service.count(),
    prisma.lead.count(),
    prisma.lead.count({ where: { status: "new" } }),
    prisma.activity.findMany({ orderBy: { id: "desc" }, take: 10 }),
  ]);

  return (
    <>
      <h1 className="h2">Дашборд</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[["Услуг", services], ["Заявок всего", leads], ["Новых заявок", newLeads]].map(([label, value]) => (
          <div key={label} className="card">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-4xl font-extrabold text-teal-800">{value}</p>
          </div>
        ))}
      </div>
      <div className="card mt-4">
        <h2 className="font-bold">Последние изменения</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {activity.length === 0 && <li>Пока изменений нет.</li>}
          {activity.map((a) => (
            <li key={a.id}>
              <span className="text-slate-500">{a.createdAt.toLocaleString("ru-RU", { timeZone: "Asia/Yekaterinburg" })}</span> — {a.message}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
