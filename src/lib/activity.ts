import { prisma } from "./prisma";

// Журнал для блока «Последние изменения»
export function logActivity(message: string) {
  return prisma.activity.create({ data: { message } });
}
