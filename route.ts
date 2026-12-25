import { auth, fail, ok } from "@/lib/api";
type Ctx = { params: Promise<{ username: string }> };

async function run(req: Request, ctx: Ctx, on: boolean) {
  const a = await auth(req);
  if (a instanceof Response) return a;
  const { data: p } = await a.s.from("profiles").select("id").eq("username", (await ctx.params).username).maybeSingle();
  if (!p) return fail(404, "Perfil não encontrado");
  const { error } = on
    ? await a.s.from("follows").insert({ follower_id: a.uid, following_id: p.id })
    : await a.s.from("follows").delete().eq("follower_id", a.uid).eq("following_id", p.id);
  return error && error.code !== "23505" ? fail(400, "Não foi possível concluir") : ok({ following: on });
}
export const POST = (r: Request, c: Ctx) => run(r, c, true);
export const DELETE = (r: Request, c: Ctx) => run(r, c, false);
