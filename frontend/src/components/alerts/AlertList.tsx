import { useMutation, useQueryClient } from "@tanstack/react-query";
import { patch, errMsg } from "../../services/api";
import { useApp } from "../../context/AppContext";
import type { Alert } from "../../types";
import { Empty, Sev } from "../common/Badges";
import { time } from "../../utils/format";

export default function AlertList({ items }: { items: Alert[] }) {
  const qc = useQueryClient(); const { token, toast } = useApp();
  const m = useMutation({ mutationFn: (v: { pk: number; status: string }) => patch(`/alerts/${v.pk}`, { status: v.status }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["alerts"] }); qc.invalidateQueries({ queryKey: ["summary"] }); toast("Alert updated"); },
    onError: e => toast(errMsg(e)) });
  if (!items.length) return <Empty text="No alerts in this view." />;
  return <>{items.map(a => <div className="alert" key={a.pk}>
    <Sev level={a.severity} /> <b>{a.category}</b> · {a.region}<div>{a.text}</div>
    <div className="muted" style={{ fontSize: 12 }}>{a.id} · issued {time(a.issued_at)} · window {a.window} min · {a.data_class} · unverified · {a.status}</div>
    {a.status === "active" && <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
      <button className="btn ghost" disabled={!token} title={token ? "" : "Sign in required"} onClick={() => m.mutate({ pk: a.pk, status: "acknowledged" })}>Acknowledge</button>
      <button className="btn ghost" disabled={!token} title={token ? "" : "Sign in required"} onClick={() => m.mutate({ pk: a.pk, status: "expired" })}>Expire</button></div>}
  </div>)}</>;
}
