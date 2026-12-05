// Общий fetch для админки: возвращает JSON или бросает понятную ошибку
export async function request<T = { ok: true }>(url: string, method: string, body?: unknown): Promise<T> {
  const response = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? "Ошибка сервера");
  return data as T;
}

export const errorText = (e: unknown) => (e instanceof Error ? e.message : "Неизвестная ошибка");
