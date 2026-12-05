import { z } from "zod";

const text = (min: number, max: number, label: string) =>
  z.string().trim().min(min, `${label}: минимум ${min} симв.`).max(max, `${label}: максимум ${max} симв.`);

export const serviceSchema = z.object({
  title: text(2, 100, "Название"),
  description: text(2, 500, "Описание"),
  category: text(2, 50, "Категория"),
  price: z.number({ invalid_type_error: "Цена должна быть числом" }).int("Цена: целое число").min(0, "Цена не может быть отрицательной").max(10_000_000, "Слишком большая цена"),
});

export const leadSchema = z.object({
  name: text(2, 80, "Имя"),
  phone: z.string().trim().max(30).refine((v) => /^[+\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 10, "Укажите корректный телефон"),
  service: z.string().trim().max(100).optional(),
  comment: z.string().trim().max(1000).optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Нужно согласие на обработку данных" }) }),
  website: z.string().max(200).optional(), // ловушка для ботов, человек поле не видит
});

export const leadStatusSchema = z.object({ status: z.enum(["new", "in_progress", "done"]) });

// bcrypt учитывает только первые 72 байта пароля
export const passwordSchema = z
  .string()
  .min(10, "Пароль: минимум 10 символов")
  .refine((v) => new TextEncoder().encode(v).length <= 72, "Пароль слишком длинный");

export const loginSchema = z.object({ password: z.string().min(1, "Введите пароль").max(200) });
export const changePasswordSchema = z.object({ oldPassword: z.string().min(1).max(200), newPassword: passwordSchema });
export const inviteCreateSchema = z.object({ password: z.string().min(1).max(200), hours: z.number().int().min(1).max(168) });
export const inviteAcceptSchema = z.object({ token: z.string().min(20).max(100), password: passwordSchema });
