import { prisma } from "@/lib/prisma";
import { getContent } from "@/lib/content";
import { BookingProvider } from "@/components/public/Booking";
import { Header } from "@/components/public/Header";
import { Hero } from "@/components/public/Hero";
import { Advantages } from "@/components/public/Advantages";
import { Services } from "@/components/public/Services";
import { About } from "@/components/public/About";
import { Reviews } from "@/components/public/Reviews";
import { Contacts } from "@/components/public/Contacts";
import { Footer } from "@/components/public/Footer";

// Цены и тексты всегда свежие из базы
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [content, services] = await Promise.all([
    getContent(),
    prisma.service.findMany({
      select: { id: true, title: true, description: true, price: true, category: true },
      orderBy: [{ category: "asc" }, { id: "asc" }],
    }),
  ]);

  return (
    <BookingProvider services={services.map((s) => s.title)}>
      <Header content={content} />
      <main>
        <Hero content={content} />
        <Advantages />
        <Services services={services} />
        <About content={content} />
        <Reviews content={content} />
        <Contacts content={content} />
      </main>
      <Footer content={content} />
    </BookingProvider>
  );
}
