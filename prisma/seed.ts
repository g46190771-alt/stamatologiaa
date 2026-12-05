import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Демо-услуги: [категория, название, описание, цена]
const services: [string, string, string, number][] = [
  ["Терапия", "Консультация стоматолога", "Осмотр, план лечения и ответы на вопросы.", 800],
  ["Терапия", "Лечение кариеса", "Световая пломба с анестезией.", 4500],
  ["Гигиена", "Профессиональная чистка", "Ультразвук, Air Flow и полировка.", 5000],
  ["Гигиена", "Отбеливание", "Кабинетное отбеливание за один визит.", 15000],
  ["Хирургия", "Удаление зуба", "Простое удаление под местной анестезией.", 3500],
  ["Хирургия", "Имплантация", "Установка импланта без стоимости коронки.", 35000],
  ["Ортопедия", "Коронка из циркония", "Изготовление и установка коронки.", 22000],
  ["Ортодонтия", "Брекет-система", "Установка на одну челюсть.", 40000],
];

async function main() {
  // Админ создаётся один раз: повторный seed не перетирает пароль
  if (!(await prisma.admin.findUnique({ where: { id: 1 } }))) {
    const password = process.env.ADMIN_PASSWORD ?? "";
    if (password.length < 10) throw new Error("Задайте ADMIN_PASSWORD в .env (не короче 10 символов)");
    await prisma.admin.create({ data: { id: 1, passwordHash: await bcrypt.hash(password, 12) } });
    console.log("Администратор создан");
  }
  if ((await prisma.service.count()) === 0) {
    await prisma.service.createMany({
      data: services.map(([category, title, description, price]) => ({ category, title, description, price })),
    });
    console.log("Демо-услуги добавлены");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
