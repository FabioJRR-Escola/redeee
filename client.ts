export async function call(path: string, method = "GET", payload?: unknown) {
  const r = await fetch(`/api/v1/${path}`, { method, body: payload instanceof FormData ? payload : payload ? JSON.stringify(payload) : undefined });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && !path.startsWith("auth/")) location.href = "/login";
  if (!r.ok) throw new Error(j.error?.message ?? "Sem resposta do servidor. Tente de novo.");
  return j.data;
}
