import { useState } from "react";
import StormMap from "../components/maps/StormMap";
import StatCards from "../components/dashboard/StatCards";
import CellPanel from "../components/dashboard/CellPanel";
import NowcastPanel from "../components/dashboard/NowcastPanel";
import AlertList from "../components/alerts/AlertList";
import { ErrorBox, Skeleton } from "../components/common/Badges";
import { useAlerts, useCells, useLightning, useSources } from "../hooks/useData";
import type { Cell } from "../types";

export default function Dashboard() {
  const cells = useCells(), light = useLightning(), alerts = useAlerts("active"), src = useSources();
  const [sel, setSel] = useState<Cell>();
  const [layers, setLayers] = useState({ cells: true, strikes: true, motion: true });
  const [mins, setMins] = useState(30);
  if (cells.error) return <div className="wrap"><ErrorBox msg={(cells.error as Error).message} /></div>;
  const cutoff = Date.now() - mins * 60000;
  const strikes = (light.data?.events ?? []).filter(s => new Date(s.time).getTime() >= cutoff);
  const lbl: [keyof typeof layers, string][] = [["cells", "Storm cells"], ["strikes", "Lightning strikes"], ["motion", "Storm movement"]];
  return (<>
    <StatCards />
    <div className="cc">
      {cells.isLoading ? <div style={{ padding: 16 }}><Skeleton /></div> :
        <StormMap cells={cells.data ?? []} strikes={strikes} layers={layers} selected={sel?.id} onSelect={setSel} />}
      <aside>
        <h3>Layers</h3>{lbl.map(([k, t]) => <label key={k} style={{ display: "block" }}><input type="checkbox" checked={layers[k]} onChange={e => setLayers({ ...layers, [k]: e.target.checked })} /> {t}</label>)}
        <label className="muted" style={{ display: "block", margin: "8px 0" }}>Lightning window{" "}
          <select value={mins} onChange={e => setMins(+e.target.value)}><option value={15}>15 min</option><option value={30}>30 min</option></select> ({strikes.length} strikes)</label>
        <h3 style={{ margin: "14px 0 6px" }}>Selected storm cell</h3><CellPanel c={sel} />
        <h3 style={{ margin: "14px 0 6px" }}>Nowcasting</h3><NowcastPanel cell={sel} />
        <h3 style={{ margin: "14px 0 6px" }}>Active alerts</h3><AlertList items={alerts.data?.items ?? []} />
        <h3 style={{ margin: "14px 0 6px" }}>Data sources</h3>
        <div className="card">{src.data?.map(s => <div className="kv" key={s.name}><span>{s.name}</span><b style={{ color: "var(--org)" }}>{s.status}</b></div>)}<div className="muted" style={{ fontSize: 12 }}>Using simulated fallback.</div></div>
      </aside>
    </div></>);
}
