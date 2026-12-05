"use client";
import { useState } from "react";
import { BookButton } from "./Booking";

type Item = { id: number; title: string; description: string; price: number; category: string };

export function Services({ services }: { services: Item[] }) {
  const [category, setCategory] = useState("Все");
  const categories = ["Все", ...Array.from(new Set(services.map((s) => s.category)))];
  const visible = services.filter((s) => category === "Все" || s.category === category);

  return (
    <section id="services" className="bg-sky-50/60 py-16">
      <div className="container-x">
        <h2 className="h2">Услуги и цены</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${c === category ? "bg-teal-700 text-white" : "bg-white text-teal-800"}`}>
              {c}
            </button>
          ))}
        </div>
        {visible.length === 0 && <p className="mt-8 text-slate-600">Список услуг скоро появится.</p>}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => (
            <article key={s.id} className="card flex animate-rise flex-col transition hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">{s.category}</p>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{s.description}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-2xl font-extrabold">{s.price.toLocaleString("ru-RU")} ₽</span>
                <BookButton service={s.title} className="btn-ghost text-sm" />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">Цены не являются публичной офертой. Имеются противопоказания, необходима консультация специалиста.</p>
      </div>
    </section>
  );
}
