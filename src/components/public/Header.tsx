import type { Content } from "@/lib/content-fields";
import { BookButton } from "./Booking";

const LINKS = [["#services", "Услуги"], ["#about", "О клинике"], ["#reviews", "Отзывы"], ["#contacts", "Контакты"]];

export function Header({ content }: { content: Content }) {
  return (
    <header className="sticky top-0 z-20 border-b border-sky-100 bg-white/85 backdrop-blur">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-6 py-3">
        <a href="#" className="text-xl font-extrabold text-teal-800">🦷 {content.clinicName}</a>
        {/* На телефоне меню переносится на вторую строку и прокручивается */}
        <nav className="order-3 flex w-full gap-5 overflow-x-auto whitespace-nowrap pt-2 text-sm font-medium md:order-2 md:w-auto md:pt-0">
          {LINKS.map(([href, label]) => <a key={href} href={href} className="hover:text-teal-700">{label}</a>)}
        </nav>
        <BookButton className="btn order-2 !px-4 !py-2 text-sm md:order-3" />
      </div>
    </header>
  );
}
