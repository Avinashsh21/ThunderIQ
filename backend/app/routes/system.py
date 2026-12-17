from flask import Blueprint, jsonify
from app.data_sources.providers import REGISTRY
from app.data_sources import simulated as S
from app.ml import baseline as B
bp = Blueprint("system", __name__, url_prefix="/api")

@bp.get("/health")
def health(): return jsonify(status="ok", demo_mode=True)
@bp.get("/system/data-sources")
def sources(): return jsonify([p.status() for p in REGISTRY])
@bp.get("/system/model-status")
def model(): return jsonify(B.MODEL)
@bp.get("/analytics/storms")
def storms(): return jsonify(monthly=S.monthly_storms(), data_class="SIMULATED",
                             note="Synthetic demonstration data, not a historical record.")
@bp.get("/analytics/lightning")
def lightning(): return jsonify(series=S.lightning_series(24), data_class="SIMULATED")
