import type { Cell } from "../../types";
import { compass, time } from "../../utils/format";
export default function CellPanel({ c }: { c?: Cell }) {
  if (!c) return <div className="card muted">Click a storm cell on the map to inspect it.</div>;
  const rows: [string, string][] = [["Location", c.region], ["Detected", time(c.detected_at)], ["Movement", `${compass(c.heading_deg)} (${c.heading_deg}°) at ${c.speed_kmh} km/h`],
    ["Reflectivity", `${c.reflectivity_dbz} dBZ`], ["Cloud-top temp", `${c.cloud_top_temp_c} °C`], ["Lightning, 30 min", String(c.lightning_count_30m)], ["Intensity", c.intensity], ["Source", c.data_class]];
  return <div className="card"><b>{c.id}</b>{rows.map(([k, v]) => <div className="kv" key={k}><span>{k}</span><b>{v}</b></div>)}</div>;
}
