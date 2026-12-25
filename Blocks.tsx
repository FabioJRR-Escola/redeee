"use client";
import { useEffect, useState } from "react";
import { call } from "@/lib/client";
export function Blocks() {
  const [items, setItems] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const load = () => call("me/blocks").then(setItems).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, []);
  return <section><h2>Contas bloqueadas</h2>
    {!items.length && <p>Nenhuma conta bloqueada.</p>}
    {items.map((p) => <p key={p.id}>@{p.username}{" "}
      <button className="ghost" onClick={() => call("me/blocks", "DELETE", { id: p.id }).then(load).catch((e) => setMsg(e.message))}>Desbloquear</button></p>)}
    <p role="status">{msg}</p>
  </section>;
}
