// Простое ограничение частоты в памяти процесса (для одного сервера)
const hits = new Map<string, { count: number; resetAt: number }>();

export function allow(request: Request, scope: string, limit: number, windowMs: number) {
  // Заголовку можно доверять только за прокси, который сам его выставляет
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  if (hits.size > 5000) hits.forEach((v, k) => v.resetAt < now && hits.delete(k));
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  return ++entry.count <= limit;
}
