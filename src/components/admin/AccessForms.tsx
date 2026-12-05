"use client";
import { useState, type FormEvent } from "react";
import { errorText, request } from "./request";

export function AccessForms() {
  const [passwordMessage, setPasswordMessage] = useState("");
  const [inviteMessage, setInviteMessage] = useState("");
  const [link, setLink] = useState("");

  async function changePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("newPassword") !== data.get("repeat")) return setPasswordMessage("Пароли не совпадают");
    try {
      await request("/api/admin/password", "POST", { oldPassword: data.get("oldPassword"), newPassword: data.get("newPassword") });
      form.reset();
      setLink("");
      setPasswordMessage("Пароль изменён. Другие устройства разлогинены.");
    } catch (e) {
      setPasswordMessage(errorText(e));
    }
  }

  async function createInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setInviteMessage("");
    setLink("");
    try {
      const result = await request<{ path: string; expiresAt: string }>("/api/admin/invite", "POST", {
        password: data.get("password"),
        hours: Number(data.get("hours")),
      });
      setLink(window.location.origin + result.path);
      setInviteMessage(`Действует до ${new Date(result.expiresAt).toLocaleString("ru-RU")}, один раз.`);
    } catch (e) {
      setInviteMessage(errorText(e));
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <form onSubmit={changePassword} className="card space-y-3">
        <h2 className="text-xl font-bold">Смена пароля</h2>
        <input className="input" type="password" name="oldPassword" placeholder="Старый пароль" required />
        <input className="input" type="password" name="newPassword" placeholder="Новый (от 10 символов)" minLength={10} required />
        <input className="input" type="password" name="repeat" placeholder="Повторите новый" required />
        <button className="btn">Изменить</button>
        <p role="status" className="text-sm">{passwordMessage}</p>
      </form>
      <form onSubmit={createInvite} className="card space-y-3">
        <h2 className="text-xl font-bold">Передать админку</h2>
        <p className="text-sm text-slate-600">Когда новый владелец задаст пароль, ваш пароль и сессии перестанут действовать.</p>
        <input className="input" type="password" name="password" placeholder="Ваш текущий пароль" required />
        <select className="input" name="hours" defaultValue="24" aria-label="Срок действия">
          <option value="1">1 час</option>
          <option value="24">24 часа</option>
          <option value="72">3 дня</option>
          <option value="168">7 дней</option>
        </select>
        <button className="btn">Создать ссылку</button>
        {link && <input className="input text-sm" readOnly value={link} aria-label="Ссылка" onFocus={(e) => e.target.select()} />}
        <p role="status" className="text-sm">{inviteMessage}</p>
      </form>
    </div>
  );
}
