import type { Metadata } from "next";

// Запрещаем индексацию (в robots.txt адрес намеренно не упоминается)
export const metadata: Metadata = { title: "Панель управления", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
