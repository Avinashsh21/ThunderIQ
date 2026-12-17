import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { get } from "../services/api";
import type { Nowcast, Weather } from "../types";
import { Sev, Skeleton, ErrorBox } from "../components/common/Badges";
import { pct } from "../utils/format";
const REGIONS = ["Rajasthan", "Gujarat", "Maharashtra", "Delhi", "Uttar Pradesh", "Bihar"];
const PLAIN: Record<string, string> = { LOW: "No thunderstorm is expected nearby.", MODERATE: "Thunderstorms may develop in your region. Keep plans flexible.",
  HIGH: "Thunderstorm activity is developing in your region. Lightning and heavy rain may occur. Move indoors and avoid open fields, rooftops and isolated trees.",
  SEVERE: "A strong thunderstorm threat exists in your region. Go to a sturdy building now and stay away from open areas and water." };
export default function Portal() {
  const [region, setRegion] = useState("Rajasthan");
  const q = useQuery({ queryKey: ["wx", region], queryFn: () => get<{ weather: Weather; nowcast: Nowcast }>("/weather/current", { region }) });
  return (<div className="wrap grid"><h1>Is a storm coming?</h1><p className="muted">Simple weather safety for your area. Demonstration data, not real conditions.</p>
    <select value={region} onChange={e => setRegion(e.target.value)} aria-label="Choose your state" style={{ maxWidth: 260 }}>{REGIONS.map(r => <option key={r}>{r}</option>)}</select>
    {q.error ? <ErrorBox msg={(q.error as Error).message} /> : !q.data ? <Skeleton /> : <>
      <div className="card" style={{ borderLeft: `4px solid var(--${q.data.nowcast.risk === "LOW" ? "grn" : q.data.nowcast.risk === "MODERATE" ? "yel" : q.data.nowcast.risk === "HIGH" ? "org" : "red"})` }}>
        <Sev level={q.data.nowcast.risk} /> <b style={{ fontSize: 18 }}> {region}</b><p style={{ fontSize: 16 }}>{PLAIN[q.data.nowcast.risk]}</p>
        <span className="muted">Storm chance in the next 30 minutes: {pct(q.data.nowcast.probability)} (demo estimate)</span></div>
      <div className="grid g3">{[["Temperature", `${q.data.weather.temp_c} °C`], ["Humidity", `${q.data.weather.humidity_pct}%`], ["Wind", `${q.data.weather.wind_kmh} km/h`], ["Rain rate", `${q.data.weather.rain_mm_h} mm/h`]].map(([k, v]) => <div className="card" key={k}><span className="muted">{k}</span><h2>{v}</h2></div>)}</div></>}
    <div className="card"><h3>If thunder roars, go indoors</h3><p className="muted" style={{ margin: "6px 0 0" }}>Keep emergency numbers handy (112 is India's national emergency number), charge your phone, and know your nearest sturdy shelter.</p></div></div>);
}
