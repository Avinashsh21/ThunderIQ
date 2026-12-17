import { useSummary } from "../../hooks/useData";
import { time } from "../../utils/format";
export default function StatCards() {
  const { data: s } = useSummary();
  const items = s ? [["Active storm cells", s.active_cells, "simulated"], ["Lightning events", s.lightning_events_30m, "last 30 min · simulated"], ["High-risk regions", s.high_risk_regions, "baseline rules"],
    ["Areas under warning", s.areas_under_warning, "active demo alerts"], ["Last update", time(s.updated_at), "10-minute step"], ["Live data sources", `${s.sources_live}/${s.sources_total}`, "none connected"]] : [];
  return <div className="stats">{s ? items.map(([a, b, c]) => <div className="stat" key={a as string}><span className="muted">{a}</span><b>{b}</b><span className="muted" style={{ fontSize: 12 }}>{c}</span></div>) : <div className="stat muted">Loading…</div>}</div>;
}
