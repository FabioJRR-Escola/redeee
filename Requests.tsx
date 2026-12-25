"use client";
import { useEffect, useState } from "react";
import { call } from "@/lib/client";
export function Requests() {
  const [items, setItems] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const load = () => call("me/requests").then(setItems).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, []);
  async function answer(followerId: string, accept: boolean) {
    try { await call("me/requests", "POST", { followerId, accept }); await load(); }
    catch (e) { setMsg((e as Error).message); }
  }
  return <section><h2>Pedidos para seguir você</h2>
    {!items.length && <p>Nenhum pedido pendente.</p>}
    {items.map((p) => <article key={p.id}>{p.display_name} <small>@{p.username}</small><br />
      <button onClick={() => answer(p.id, true)}>Aceitar</button>{" "}
      <button className="ghost" onClick={() => answer(p.id, false)}>Recusar</button></article>)}
    <p role="status">{msg}</p>
  </section>;
}
