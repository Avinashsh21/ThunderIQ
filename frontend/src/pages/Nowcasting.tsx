import { useState } from "react";
import NowcastPanel from "../components/dashboard/NowcastPanel";
import CellPanel from "../components/dashboard/CellPanel";
import { useCells, useRiskMap, useSources } from "../hooks/useData";
import { Sev, Skeleton } from "../components/common/Badges";
import { pct } from "../utils/format";

export default function Nowcasting() {
  const cells = useCells(), src = useSources(); const [id, setId] = useState(""); const [h, setH] = useState("0-30");
  const risk = useRiskMap(h); const cell = cells.data?.find(c => c.id === id);
  return (<div className="wrap grid">
    <h1>AI Nowcasting Engine</h1>
    <p className="muted">Baseline weighted-rule model on simulated inputs. ConvLSTM, CNN and XGBoost components are planned, not trained.</p>
    <div className="grid g2">
      <div className="card"><h3>Run analysis</h3>
        <select value={id} onChange={e => setId(e.target.value)} aria-label="Storm cell" style={{ margin: "8px 0" }}><option value="">Select storm cell…</option>{cells.data?.map(c => <option key={c.id} value={c.id}>{c.id} · {c.region}</option>)}</select>
        <CellPanel c={cell} /><div style={{ height: 10 }} /><NowcastPanel cell={cell} /></div>
      <div className="card"><h3>Risk by region</h3>
        <select value={h} onChange={e => setH(e.target.value)} aria-label="Horizon" style={{ margin: "8px 0" }}><option value="0-30">0–30 min</option><option value="30-60">30–60 min</option><option value="60-120">60–120 min</option></select>
        {risk.isLoading ? <Skeleton /> : risk.data?.map(z => <div className="kv" key={z.cell_id}><span>{z.region}</span><b><Sev level={z.risk} /> {pct(z.probability)}</b></div>)}
        <h3 style={{ margin: "14px 0 6px" }}>Input sources</h3>{src.data?.map(s => <div className="kv" key={s.name}><span>{s.name}</span><b>{s.status}</b></div>)}</div>
    </div></div>);
}
