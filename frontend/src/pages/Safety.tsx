const S: [string, string[]][] = [["Before a thunderstorm", ["Watch weather warnings for your area.", "Identify a sturdy building or hard-topped vehicle nearby.", "Avoid exposed locations when storms are forecast."]],
  ["During lightning", ["Move into a substantial enclosed building or a fully enclosed hard-topped vehicle.", "Stay away from open fields, isolated trees and water.", "Avoid contact with plumbing and corded electrical appliances."]],
  ["After a storm", ["Wait for official guidance before going back outside.", "Stay away from damaged power lines.", "Report hazards to local authorities."]]];
const G: [string, string][] = [["Farmers", "Leave open fields early when storms are forecast; do not shelter under lone trees or use metal tools."], ["Students", "Move indoors at the first thunder; do not wait for rain."], ["Outdoor workers", "Stop work and leave elevated or exposed spots, including scaffolding and rooftops."],
  ["Travellers", "Stay in a closed vehicle; avoid stopping under trees or poles."], ["Disaster response teams", "Prioritise high-risk zones, verify alerts against observations, and report outcomes back."]];
export default function Safety() {
  return (<div className="wrap grid"><h1>Safety Guidelines</h1><div className="grid g3">{S.map(([t, l]) => <div className="card" key={t}><h3>{t}</h3><ul className="muted">{l.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
    <h2>By audience</h2><div className="grid g3">{G.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p className="muted" style={{ margin: "4px 0 0" }}>{d}</p></div>)}</div></div>);
}
