"""Deterministic SIMULATED observations. Nothing here is a real observation."""
import math, random
from datetime import datetime, timedelta, timezone

DATA_CLASS = "SIMULATED"
REGIONS = {"Rajasthan": (26.9, 73.8), "Gujarat": (22.6, 72.6), "Maharashtra": (19.4, 75.0),
           "Delhi": (28.6, 77.2), "Uttar Pradesh": (26.8, 80.9), "Bihar": (25.6, 85.1)}

def now():
    t = datetime.now(timezone.utc).replace(second=0, microsecond=0)
    return t - timedelta(minutes=t.minute % 10)   # stable 10-minute step

def storm_cells():
    rng = random.Random(26072); t = now(); out = []
    for i, (name, (lat, lon)) in enumerate(REGIONS.items()):
        dbz = rng.randint(34, 62)
        out.append({"id": f"SIM-C{i+1:02d}", "region": name,
            "lat": round(lat + rng.uniform(-.5, .5), 3), "lon": round(lon + rng.uniform(-.6, .6), 3),
            "detected_at": (t - timedelta(minutes=rng.randint(5, 50))).isoformat(),
            "heading_deg": rng.choice([45, 90, 135, 270, 315]), "speed_kmh": rng.randint(15, 45),
            "reflectivity_dbz": dbz, "cloud_top_temp_c": -rng.randint(40, 72),
            "lightning_count_30m": rng.randint(0, 140), "cape_jkg": rng.randint(800, 3200),
            "intensity": "severe" if dbz >= 55 else "strong" if dbz >= 45 else "moderate",
            "data_class": DATA_CLASS})
    return out

def lightning_events():
    rng = random.Random(7); t = now(); ev = []
    for c in storm_cells():
        for _ in range(min(c["lightning_count_30m"], 25)):
            ev.append({"id": f"SIM-L{len(ev)+1:04d}", "lat": round(c["lat"] + rng.gauss(0, .12), 4),
                "lon": round(c["lon"] + rng.gauss(0, .12), 4), "region": c["region"],
                "time": (t - timedelta(minutes=rng.uniform(0, 30))).isoformat(),
                "type": rng.choice(["cloud-to-ground", "intra-cloud"]), "data_class": DATA_CLASS})
    return ev

def lightning_series(hours=6):
    rng = random.Random(11); t = now(); n = hours * 6
    return [{"time": (t - timedelta(minutes=10 * (n - x))).isoformat(),
             "strikes": max(0, int(40 * math.sin(x / 9) ** 2 + rng.randint(0, 8))), "data_class": DATA_CLASS}
            for x in range(n + 1)]

def weather(region):
    rng = random.Random(region)
    return {"region": region, "temp_c": rng.randint(24, 38), "humidity_pct": rng.randint(45, 90),
            "wind_kmh": rng.randint(8, 35), "rain_mm_h": round(rng.uniform(0, 12), 1), "data_class": DATA_CLASS}

def monthly_storms():
    rng = random.Random(5); m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
    w = [1, 1, 3, 6, 9, 14, 18, 17, 11, 5, 2, 1]
    return [{"month": a, "storm_days": b + rng.randint(0, 3), "data_class": DATA_CLASS} for a, b in zip(m, w)]

SATELLITE_CHANNELS = [{"id": "IR1", "name": "Infrared (10.8 µm)"}, {"id": "VIS", "name": "Visible"},
                      {"id": "WV", "name": "Water vapour"}]
