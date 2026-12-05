"use client";
import { useState, type FormEvent } from "react";
import { useBooking } from "./Booking";

export function LeadForm({ defaultService = "" }: { defaultService?: string }) {
  const { services } = useBooking();
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(form), consent: form.get("consent") === "on" }),
      });
      if (response.ok) return setState("sent");
      setError((await response.json()).error ?? "Не удалось отправить");
    } catch {
      setError("Нет связи с сервером. Позвоните нам по телефону.");
    }
    setState("idle");
  }

  if (state === "sent") {
    return <p role="status" className="rounded-2xl bg-teal-50 p-5 font-semibold text-teal-800">Спасибо! Мы перезвоним, чтобы подтвердить время.</p>;
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input className="input" name="name" placeholder="Ваше имя" aria-label="Ваше имя" required minLength={2} maxLength={80} />
      <input className="input" name="phone" type="tel" placeholder="Телефон" aria-label="Телефон" required maxLength={30} />
      <select className="input" name="service" aria-label="Услуга" defaultValue={defaultService}>
        <option value="">Услуга не выбрана</option>
        {services.map((title, i) => <option key={i} value={title}>{title}</option>)}
      </select>
      <textarea className="input" name="comment" rows={3} maxLength={1000} placeholder="Комментарий (необязательно)" aria-label="Комментарий" />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="flex gap-2 text-sm text-slate-600">
        <input type="checkbox" name="consent" required />
        <span>Согласен на <a href="/privacy" target="_blank" className="underline">обработку персональных данных</a></span>
      </label>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button className="btn w-full" disabled={state === "sending"}>{state === "sending" ? "Отправляем…" : "Отправить заявку"}</button>
    </form>
  );
}
