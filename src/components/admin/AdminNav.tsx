"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { request } from "./request";

const LINKS = [["/admin", "Дашборд"], ["/admin/services", "Услуги"], ["/admin/content", "Контент"], ["/admin/leads", "Заявки"], ["/admin/access", "Доступ"]];

export function AdminNav() {
  const pathname = usePathname();

  async function logout() {
    await request("/api/admin/logout", "POST");
    window.location.href = "/admin/login";
  }

  return (
    <nav className="border-b border-sky-100 bg-white">
      <div className="container-x flex flex-wrap items-center gap-2 py-3">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} prefetch={false}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${pathname === href ? "bg-teal-700 text-white" : "hover:bg-teal-50"}`}>
            {label}
          </Link>
        ))}
        <button onClick={logout} className="ml-auto text-sm font-semibold text-slate-500">Выйти</button>
      </div>
    </nav>
  );
}
