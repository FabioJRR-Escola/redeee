# Rede social (nome provisório) — parte 4

## Executar
Requer Node 22, pnpm, Docker e Supabase CLI.
1. `pnpm install`
2. `supabase init --workdir packages/database` e `supabase start --workdir packages/database` (aplica a migração).
3. Copie `.env.example` para `apps/web/.env.local` e preencha URL, chave anon e chave service_role (secreta, só no servidor) exibidas pelo CLI.
4. No Supabase: ative a confirmação de e-mail e aponte o link do template para `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}`.
5. `pnpm dev`. Testes: `pnpm test`. RLS: em um PostgreSQL vazio, rode `tests/stub.sql`, as duas primeiras migrações em ordem e `tests/rls.sql` (pasta packages/database).

No template "Reset password" do Supabase, use o link `{{ .SiteURL }}/reset?token_hash={{ .TokenHash }}`.

## API
POST /api/v1/auth/{signup,login,logout} · POST /api/v1/posts · GET /api/v1/feed?cursor=
Requisições POST exigem o cabeçalho Origin igual a APP_ORIGIN.

## Decisões
- Monólito modular; SQL + supabase-js em vez de Prisma/Drizzle, para que o RLS valha em toda consulta.
- Cadastro restrito a maiores de 18 (idade autodeclarada, que NÃO basta para cumprir o ECA Digital). Revisar com advogado antes de abrir ao público.
