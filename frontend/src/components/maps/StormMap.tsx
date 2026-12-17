import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Cell, Strike } from "../../types";
import { intensityColor } from "../../utils/format";

interface Props { cells: Cell[]; strikes: Strike[]; layers: { cells: boolean; strikes: boolean; motion: boolean }; selected?: string; onSelect?: (c: Cell) => void }

export default function StormMap({ cells, strikes, layers, selected, onSelect }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map>();
  const groups = useRef({ cells: L.layerGroup(), strikes: L.layerGroup(), motion: L.layerGroup() });
  useEffect(() => {
    const m = L.map(el.current!, { zoomControl: true }).setView([23.5, 79], 5); map.current = m;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap contributors", opacity: 0.55 }).addTo(m);
    return () => { m.remove(); };
  }, []);
  useEffect(() => {
    const g = groups.current; Object.values(g).forEach(x => x.clearLayers());
    cells.forEach(c => {
      const sel = c.id === selected;
      L.circleMarker([c.lat, c.lon], { radius: 8 + c.reflectivity_dbz / 8, color: sel ? "#fff" : intensityColor[c.intensity], fillOpacity: 0.35, weight: sel ? 3 : 2 })
        .bindTooltip(`${c.id} · ${c.reflectivity_dbz} dBZ`).on("click", () => onSelect?.(c)).addTo(g.cells);
      const rad = ((90 - c.heading_deg) * Math.PI) / 180, k = (c.speed_kmh / 60) * 0.5;
      L.polyline([[c.lat, c.lon], [c.lat + Math.sin(rad) * k, c.lon + Math.cos(rad) * k]], { color: "#38A8F5", weight: 3, dashArray: "4 4" }).addTo(g.motion);
    });
    strikes.forEach(s => L.circleMarker([s.lat, s.lon], { radius: 3, color: "#FFD54A", weight: 1, fillOpacity: 0.9 })
      .bindPopup(`<b>${s.type}</b><br>${new Date(s.time).toLocaleTimeString()}<br>${s.lat}, ${s.lon}<br>${s.data_class}`).addTo(g.strikes));
  }, [cells, strikes, selected, onSelect]);
  useEffect(() => {
    const m = map.current!, g = groups.current;
    (Object.keys(g) as (keyof typeof g)[]).forEach(k => layers[k] ? g[k].addTo(m) : m.removeLayer(g[k]));
  }, [layers]);
  return <div ref={el} className="map" role="application" aria-label="Map of India showing simulated storm cells and lightning" />;
}
