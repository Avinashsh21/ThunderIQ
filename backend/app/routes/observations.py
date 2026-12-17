from flask import Blueprint, jsonify, request
from app.data_sources import simulated as S
from app.models import Alert
from app.ml import baseline as B
from app.services import nowcast_service as NS
from app.utils.http import err
bp = Blueprint("obs", __name__, url_prefix="/api")

@bp.get("/dashboard/summary")
def summary():
    c = NS.cells(); l = S.lightning_events()
    return jsonify(updated_at=S.now().isoformat(), data_class="SIMULATED", active_cells=len(c),
        lightning_events_30m=len(l), high_risk_regions=sum(B.run(x)["risk"] in ("HIGH", "SEVERE") for x in c),
        areas_under_warning=Alert.query.filter_by(status="active").count(), sources_live=0, sources_total=4)

@bp.get("/dashboard/status")
def status(): return jsonify(demo_mode=True, model=B.MODEL, updated_at=S.now().isoformat())

@bp.get("/radar/latest")
def radar(): return jsonify(cells=NS.cells(), data_class="SIMULATED")

@bp.get("/radar/stations")
def stations(): return jsonify([{"id": "SIM-R1", "name": "Simulated radar (no real station connected)", "data_class": "SIMULATED"}])

@bp.get("/satellite/channels")
def channels(): return jsonify(S.SATELLITE_CHANNELS)

@bp.get("/satellite/latest")
def satellite():
    return jsonify(observed_at=S.now().isoformat(), data_class="SIMULATED", image=None,
        convective_regions=[{"region": c["region"], "cloud_top_temp_c": c["cloud_top_temp_c"]} for c in NS.cells()])

@bp.get("/lightning/events")
def lightning(): return jsonify(events=S.lightning_events(), series=S.lightning_series(), data_class="SIMULATED")

@bp.get("/weather/current")
def weather():
    region = request.args.get("region", "")
    if region not in S.REGIONS: return err(f"region must be one of {list(S.REGIONS)}", 422)
    cell = next(c for c in NS.cells() if c["region"] == region)
    return jsonify(weather=S.weather(region), nowcast=B.run(cell))
