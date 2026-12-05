import { ServicesManager } from "@/components/admin/ServicesManager";
import { requireAdminPage } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function ServicesPage() {
  await requireAdminPage();
  const services = await prisma.service.findMany({ orderBy: [{ category: "asc" }, { id: "asc" }] });
  return (
    <>
      <h1 className="h2 mb-6">Услуги</h1>
      <ServicesManager services={services} />
    </>
  );
}
