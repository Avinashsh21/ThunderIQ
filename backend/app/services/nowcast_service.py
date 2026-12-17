from app.data_sources import simulated as S
from app.ml import baseline as B
from app.models import db, Prediction, Alert

def cells(): return S.storm_cells()
def find_cell(cid): return next((c for c in cells() if c["id"] == cid), None)

def run_and_store(cell, horizon):
    r = B.run(cell, horizon)
    p = Prediction(cell_id=cell["id"], region=cell["region"], horizon=horizon, probability=r["probability"],
                   risk=r["risk"], model_version=B.MODEL["version"], data_class="SIMULATED")
    db.session.add(p); db.session.commit(); r["prediction_id"] = p.id
    return r

def risk_map(horizon="0-30"):
    return [B.run(c, horizon) | {"lat": c["lat"], "lon": c["lon"]} for c in cells()]

def generate_alerts(horizon="0-30"):
    """Create demo alerts for MODERATE+ cells that have no active alert in that region yet."""
    made = []
    for r in risk_map(horizon):
        if r["risk"] == "LOW": continue
        if Alert.query.filter_by(region=r["region"], status="active").first(): continue
        a = Alert(region=r["region"], category="Lightning warning" if r["risk"] in ("HIGH", "SEVERE") else "Thunderstorm watch",
                  severity=r["risk"], window=horizon, text=f"Cell {r['cell_id']}: {r['advice']} (simulated demonstration)")
        db.session.add(a); made.append(a)
    db.session.commit(); return [a.to_dict() for a in made]
