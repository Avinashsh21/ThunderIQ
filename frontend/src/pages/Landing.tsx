import { Link } from "react-router-dom";
import { Radar, Satellite, Zap, CloudLightning, Map, BellRing } from "lucide-react";
const steps = [["Ingest", "Radar, satellite, lightning and NWP data arrive through provider adapters."], ["Align & check", "Timestamps normalised, grids aligned, quality-checked."],
  ["Fuse & infer", "Features combine into a storm-development probability."], ["Classify risk", "Probabilities map to LOW, MODERATE, HIGH or SEVERE."], ["Warn", "Plain-language, location-specific alerts with safety actions."]];
const cards = [[Radar, "Radar", "Reflectivity and storm-cell tracking"], [Satellite, "Satellite", "Cloud-top temperature and growth"], [Zap, "Lightning", "Strike density and trends"], [CloudLightning, "Model data", "Atmospheric instability (CAPE)"]] as const;
export default function Landing() {
  return (<>
    <section className="hero"><div>
      <p className="muted" style={{ fontWeight: 700, letterSpacing: 1 }}>SIH 2026 · SIH26072 · DISASTER MANAGEMENT</p>
      <h1>Every storm has a signal. We help you <em>see it coming.</em></h1>
      <p className="muted" style={{ fontSize: 17 }}>AI-powered thunderstorm and lightning nowcasting that turns atmospheric observations into actionable early warnings.</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}><Link className="btn" to="/dashboard">Explore live dashboard</Link><a className="btn ghost" href="#how">How ThunderIQ works</a></div>
      <p className="muted" style={{ fontSize: 12 }}>Prototype: all data shown is simulated.</p></div>
      <svg viewBox="0 0 400 400" role="img" aria-label="Animated radar sweep with simulated storm cells" style={{ width: "100%", maxWidth: 440 }}>
        <rect width="400" height="400" rx="20" fill="#0D1B2A" />{[60, 120, 180].map(r => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#1e3550" />)}
        <line x1="20" y1="200" x2="380" y2="200" stroke="#1e3550" /><line x1="200" y1="20" x2="200" y2="380" stroke="#1e3550" />
        <circle cx="260" cy="140" r="26" fill="#EF4444" opacity=".45" /><circle cx="150" cy="250" r="20" fill="#F59E0B" opacity=".45" /><circle cx="230" cy="285" r="14" fill="#FFD54A" opacity=".45" />
        <path d="M262 120 252 142h8l-3 14 12-18h-8z" fill="#FFD54A" />
        <g className="sweep"><path d="M200 200 L200 20 A180 180 0 0 1 330 70 Z" fill="#38A8F5" opacity=".18" /></g>
        <text x="20" y="388" fill="#F59E0B" fontSize="11" fontWeight="700">SIMULATED</text></svg></section>
    <div className="wrap grid">
      <h2>The problem</h2><div className="grid g2"><div className="card"><b>Limited warning time.</b><p className="muted">Storms develop quickly, and radar, satellite, lightning and model data are hard to combine. Warnings can be delayed or too broad to act on locally.</p></div>
        <div className="card"><b>Our approach.</b><p className="muted">Fuse several sources, estimate probability-based risk zones instead of yes/no calls, and learn from verified outcomes over time.</p></div></div>
      <h2 style={{ marginTop: 20 }}>Data sources</h2><div className="grid g3">{cards.map(([I, t, d]) => <div className="card" key={t}><I color="#38A8F5" /><h3 style={{ margin: "8px 0 2px" }}>{t}</h3><span className="muted">{d}</span></div>)}</div>
      <p className="muted">Real feeds (IMD, MOSDAC/INSAT, lightning networks) need authorised access and are not connected yet.</p>
      <h2 id="how" style={{ marginTop: 20 }}>How the nowcasting engine works</h2>
      <div className="grid g3">{steps.map(([t, d], i) => <div className="card" key={t}><span className="muted">Step {i + 1}</span><h3>{t}</h3><span className="muted">{d}</span></div>)}</div>
      <h2 style={{ marginTop: 20 }}>Who it helps</h2>
      <div className="grid g3">{[[Map, "Disaster management", "Situational awareness and response planning"], [BellRing, "Emergency services", "Location-specific severe-weather information"], [CloudLightning, "Farmers, transport, infrastructure", "Safer, weather-aware planning"]].map(([I, t, d]) => { const Ic = I as typeof Map; return <div className="card" key={t as string}><Ic color="#FFD54A" /><h3 style={{ margin: "8px 0 2px" }}>{t as string}</h3><span className="muted">{d as string}</span></div>; })}</div>
    </div>
    <footer className="wrap muted" style={{ borderTop: "1px solid var(--line)" }}>ThunderIQ · Predict the Storm. Protect the People. · Team STORMFORGE · Smart India Hackathon 2026 · Problem Statement SIH26072</footer>
  </>);
}
