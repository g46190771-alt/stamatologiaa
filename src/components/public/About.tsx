import type { Content } from "@/lib/content-fields";
import { Reveal } from "./Reveal";

// Замените демо-данные на настоящих врачей и оборудование
const DOCTORS = [
  ["👩‍⚕️", "Имя Фамилия", "Стоматолог-терапевт"],
  ["👨‍⚕️", "Имя Фамилия", "Хирург-имплантолог"],
  ["👩‍⚕️", "Имя Фамилия", "Ортодонт"],
];
const EQUIPMENT = [
  ["Дентальный микроскоп", "Точная работа с корневыми каналами."],
  ["Цифровой рентген", "Быстрые снимки с низкой лучевой нагрузкой."],
  ["Интраоральный сканер", "Цифровые слепки без оттискной массы."],
  ["Автоклав", "Стерилизация инструментов паром под давлением."],
];

export function About({ content }: { content: Content }) {
  return (
    <section id="about" className="container-x py-16">
      <h2 className="h2">О клинике</h2>
      <p className="mt-4 max-w-2xl whitespace-pre-line text-slate-600">{content.aboutText}</p>
      <Reveal className="mt-8 grid gap-4 sm:grid-cols-3">
        {DOCTORS.map(([icon, name, role]) => (
          <div key={role} className="card text-center">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-teal-50 text-5xl">{icon}</div>
            <h3 className="mt-4 font-bold">{name}</h3>
            <p className="text-sm text-slate-600">{role}</p>
          </div>
        ))}
      </Reveal>
      <h3 className="mt-12 text-2xl font-bold">Оборудование</h3>
      <Reveal className="mt-5 grid gap-4 sm:grid-cols-2">
        {EQUIPMENT.map(([title, text]) => (
          <div key={title} className="rounded-2xl bg-teal-50 p-5">
            <h4 className="font-bold">{title}</h4>
            <p className="mt-1 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
