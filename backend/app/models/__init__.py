from datetime import datetime, timezone
from flask_sqlalchemy import SQLAlchemy
db = SQLAlchemy()
utcnow = lambda: datetime.now(timezone.utc)

class User(db.Model):
    __tablename__ = "users"
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(190), unique=True, nullable=False, index=True)
    pw_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=utcnow)

class Alert(db.Model):
    __tablename__ = "weather_alerts"
    id = db.Column(db.Integer, primary_key=True)
    region = db.Column(db.String(80), index=True)
    category = db.Column(db.String(40)); severity = db.Column(db.String(12))
    window = db.Column(db.String(12)); text = db.Column(db.Text)
    status = db.Column(db.String(16), default="active", index=True)
    data_class = db.Column(db.String(12), default="SIMULATED")
    issued_at = db.Column(db.DateTime, default=utcnow)
    def to_dict(self):
        return {"pk": self.id, "id": f"TIQ-{self.id:05d}", "region": self.region, "category": self.category,
            "severity": self.severity, "window": self.window, "text": self.text, "status": self.status,
            "data_class": self.data_class, "issued_at": self.issued_at.isoformat(), "verified": False}

class Prediction(db.Model):
    __tablename__ = "nowcast_predictions"
    id = db.Column(db.Integer, primary_key=True)
    cell_id = db.Column(db.String(24), index=True); region = db.Column(db.String(80))
    horizon = db.Column(db.String(10)); probability = db.Column(db.Float); risk = db.Column(db.String(12))
    model_version = db.Column(db.String(24)); data_class = db.Column(db.String(12))
    created_at = db.Column(db.DateTime, default=utcnow, index=True)
    def to_dict(self):
        return {"id": self.id, "cell_id": self.cell_id, "region": self.region, "horizon": self.horizon,
                "probability": self.probability, "risk": self.risk, "model_version": self.model_version,
                "data_class": self.data_class, "created_at": self.created_at.isoformat()}

class Verification(db.Model):
    """Feedback loop: did the predicted storm actually occur? Used for future retraining/calibration."""
    __tablename__ = "prediction_verifications"
    id = db.Column(db.Integer, primary_key=True)
    prediction_id = db.Column(db.Integer, db.ForeignKey("nowcast_predictions.id"), nullable=False, index=True)
    observed = db.Column(db.Boolean, nullable=False); note = db.Column(db.String(300))
    user_id = db.Column(db.Integer, db.ForeignKey("users.id")); created_at = db.Column(db.DateTime, default=utcnow)
