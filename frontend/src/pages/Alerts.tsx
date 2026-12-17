import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import AlertList from "../components/alerts/AlertList";
import { useAlerts } from "../hooks/useData";
import { post, errMsg } from "../services/api";
import { useApp } from "../context/AppContext";
import { Skeleton } from "../components/common/Badges";

export default function Alerts() {
  const [tab, setTab] = useState("active"); const [q, setQ] = useState(""); const { data, isLoading } = useAlerts(tab);
  const { token, toast } = useApp(); const qc = useQueryClient();
  const gen = useMutation({ mutationFn: () => post<{ created: unknown[] }>("/alerts/generate"), onSuccess: d => { qc.invalidateQueries({ queryKey: ["alerts"] }); toast(`${d.created.length} new demo alert(s) generated`); }, onError: e => toast(errMsg(e)) });
  const items = (data?.items ?? []).filter(a => (a.region + a.category + a.text).toLowerCase().includes(q.toLowerCase()));
  return (<div className="wrap grid"><h1>Alerts & Early Warning</h1>
    <p className="muted">Demonstration alerts only. Nothing is sent to the public, and SMS/email/push channels are not connected.</p>
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {["active", "acknowledged", "expired"].map(t => <button key={t} className={"btn" + (tab === t ? "" : " ghost")} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}
      <input placeholder="Search alerts…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search alerts" />
      <button className="btn ghost" disabled={!token || gen.isPending} title={token ? "" : "Sign in required"} onClick={() => gen.mutate()}>Generate from current risk</button></div>
    {isLoading ? <Skeleton /> : <AlertList items={items} />}</div>);
}
