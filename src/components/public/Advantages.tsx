import { Reveal } from "./Reveal";

const ITEMS = [
  ["🤍", "Без боли", "Подбираем анестезию и делаем паузы, когда это нужно."],
  ["📋", "Понятный план", "Этапы и стоимость обсуждаем до начала лечения."],
  ["🧼", "Стерильность", "Многоступенчатая обработка инструментов."],
  ["🕘", "Удобное время", "Принимаем по вечерам и в выходные."],
];

export function Advantages() {
  return (
    <section className="container-x py-16">
      <h2 className="h2">Почему нам доверяют улыбку</h2>
      <Reveal className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(([icon, title, text]) => (
          <div key={title} className="card">
            <div className="text-3xl">{icon}</div>
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-2 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
