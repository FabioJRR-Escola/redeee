import { db, fail } from "../../../lib/api";
import { redirect } from "next/navigation";

export async function GET(req: Request) {
  const token_hash = new URL(req.url).searchParams.get("token_hash");
  if (!token_hash) return fail(400, "Link inválido");
  const { error } = await (await db()).auth.verifyOtp({ type: "email", token_hash });
  return error ? fail(400, "Link inválido ou expirado") : redirect("/feed");
}
