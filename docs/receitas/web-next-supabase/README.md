# Receita: web com login e dados por pessoa

**Next.js 16 (Cache Components) + Supabase (Postgres, Auth, RLS) + Vercel**, servidor e banco na mesma região (ex.: São Paulo `gru1` + `sa-east-1`).

Use quando a especificação pede: app web/celular (PWA), login, cada pessoa com seus dados, compartilhamento com regras (casal, mentor, admin), custo baixo no começo.

## Como aplicar (o agente faz, na etapa 5)
1. `npx create-next-app@latest` (TypeScript, Tailwind, App Router, ESLint) e `npm i @supabase/ssr @supabase/supabase-js zod server-only`.
2. Copiar `skills/*` para `.claude/skills/`.
3. Copiar `arquivos/`:
   - `ci.yml` → `.github/workflows/ci.yml` (lint, tipos, testes, RLS num Postgres real, build, orçamento de bundle, migrations com CLI **travada** e `--remote`).
   - `check-bundle.mjs` → `scripts/` e rodar `--update` depois da primeira tela.
   - `next.config.ts` (Cache Components + cabeçalhos de segurança).
   - `actions-shared.ts` → base das server actions (validação Zod, erros amigáveis, `unstable_rethrow`).
   - `page-skeleton.tsx` → esqueleto de carregamento.
   - `local-auth-stub.sql` → simula o `auth` do Supabase nos testes de RLS.
4. Configurar ambientes conforme `docs/setup-ambiente.md`.

## Padrões
- **Página = moldura + `<Suspense>`**: `export default function X(props)` devolve `<Suspense fallback={<PageSkeleton />}><XContent {...props} /></Suspense>`; o `XContent` lê `searchParams` e o banco. Nada de `cookies()`/`await searchParams` fora de `<Suspense>`.
- **Layout do app**: menu com versão instantânea (`fallback`) e a versão com o usuário dentro de `<Suspense>`.
- **Tema** claro/escuro por script no `<head>` (o layout raiz não lê cookie).
- **Segurança no banco**: RLS em todas as tabelas; `with check` confere que conta/categoria referenciadas são do mesmo dono; testes "quem vê o quê" no CI.
- **Escrita**: server actions por assunto (`actions/<assunto>.ts`) + `shared.ts`.
- **Dinheiro nunca em cache** (`"use cache"` só para dados que não mudam por pessoa).

## Skills desta receita
| Skill | Quando |
|---|---|
| `supabase-postgres-best-practices` | Tabelas, migrations, RLS, consultas lentas |
| `vercel-react-best-practices` | Componentes e busca de dados |
| `next-cache-components-adoption` | Ligar/ajustar Cache Components |
| `next-dev-loop` | Ver o app rodando e erros do Next em tempo real |
| `next-bundle-optimizer` | Tela pesada ou `perf:bundle` acusando crescimento |
