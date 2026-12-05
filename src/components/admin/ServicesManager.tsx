"use client";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { errorText, request } from "./request";
import { PriceEditor } from "./PriceEditor";

export type ServiceRow = { id: number; title: string; description: string; price: number; category: string };

export function ServicesManager({ services }: { services: ServiceRow[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<ServiceRow | "new" | null>(null);
  const [error, setError] = useState("");

  // Выполняет запрос и перечитывает данные с сервера
  async function run(action: () => Promise<unknown>) {
    setError("");
    try {
      await action();
      router.refresh();
      return true;
    } catch (e) {
      setError(errorText(e));
      return false;
    }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const body = { ...values, price: Number(values.price) };
    const done = await run(() =>
      editing === "new" || !editing
        ? request("/api/admin/services", "POST", body)
        : request(`/api/admin/services/${editing.id}`, "PATCH", body),
    );
    if (done) setEditing(null);
  }

  const current = editing && editing !== "new" ? editing : undefined;

  return (
    <div className="space-y-4">
      <button className="btn" onClick={() => setEditing("new")}>+ Добавить услугу</button>
      {error && <p role="alert" className="text-red-600">{error}</p>}
      {editing && (
        <form key={current?.id ?? "new"} onSubmit={save} className="card grid gap-3 sm:grid-cols-2">
          <input className="input" name="title" placeholder="Название" defaultValue={current?.title} required />
          <input className="input" name="category" placeholder="Категория" defaultValue={current?.category} required />
          <textarea className="input sm:col-span-2" name="description" placeholder="Описание" defaultValue={current?.description} required />
          <input className="input" name="price" type="number" min={0} step={1} placeholder="Цена, ₽" defaultValue={current?.price} required />
          <div className="flex gap-2">
            <button className="btn">Сохранить</button>
            <button type="button" className="btn-ghost" onClick={() => setEditing(null)}>Отмена</button>
          </div>
        </form>
      )}
      {services.map((s) => (
        <div key={s.id} className="card flex flex-col gap-3 !p-4 md:flex-row md:items-center">
          <div className="flex-1">
            <p className="font-bold">{s.title} <span className="text-xs font-normal text-teal-700">{s.category}</span></p>
            <p className="text-sm text-slate-600">{s.description}</p>
          </div>
          <PriceEditor price={s.price} onSave={(price) => run(() => request(`/api/admin/services/${s.id}`, "PATCH", { price }))} />
          <div className="flex gap-3 text-sm font-semibold">
            <button className="text-teal-700" onClick={() => { setEditing(s); window.scrollTo({ top: 0 }); }}>Изменить</button>
            <button className="text-red-600" onClick={() => confirm(`Удалить «${s.title}»?`) && run(() => request(`/api/admin/services/${s.id}`, "DELETE"))}>Удалить</button>
          </div>
        </div>
      ))}
    </div>
  );
}
