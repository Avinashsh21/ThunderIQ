from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime, timezone
from app.ml import baseline as B
from app.models import db, Prediction, Verification
from app.services import nowcast_service as NS
from app.utils.http import err
bp = Blueprint("nowcast", __name__, url_prefix="/api")

@bp.post("/nowcast/run")
def run():
    b = request.get_json(silent=True) or {}
    hz = b.get("horizon", "0-30")
    if hz not in B.HORIZONS: return err(f"horizon must be one of {list(B.HORIZONS)}", 422)
    cell = NS.find_cell(b.get("cell_id"))
    if not cell: return err("unknown cell_id", 404)
    r = NS.run_and_store(cell, hz); r["inferred_at"] = datetime.now(timezone.utc).isoformat()
    return jsonify(r)

@bp.get("/nowcast/results")
def results():
    page = max(int(request.args.get("page", 1)), 1); size = min(int(request.args.get("size", 20)), 100)
    q = Prediction.query.order_by(Prediction.created_at.desc()).paginate(page=page, per_page=size, error_out=False)
    return jsonify(items=[p.to_dict() for p in q.items], page=page, total=q.total)

@bp.get("/nowcast/status")
def status(): return jsonify(model=B.MODEL, horizons=list(B.HORIZONS), demo_mode=True)

@bp.post("/nowcast/feedback")
@jwt_required()
def feedback():
    b = request.get_json(silent=True) or {}
    p = db.session.get(Prediction, b.get("prediction_id") or 0)
    if not p: return err("prediction not found", 404)
    if not isinstance(b.get("observed"), bool): return err("observed must be true or false", 422)
    db.session.add(Verification(prediction_id=p.id, observed=b["observed"], note=(b.get("note") or "")[:300],
                                user_id=int(get_jwt_identity())))
    db.session.commit(); return jsonify(message="feedback recorded"), 201

@bp.get("/nowcast/verification")
def verification():
    rows = Verification.query.all(); n = len(rows)
    return jsonify(total=n, observed=sum(v.observed for v in rows),
                   note="Verification of simulated predictions only demonstrates the feedback loop.")

@bp.get("/risk/map")
def risk_map():
    hz = request.args.get("horizon", "0-30")
    if hz not in B.HORIZONS: return err("invalid horizon", 422)
    return jsonify(zones=NS.risk_map(hz), data_class="SIMULATED")

@bp.get("/risk/location")
def risk_loc():
    r = request.args.get("region", "")
    z = [x for x in NS.risk_map() if x["region"] == r]
    return jsonify(z[0]) if z else err("unknown region", 404)
