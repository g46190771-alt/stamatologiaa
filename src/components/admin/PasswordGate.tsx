"use client";
import { useState, type FormEvent } from "react";
import { errorText, request } from "./request";

// Форма входа и форма принятия приглашения (если передан token)
export function PasswordGate({ token }: { token?: string }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password"));
    if (token && password !== form.get("repeat")) return setError("Пароли не совпадают");
    setBusy(true);
    setError("");
    try {
      if (token) await request("/api/admin/invite/accept", "POST", { token, password });
      else await request("/api/admin/login", "POST", { password });
      window.location.href = "/admin";
    } catch (e) {
      setError(errorText(e));
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-sky-50 px-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-3">
        <h1 className="text-2xl font-extrabold">{token ? "Задайте свой пароль" : "Вход"}</h1>
        <input className="input" type="password" name="password" required minLength={token ? 10 : 1}
          placeholder={token ? "Новый пароль (от 10 символов)" : "Пароль"} autoComplete={token ? "new-password" : "current-password"} />
        {token && <input className="input" type="password" name="repeat" required placeholder="Повторите пароль" autoComplete="new-password" />}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button className="btn w-full" disabled={busy}>{token ? "Принять доступ" : "Войти"}</button>
      </form>
    </main>
  );
}
