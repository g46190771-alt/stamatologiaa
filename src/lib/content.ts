import { prisma } from "./prisma";
import { CONTENT_DEFAULTS, type Content, type ContentKey } from "./content-fields";

// Значения из базы поверх значений по умолчанию
export async function getContent(): Promise<Content> {
  const rows = await prisma.setting.findMany();
  const content: Content = { ...CONTENT_DEFAULTS };
  for (const row of rows) {
    if (row.key in content) content[row.key as ContentKey] = row.value;
  }
  return content;
}
