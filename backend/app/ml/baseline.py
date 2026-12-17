"""Baseline nowcast: transparent weighted rules over four inputs. NOT a trained model."""
MODEL = {"name": "rule-baseline", "version": "0.1-demo", "trained": False,
         "planned": ["ConvLSTM", "CNN feature extractor", "XGBoost classifier", "optical-flow motion"]}
HORIZONS = {"0-30": 1.0, "30-60": 0.85, "60-120": 0.65}   # illustrative decay, not measured skill
ADVICE = {"LOW": "No action needed.", "MODERATE": "Keep outdoor plans flexible and watch updates.",
          "HIGH": "Move indoors if storms approach. Avoid open ground and isolated trees.",
          "SEVERE": "Shelter in a sturdy building or hard-topped vehicle now."}

def level(p): return "SEVERE" if p >= .75 else "HIGH" if p >= .5 else "MODERATE" if p >= .25 else "LOW"

def run(cell, horizon="0-30"):
    clamp = lambda x: min(max(x, 0), 1)
    f = [("radar reflectivity", clamp((cell["reflectivity_dbz"] - 30) / 30), .35),
         ("cold cloud top (satellite)", clamp((-cell["cloud_top_temp_c"] - 30) / 40), .20),
         ("recent lightning", clamp(cell["lightning_count_30m"] / 100), .30),
         ("instability (NWP CAPE)", clamp(cell["cape_jkg"] / 3000), .15)]
    p = round(sum(v * w for _, v, w in f) * HORIZONS[horizon], 2)
    r = level(p); top = max(f, key=lambda x: x[1] * x[2])[0]
    return {"cell_id": cell["id"], "region": cell["region"], "horizon_min": horizon,
        "probability": p, "risk": r, "calibrated_confidence": None, "model": MODEL,
        "heading_deg": cell["heading_deg"], "speed_kmh": cell["speed_kmh"],
        "contributions": [{"input": n, "value": round(v, 2), "weight": w} for n, v, w in f],
        "missing_inputs": ["live radar", "live satellite", "live lightning network", "live NWP"],
        "explanation": (f"The score is a weighted sum of four inputs; {top} contributed most. "
            "All inputs are simulated, so this demonstrates the pipeline and is not a forecast."),
        "advice": ADVICE[r], "data_class": "SIMULATED"}
