"use client";
import { useState } from "react";
import { call } from "@/lib/client";
export default function Forgot() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try { await call("auth/forgot", "POST", Object.fromEntries(new FormData(e.currentTarget))); setMsg("Se houver uma conta com esse e-mail, enviaremos um link."); }
    catch (err) { setMsg((err as Error).message); }
  }
  return <main><h1>Recuperar senha</h1><form onSubmit={submit}>
    <label>E-mail<input name="email" type="email" required /></label><button>Enviar link</button>
    <p role="status">{msg}</p></form><a href="/login">Voltar para entrar</a></main>;
}
