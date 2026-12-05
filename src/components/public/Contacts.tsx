import type { Content } from "@/lib/content-fields";
import { LeadForm } from "./LeadForm";

export function Contacts({ content }: { content: Content }) {
  const point = `${Number(content.mapLon) || 0},${Number(content.mapLat) || 0}`;
  return (
    <section id="contacts" className="container-x grid gap-8 py-16 lg:grid-cols-2">
      <div>
        <h2 className="h2">Контакты</h2>
        <ul className="mt-5 space-y-2">
          <li>📞 <a href={`tel:${content.phone.replace(/[^+\d]/g, "")}`} className="font-bold">{content.phone}</a></li>
          <li>✉️ <a href={`mailto:${content.email}`}>{content.email}</a></li>
          <li>📍 {content.address}</li>
          <li>🕘 {content.hours}</li>
        </ul>
        <iframe title="Клиника на карте" loading="lazy" className="mt-6 h-80 w-full rounded-3xl border-0 shadow-soft"
          src={`https://yandex.ru/map-widget/v1/?ll=${point}&z=16&pt=${point},pm2gnm`} />
      </div>
      <div className="card self-start">
        <h3 className="mb-4 text-2xl font-bold">Записаться на приём</h3>
        <LeadForm />
      </div>
    </section>
  );
}
