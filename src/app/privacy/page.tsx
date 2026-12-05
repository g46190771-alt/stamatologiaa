import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="container-x max-w-3xl py-16">
      <h1 className="h2">Обработка персональных данных</h1>
      <p className="mt-6">
        Это шаблон-заглушка. Перед публикацией сайта замените его политикой клиники: оператор, цели и сроки
        обработки, порядок отзыва согласия.
      </p>
      <Link href="/" className="btn mt-8">На главную</Link>
    </main>
  );
}
