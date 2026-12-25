"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { call } from "@/lib/client";
import { Nav } from "@/components/Nav";
import { Post } from "@/components/Post";
export default function Profile() {
  const { username } = useParams<{ username: string }>();
  const [d, setD] = useState<any>(null);
  const [error, setError] = useState("");
  const load = () => call(`users/${encodeURIComponent(username)}`).then(setD).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [username]);
  async function follow() {
    try { await call(`users/${d.profile.username}/follow`, d.follow ? "DELETE" : "POST"); await load(); }
    catch (e) { setError((e as Error).message); }
  }
  return <main><Nav />
    {error && <p className="error" role="alert">{error}</p>}
    {d && <>
      <h1>{d.profile.display_name}</h1><small>@{d.profile.username}</small><p>{d.profile.bio}</p>
      {!d.isMe && <button onClick={follow}>{d.follow === "accepted" ? "Deixar de seguir" : d.follow ? "Cancelar solicitação" : "Seguir"}</button>}
      {!d.isMe && <button className="ghost" onClick={async () => {
        try { await call(`users/${d.profile.username}/block`, "POST"); location.href = "/me"; } catch (e) { setError((e as Error).message); }
      }}>Bloquear</button>}
      {d.posts.length === 0 && <p>Nenhuma publicação visível.</p>}
      {d.posts.map((p: any) => <Post key={p.id} post={p} />)}
    </>}
  </main>;
}
