"use client";
import { useState } from "react";
import { call } from "@/lib/client";
import { Comments } from "./Comments";
export function Post({ post }: { post: any }) {
  const [open, setOpen] = useState(false);
  const [s, set] = useState({ liked: post.liked as boolean, n: post.likes as number, busy: false });
  async function toggle() {
    set({ ...s, busy: true });
    try {
      await call(`posts/${post.id}/like`, s.liked ? "DELETE" : "PUT");
      set({ liked: !s.liked, n: s.n + (s.liked ? -1 : 1), busy: false });
    } catch (e) { alert((e as Error).message); set({ ...s, busy: false }); }
  }
  return <article>
    <a href={`/u/${post.author?.username}`}>{post.author?.display_name}</a>{" "}
    <small>{new Date(post.created_at).toLocaleString("pt-BR")}</small>
    <p>{post.body}</p>
    {post.image && <img src={post.image} alt="Foto da publicação" style={{ maxWidth: "100%" }} />}
    <button className="ghost" aria-pressed={s.liked} disabled={s.busy} onClick={toggle}>{s.liked ? "Curtido" : "Curtir"} {s.n}</button>{" "}
    <button className="ghost" aria-expanded={open} onClick={() => setOpen(!open)}>Comentários</button>
    {open && <Comments postId={post.id} />}
    <select aria-label="Denunciar publicação" value="" onChange={async (e) => {
      const reason = e.target.value;
      try { await call(`posts/${post.id}/report`, "POST", { reason }); alert("Denúncia registrada."); } catch (err) { alert((err as Error).message); }
    }}>
      <option value="" disabled>Denunciar</option><option value="spam">Spam</option><option value="assedio">Assédio</option>
      <option value="exploracao_infantil">Exploração infantil</option><option value="violencia">Violência</option><option value="fraude">Fraude</option><option value="outro">Outro</option>
    </select>
  </article>;
}
