import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { ZodSchema } from "zod";
import { admin } from "./admin";

export async function db() {
  const jar = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookieOptions: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" },
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => list.forEach((c) => jar.set(c.name, c.value, c.options)),
    },
  });
}
export const ok = (data: unknown, status = 200) => Response.json({ data }, { status });
export const fail = (status: number, message: string) => Response.json({ error: { message } }, { status });

/** Confere a origem (CSRF) e valida o corpo. */
export async function body<T>(req: Request, schema: ZodSchema<T>): Promise<T | Response> {
  if (req.headers.get("origin") !== process.env.APP_ORIGIN) return fail(403, "Origem não permitida");
  const r = schema.safeParse(await req.json().catch(() => null));
  return r.success ? r.data : fail(422, "Dados inválidos");
}

export async function auth(req?: Request) {
  if (req && req.headers.get("origin") !== process.env.APP_ORIGIN) return fail(403, "Origem não permitida");
  const s = await db();
  const { data: { user } } = await s.auth.getUser();
  return user ? { s, uid: user.id } : fail(401, "Entre na sua conta");
}

export async function enrich(s: Awaited<ReturnType<typeof db>>, uid: string, posts: any[]) {
  if (!posts.length) return [];
  const ids = posts.map((p) => p.id);
  const [authors, likes, mine] = await Promise.all([
    s.from("profiles").select("id,username,display_name").in("id", posts.map((p) => p.author_id)),
    s.from("posts").select("id,likes(count)").in("id", ids),
    s.from("likes").select("post_id").eq("user_id", uid).in("post_id", ids),
  ]);
  const media = (await s.from("post_media").select("post_id,path").in("post_id", ids)).data ?? [];
  const urls = media.length ? (await admin().storage.from("media").createSignedUrls(media.map((m) => m.path), 300)).data ?? [] : [];
  return posts.map((p) => ({
    image: urls.find((u) => u.path === media.find((m) => m.post_id === p.id)?.path)?.signedUrl,
    ...p,
    author: authors.data?.find((a) => a.id === p.author_id),
    likes: (likes.data?.find((l) => l.id === p.id) as any)?.likes[0]?.count ?? 0,
    liked: !!mine.data?.some((l) => l.post_id === p.id),
  }));
}
