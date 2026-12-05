"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { errorText, request } from "./request";

type LeadRow = { id: number; name: string; phone: string; service: string | null; comment: string | null; status: string; date: string };

export function LeadsTable({ leads }: { leads: LeadRow[] }) {
  const router = useRouter();
  const [error, setError] = useState("");

  async function run(id: number, method: "PATCH" | "DELETE", body?: unknown) {
    setError("");
    try {
      await request(`/api/admin/leads/${id}`, method, body);
      router.refresh();
    } catch (e) {
      setError(errorText(e));
    }
  }

  if (!leads.length) return <p>Заявок пока нет.</p>;

  return (
    <div className="space-y-3">
      {error && <p role="alert" className="text-red-600">{error}</p>}
      {leads.map((lead) => (
        <div key={lead.id} className="card flex flex-col gap-3 !p-4 md:flex-row md:items-center">
          <div className="min-w-0 flex-1 break-words">
            <p className="font-bold">{lead.name} · <a href={`tel:${lead.phone.replace(/[^+\d]/g, "")}`} className="text-teal-700">{lead.phone}</a></p>
            <p className="text-sm text-slate-600">{lead.date} · {lead.service ?? "услуга не выбрана"}</p>
            {lead.comment && <p className="mt-1 text-sm">{lead.comment}</p>}
          </div>
          <select className="input md:!w-40" value={lead.status} aria-label="Статус" onChange={(e) => run(lead.id, "PATCH", { status: e.target.value })}>
            <option value="new">Новая</option>
            <option value="in_progress">В работе</option>
            <option value="done">Завершена</option>
          </select>
          <button className="text-sm font-semibold text-red-600" onClick={() => confirm("Удалить заявку?") && run(lead.id, "DELETE")}>Удалить</button>
        </div>
      ))}
    </div>
  );
}
