import LightningChart from "../components/charts/LightningChart";
import StormMap from "../components/maps/StormMap";
import { useCells, useLightning } from "../hooks/useData";
import { ErrorBox, Skeleton } from "../components/common/Badges";
import { time } from "../utils/format";

export default function Lightning() {
  const l = useLightning(), c = useCells();
  if (l.error) return <div className="wrap"><ErrorBox msg={(l.error as Error).message} /></div>;
  if (!l.data) return <div className="wrap"><Skeleton /></div>;
  const by: Record<string, number> = {}; l.data.events.forEach(e => by[e.region] = (by[e.region] ?? 0) + 1);
  const top = Object.entries(by).sort((a, b) => b[1] - a[1]);
  const cg = l.data.events.filter(e => e.type === "cloud-to-ground").length;
  return (<div className="wrap grid"><h1>Lightning Tracking</h1><p className="muted">Simulated events. Click a marker for time, coordinates, type and source.</p>
    <div className="grid g2"><div className="card"><b>{l.data.events.length}</b> events in the last 30 min · {cg} cloud-to-ground · {l.data.events.length - cg} intra-cloud</div>
      <div className="card"><b>Most active regions</b>{top.map(([r, n]) => <div className="kv" key={r}><span>{r}</span><b>{n}</b></div>)}</div></div>
    <div className="card"><h3>Strike frequency, last 6 hours</h3><LightningChart data={l.data.series} /></div>
    <div style={{ height: 420 }}><StormMap cells={c.data ?? []} strikes={l.data.events} layers={{ cells: false, strikes: true, motion: false }} /></div>
    <div className="card"><h3>Most recent</h3>{[...l.data.events].sort((a, b) => +new Date(b.time) - +new Date(a.time)).slice(0, 8).map(e => <div className="kv" key={e.id}><span>{e.id} · {e.type}</span><b>{time(e.time)} · {e.lat}, {e.lon}</b></div>)}</div></div>);
}
