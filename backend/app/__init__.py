import os
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from app.config.settings import Config
from app.models import db, Alert
from app.routes import register_routes
from app.services import nowcast_service as NS

DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist"))

def create_app(config=None):
    app = Flask(__name__); app.config.from_object(Config)
    if config: app.config.update(config)
    CORS(app, origins=app.config["CORS_ORIGINS"]); db.init_app(app); JWTManager(app)
    register_routes(app)

    @app.errorhandler(404)
    def nf(e):
        from flask import request
        if request.path.startswith("/api/"): return jsonify(error="not found"), 404
        f = os.path.join(DIST, request.path.lstrip("/"))
        if request.path != "/" and os.path.isfile(f) and os.path.abspath(f).startswith(DIST): return send_from_directory(DIST, request.path.lstrip("/"))
        return send_from_directory(DIST, "index.html") if os.path.exists(os.path.join(DIST, "index.html")) else (jsonify(error="frontend not built; run npm run build in /frontend"), 404)
    @app.errorhandler(500)
    def se(e): app.logger.exception(e); return jsonify(error="internal server error"), 500

    @app.get("/")
    def root():
        if os.path.exists(os.path.join(DIST, "index.html")): return send_from_directory(DIST, "index.html")
        return jsonify(app="ThunderIQ API", hint="run the frontend (npm run dev) or build it (npm run build)")
    @app.get("/assets/<path:p>")
    def assets(p): return send_from_directory(os.path.join(DIST, "assets"), p)

    with app.app_context():
        db.create_all()
        if not Alert.query.count(): NS.generate_alerts()
    return app
