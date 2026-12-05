import type { Content } from "@/lib/content-fields";

export function Footer({ content }: { content: Content }) {
  return (
    <footer className="bg-ink py-10 text-sky-100">
      <div className="container-x flex flex-col justify-between gap-3 sm:flex-row">
        <p>© {new Date().getFullYear()} {content.clinicName}</p>
        <a href="/privacy" className="underline">Персональные данные</a>
      </div>
    </footer>
  );
}
