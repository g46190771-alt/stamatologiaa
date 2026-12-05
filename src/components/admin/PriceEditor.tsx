"use client";
import { useState } from "react";

// Клик по цене открывает поле; Enter сохраняет, Esc отменяет
export function PriceEditor({ price, onSave }: { price: number; onSave: (price: number) => Promise<boolean> }) {
  const [draft, setDraft] = useState<string | null>(null);

  if (draft === null) {
    return (
      <button onClick={() => setDraft(String(price))} title="Изменить цену"
        className="rounded-xl bg-teal-50 px-4 py-2 text-lg font-extrabold hover:bg-teal-100">
        {price.toLocaleString("ru-RU")} ₽ ✎
      </button>
    );
  }

  return (
    <form
      className="flex gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        if (await onSave(Number(draft))) setDraft(null);
      }}
    >
      <input autoFocus type="number" min={0} step={1} required value={draft} aria-label="Новая цена"
        onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Escape" && setDraft(null)} className="input !w-32 !py-2" />
      <button className="btn !px-4 !py-2">OK</button>
    </form>
  );
}
