"use client";
import { useState } from "react";
import { call } from "@/lib/client";
export function AuthForm({ signup }: { signup?: boolean }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg("");
    try {
      await call(signup ? "auth/signup" : "auth/login", "POST", Object.fromEntries(new FormData(e.currentTarget)));
      if (signup) setMsg("Confira seu e-mail para confirmar a conta.");
      else location.href = "/feed";
    } catch (err) { setMsg((err as Error).message); }
    setBusy(false);
  }
  return <main><h1>{signup ? "Criar conta" : "Entrar"}</h1>
    <form onSubmit={submit}>
      <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
      <label>Senha<input name="password" type="password" required minLength={signup ? 10 : 1} maxLength={72} autoComplete={signup ? "new-password" : "current-password"} /></label>
      {signup && <>
        <label>Nome de usuário<input name="username" required pattern="[a-z0-9_]{3,30}" /><small>3 a 30 letras minúsculas, números ou _</small></label>
        <label>Data de nascimento<input name="birthDate" type="date" required /><small>É preciso ter 18 anos ou mais.</small></label>
      </>}
      <button disabled={busy}>{signup ? "Criar conta" : "Entrar"}</button>
      <p role="status">{msg}</p>
    </form>
    {!signup && <p><a href="/forgot">Esqueci minha senha</a></p>}
    <a href={signup ? "/login" : "/signup"}>{signup ? "Já tenho conta" : "Criar uma conta"}</a>
  </main>;
}
