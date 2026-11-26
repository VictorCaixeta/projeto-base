import "server-only";
import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";

export type ActionResult = { ok: true; message?: string } | { ok: false; error: string };

export const money = z.coerce.number().positive("Informe um valor maior que zero").max(10_000_000);
export const moneyOrZero = z.coerce.number().min(0).max(10_000_000);
export const month = z.string().regex(/^\d{4}-\d{2}-01$/, "Mês inválido");
export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data inválida");
export const uuid = z.string().uuid();
export const optionalUuid = z
  .string()
  .optional()
  .transform((v) => (v ? v : null))
  .pipe(uuid.nullable());

const DB_ERRORS: Record<string, string> = {
  "42501": "Você não tem permissão para alterar isso.",
  "23505": "Já existe um cadastro igual.",
  "23503": "Esse item foi apagado ou está ligado a outro registro.",
  "23514": "Algum valor está fora do permitido.",
};

/** Converte o erro em mensagem para a pessoa; o detalhe técnico vai só para o log do servidor. */
export function fail(e: unknown): ActionResult {
  // Redirecionamento para o login (sessão expirada) e afins seguem para o Next.
  unstable_rethrow(e);
  if (e instanceof z.ZodError) return { ok: false, error: e.issues[0]?.message ?? "Dados inválidos" };
  const code = e && typeof e === "object" && "code" in e ? String((e as { code: unknown }).code) : null;
  const message = e && typeof e === "object" && "message" in e ? String((e as { message: unknown }).message) : "";
  // P0001: mensagens que as próprias funções do banco escrevem em português.
  if (code === "P0001" && message) return { ok: false, error: message };
  if (code) {
    console.error("[action]", code, message);
    return { ok: false, error: DB_ERRORS[code] ?? "Não consegui salvar. Tente de novo." };
  }
  // Erros das nossas regras (lib/finance) já vêm em português.
  if (e instanceof Error && message) return { ok: false, error: message };
  console.error("[action]", e);
  return { ok: false, error: "Algo deu errado. Tente de novo." };
}

export function done(message?: string): ActionResult {
  revalidatePath("/", "layout");
  return { ok: true, message };
}

export function fromForm(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string") out[k] = v;
  return out;
}
