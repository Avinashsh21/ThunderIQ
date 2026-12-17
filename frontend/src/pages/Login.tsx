import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { post, errMsg } from "../services/api";
import { useApp } from "../context/AppContext";
export default function Login() {
  const [email, setEmail] = useState(""), [pw, setPw] = useState(""), [mode, setMode] = useState<"login" | "register">("login"); const [busy, setBusy] = useState(false);
  const { login, toast } = useApp(); const nav = useNavigate();
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true);
    try {
      if (mode === "register") { await post("/auth/register", { email, password: pw }); toast("Account created"); }
      const r = await post<{ token: string; email: string }>("/auth/login", { email, password: pw }); login(r.token, r.email); nav("/dashboard");
    } catch (x) { toast(errMsg(x)); } finally { setBusy(false); }
  }
  return (<div className="wrap" style={{ maxWidth: 400 }}><form className="card grid" onSubmit={submit}><h2>{mode === "login" ? "Sign in" : "Create account"}</h2>
    <input type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} aria-label="Email" />
    <input type="password" required minLength={8} placeholder="Password (8+ characters)" value={pw} onChange={e => setPw(e.target.value)} aria-label="Password" />
    <button className="btn" disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : "Register"}</button>
    <button type="button" className="btn ghost" onClick={() => setMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "Need an account? Register" : "Have an account? Sign in"}</button></form></div>);
}
