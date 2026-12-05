import type { Content } from "@/lib/content-fields";
import { Reveal } from "./Reveal";

export function Reviews({ content }: { content: Content }) {
  const reviews = ([1, 2, 3] as const)
    .map((n) => ({ n, author: content[`review${n}Author`], text: content[`review${n}Text`] }))
    .filter((r) => r.author && r.text);
  if (!reviews.length) return null;

  return (
    <section id="reviews" className="bg-gradient-to-br from-teal-50 to-sky-50 py-16">
      <div className="container-x">
        <h2 className="h2">Отзывы пациентов</h2>
        <Reveal className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.n} className="card">
              <blockquote className="text-slate-700">«{r.text}»</blockquote>
              <figcaption className="mt-4 font-bold">{r.author}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
