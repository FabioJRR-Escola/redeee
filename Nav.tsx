"use client";
import { call } from "@/lib/client";
export function Nav() {
  return <nav><a href="/feed">Feed</a><a href="/me">Meu perfil</a>
    <button className="ghost" onClick={async () => { await call("auth/logout", "POST"); location.href = "/login"; }}>Sair</button></nav>;
}
