from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from app.models import db, User
from app.utils.http import err, rate_limit
bp = Blueprint("auth", __name__, url_prefix="/api/auth")

@bp.post("/register")
@rate_limit(10)
def register():
    b = request.get_json(silent=True) or {}
    e, p = (b.get("email") or "").strip().lower(), b.get("password") or ""
    if "@" not in e or len(p) < 8: return err("valid email and 8+ character password required", 422)
    if User.query.filter_by(email=e).first(): return err("email already registered", 409)
    db.session.add(User(email=e, pw_hash=generate_password_hash(p))); db.session.commit()
    return jsonify(message="registered"), 201

@bp.post("/login")
@rate_limit(10)
def login():
    b = request.get_json(silent=True) or {}
    u = User.query.filter_by(email=(b.get("email") or "").strip().lower()).first()
    if not u or not check_password_hash(u.pw_hash, b.get("password") or ""): return err("invalid credentials", 401)
    return jsonify(token=create_access_token(identity=str(u.id)), email=u.email)

@bp.get("/profile")
@jwt_required()
def profile():
    u = db.session.get(User, int(get_jwt_identity()))
    return jsonify(email=u.email, created_at=u.created_at.isoformat())
