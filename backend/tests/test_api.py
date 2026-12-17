import pytest
from app import create_app

@pytest.fixture()
def client():
    app = create_app({"SQLALCHEMY_DATABASE_URI": "sqlite://", "TESTING": True})
    return app.test_client()

def token(c):
    c.post("/api/auth/register", json={"email": "t@x.io", "password": "longenough"})
    return {"Authorization": "Bearer " + c.post("/api/auth/login", json={"email": "t@x.io", "password": "longenough"}).json["token"]}

def test_health(client): assert client.get("/api/health").json["status"] == "ok"
def test_sources_never_claim_live(client): assert all(s["status"] == "DATA UNAVAILABLE" for s in client.get("/api/system/data-sources").json)
def test_nowcast_validation(client):
    cid = client.get("/api/radar/latest").json["cells"][0]["id"]
    assert client.post("/api/nowcast/run", json={"cell_id": cid, "horizon": "x"}).status_code == 422
    assert client.post("/api/nowcast/run", json={"cell_id": "nope"}).status_code == 404
    r = client.post("/api/nowcast/run", json={"cell_id": cid}).json
    assert r["calibrated_confidence"] is None and r["data_class"] == "SIMULATED"
def test_alert_auth_and_flow(client):
    assert client.post("/api/alerts", json={}).status_code == 401
    h = token(client)
    assert client.post("/api/alerts/generate", headers=h).status_code == 201
    a = client.get("/api/alerts").json["items"][0]
    assert client.patch(f"/api/alerts/{a['pk']}", headers=h, json={"status": "bogus"}).status_code == 422
    assert client.patch(f"/api/alerts/{a['pk']}", headers=h, json={"status": "acknowledged"}).json["status"] == "acknowledged"
def test_feedback_loop(client):
    h = token(client); cid = client.get("/api/radar/latest").json["cells"][0]["id"]
    pid = client.post("/api/nowcast/run", json={"cell_id": cid}).json["prediction_id"]
    assert client.post("/api/nowcast/feedback", headers=h, json={"prediction_id": pid, "observed": True}).status_code == 201
    assert client.get("/api/nowcast/verification").json["total"] == 1
def test_weather_validation(client): assert client.get("/api/weather/current?region=Mars").status_code == 422
