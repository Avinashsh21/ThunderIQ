from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required
from app.models import db, Alert
from app.services import nowcast_service as NS
from app.utils.http import err
bp = Blueprint("alerts", __name__, url_prefix="/api/alerts")
STATUSES = ("active", "acknowledged", "expired")

@bp.get("")
def listing():
    q = Alert.query.order_by(Alert.issued_at.desc())
    if request.args.get("status"): q = q.filter_by(status=request.args["status"])
    if request.args.get("region"): q = q.filter_by(region=request.args["region"])
    page = max(int(request.args.get("page", 1)), 1); size = min(int(request.args.get("size", 50)), 200)
    p = q.paginate(page=page, per_page=size, error_out=False)
    return jsonify(items=[a.to_dict() for a in p.items], page=page, total=p.total)

@bp.get("/<int:i>")
def one(i):
    a = db.session.get(Alert, i); return jsonify(a.to_dict()) if a else err("not found", 404)

@bp.post("")
@jwt_required()
def create():
    b = request.get_json(silent=True) or {}
    if not all(b.get(k) for k in ("region", "category", "severity", "text")): return err("region, category, severity, text required", 422)
    if b["severity"] not in ("LOW", "MODERATE", "HIGH", "SEVERE"): return err("invalid severity", 422)
    a = Alert(region=b["region"], category=b["category"], severity=b["severity"], text=b["text"], window=b.get("window", "0-30"))
    db.session.add(a); db.session.commit(); return jsonify(a.to_dict()), 201

@bp.post("/generate")
@jwt_required()
def generate(): return jsonify(created=NS.generate_alerts()), 201

@bp.patch("/<int:i>")
@jwt_required()
def patch(i):
    a = db.session.get(Alert, i)
    if not a: return err("not found", 404)
    s = (request.get_json(silent=True) or {}).get("status")
    if s not in STATUSES: return err(f"status must be one of {STATUSES}", 422)
    a.status = s; db.session.commit(); return jsonify(a.to_dict())
