// Аварийный сброс: ставит пароль из ADMIN_PASSWORD (нужен доступ к серверу)
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (password.length < 10) throw new Error("ADMIN_PASSWORD должен быть не короче 10 символов");
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.admin.upsert({
    where: { id: 1 },
    create: { id: 1, passwordHash },
    update: { passwordHash, tokenVersion: { increment: 1 } },
  });
  await prisma.invite.deleteMany();
  console.log("Пароль сброшен, все сессии и приглашения отозваны");
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
