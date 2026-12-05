import { NextResponse } from "next/server";
import type { z } from "zod";
import { isAdmin } from "./auth";

export const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });
export const ok = (data: object = {}) => NextResponse.json({ ok: true, ...data });

// Читает JSON и проверяет его схемой zod
export async function parseBody<S extends z.ZodTypeAny>(
  request: Request,
  schema: S,
): Promise<{ data: z.infer<S>; error?: never } | { data?: never; error: NextResponse }> {
  const body = await request.json().catch(() => null);
  const result = schema.safeParse(body);
  if (!result.success) return { error: fail(result.error.issues[0]?.message ?? "Неверные данные") };
  return { data: result.data };
}

// Возвращает ответ 401, если запрос не от администратора
export async function denyUnlessAdmin() {
  return (await isAdmin()) ? null : fail("Требуется вход", 401);
}

export function parseId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
