"use client";
import { useState, type FormEvent } from "react";
import { CONTENT_FIELDS, type Content } from "@/lib/content-fields";
import { errorText, request } from "./request";

export function ContentForm({ content }: { content: Content }) {
  const [message, setMessage] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await request("/api/admin/content", "PUT", Object.fromEntries(new FormData(event.currentTarget)));
      setMessage("Сохранено ✓");
    } catch (e) {
      setMessage(errorText(e));
    }
  }

  return (
    <form onSubmit={save} onChange={() => setMessage("")} className="card space-y-4">
      {CONTENT_FIELDS.map(([key, label]) => (
        <label key={key} className="block">
          <span className="text-sm font-semibold">{label}</span>
          <textarea className="input mt-1" name={key} maxLength={1000} defaultValue={content[key]}
            rows={key.endsWith("Text") || key === "heroSubtitle" ? 3 : 1} />
        </label>
      ))}
      <button className="btn">Сохранить</button>
      <p role="status">{message}</p>
    </form>
  );
}
