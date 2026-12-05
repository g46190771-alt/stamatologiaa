import { PasswordGate } from "@/components/admin/PasswordGate";

// Действительность ссылки проверяется на сервере при отправке формы
export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  return <PasswordGate token={(await params).token} />;
}
