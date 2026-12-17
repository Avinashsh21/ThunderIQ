export default function About() {
  const B = ({ t, children }: { t: string; children: React.ReactNode }) => <div className="card"><h3>{t}</h3><p className="muted" style={{ margin: "6px 0 0" }}>{children}</p></div>;
  return (<div className="wrap grid"><h1>About ThunderIQ</h1>
    <div className="grid g2"><B t="Problem statement SIH26072">AI/ML based nowcasting of thunderstorm and lightning using atmospheric observations including multiple radars, satellite, lightning and model data. Theme: Disaster Management. Category: Software.</B>
      <B t="Team">STORMFORGE · Smart India Hackathon 2026.</B>
      <B t="Approach">Fuse radar, satellite, lightning and NWP inputs; produce short-term probabilistic risk zones; convert them into location-based warnings; learn from verified outcomes.</B>
      <B t="Current status">Working prototype on simulated data with a rule-based baseline. No trained model and no live feed is connected.</B>
      <B t="Limitations">Predictions are not guaranteed. Real IMD, MOSDAC/INSAT and lightning-network data need authorised access. District-level risk, satellite imagery, radar playback, analytics pages and SMS/email/push alerts are not built yet.</B>
      <B t="Future scope">ConvLSTM/CNN training on historical archives, calibrated confidence, optical-flow motion, real provider adapters, district-level maps, notification channels.</B></div></div>);
}
