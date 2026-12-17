import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Play } from "lucide-react";
import { post, errMsg } from "../../services/api";
import { useApp } from "../../context/AppContext";
import type { Cell, Nowcast } from "../../types";
import { Sev } from "../common/Badges";
import { pct, compass } from "../../utils/format";

export default function NowcastPanel({ cell }: { cell?: Cell }) {
  const [hz, setHz] = useState("0-30"); const { token, toast } = useApp();
  const run = useMutation({ mutationFn: () => post<Nowcast>("/nowcast/run", { cell_id: cell!.id, horizon: hz }), onError: e => toast("Analysis failed: " + errMsg(e)) });
  const fb = useMutation({ mutationFn: (observed: boolean) => post("/nowcast/feedback", { prediction_id: run.data!.prediction_id, observed }),
    onSuccess: () => toast("Thanks, feedback recorded"), onError: e => toast(errMsg(e)) });
  const r = run.data;
  return (<div>
    <div style={{ display: "flex", gap: 8 }}>
      <select value={hz} onChange={e => setHz(e.target.value)} aria-label="Prediction window"><option value="0-30">0–30 min</option><option value="30-60">30–60 min</option><option value="60-120">60–120 min</option></select>
      <button className="btn" disabled={!cell || run.isPending} onClick={() => run.mutate()}><Play size={14} />{run.isPending ? "Running…" : "Run Nowcasting Analysis"}</button>
    </div>
    {!cell && <p className="muted">Select a storm cell first.</p>}
    {r && <div className="card" style={{ marginTop: 10, background: "var(--bg)" }}>
      <div><Sev level={r.risk} /> thunderstorm probability <b>{pct(r.probability)}</b> · next {r.horizon_min} min</div>
      <div className="kv"><span>Storm movement</span><b>{compass(r.heading_deg)} at {r.speed_kmh} km/h</b></div>
      <h3 style={{ fontSize: 13, margin: "10px 0 4px" }}>Why this result</h3><p style={{ margin: 0 }}>{r.explanation}</p>
      <h3 style={{ fontSize: 13, margin: "10px 0 4px" }}>Inputs used</h3>
      {r.contributions.map(c => <div className="kv" key={c.input}><span>{c.input}</span><b>{c.value} × {c.weight}</b></div>)}
      <h3 style={{ fontSize: 13, margin: "10px 0 4px" }}>What to do next</h3><p style={{ margin: 0 }}>{r.advice}</p>
      <p className="muted" style={{ fontSize: 12 }}>Model {r.model.name} v{r.model.version} (untrained). Not available: {r.missing_inputs.join(", ")}. Confidence not calibrated. Run {new Date(r.inferred_at!).toLocaleTimeString()}. {r.data_class}.</p>
      {token ? <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span className="muted">Did the storm occur?</span>
        <button className="btn ghost" onClick={() => fb.mutate(true)}>Yes</button><button className="btn ghost" onClick={() => fb.mutate(false)}>No</button></div>
        : <span className="muted" style={{ fontSize: 12 }}>Sign in to record verification feedback.</span>}
    </div>}
  </div>);
}
