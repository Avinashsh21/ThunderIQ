import { createContext, useCallback, useContext, useState, ReactNode } from "react";
interface Ctx { token: string | null; email: string | null; login: (t: string, e: string) => void; logout: () => void; toast: (m: string) => void; toasts: { id: number; m: string }[] }
const C = createContext<Ctx>(null!);
export const useApp = () => useContext(C);
export function AppProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(localStorage.getItem("tiq_token"));
  const [email, setEmail] = useState(localStorage.getItem("tiq_email"));
  const [toasts, setToasts] = useState<{ id: number; m: string }[]>([]);
  const toast = useCallback((m: string) => { const id = Date.now() + Math.random(); setToasts(t => [...t, { id, m }]); setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000); }, []);
  const login = (t: string, e: string) => { localStorage.setItem("tiq_token", t); localStorage.setItem("tiq_email", e); setToken(t); setEmail(e); };
  const logout = () => { localStorage.removeItem("tiq_token"); localStorage.removeItem("tiq_email"); setToken(null); setEmail(null); };
  return <C.Provider value={{ token, email, login, logout, toast, toasts }}>{children}</C.Provider>;
}
