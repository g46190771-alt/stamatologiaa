import type { Content } from "@/lib/content-fields";
import { BookButton } from "./Booking";

export function Hero({ content }: { content: Content }) {
  return (
    <section className="bg-gradient-to-br from-sky-50 via-white to-teal-50">
      <div className="container-x grid items-center gap-10 py-16 md:grid-cols-2 md:py-28">
        <div className="animate-rise">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{content.heroTitle}</h1>
          <p className="mt-5 text-lg text-slate-600">{content.heroSubtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookButton />
            <a href="#services" className="btn-ghost">Услуги и цены</a>
          </div>
        </div>
        <div className="card animate-rise [animation-delay:150ms]">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Приём</p>
          <p className="mt-3 text-2xl font-bold">{content.hours}</p>
          <p className="mt-2 text-slate-600">{content.address}</p>
          <a href={`tel:${content.phone.replace(/[^+\d]/g, "")}`} className="mt-6 block text-3xl font-extrabold text-teal-800">{content.phone}</a>
        </div>
      </div>
    </section>
  );
}
