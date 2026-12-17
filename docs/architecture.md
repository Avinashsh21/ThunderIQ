# Architecture
Providers (`app/data_sources`) -> services (`app/services`) -> ML (`app/ml`) -> REST routes (`app/routes`) -> React app.

- **Providers:** `providers.py` registers IMD radar, INSAT/MOSDAC, lightning network and NWP. None are implemented; each reports
  `DATA UNAVAILABLE` with a reason. `simulated.py` is the only working source and every record carries `data_class: SIMULATED`.
- **Nowcast:** `ml/baseline.py` fuses radar reflectivity, cloud-top temperature, lightning count and CAPE with fixed weights.
  Output is a probability, a risk class, per-input contributions, missing inputs and a plain-language explanation. No calibrated confidence.
- **Feedback loop:** users record whether a predicted storm occurred (`prediction_verifications`) for future calibration/retraining.
- **Alerts:** generated from risk output, stored in `weather_alerts`. No SMS/email/push is sent; `user_notifications` is reserved for that.
- **Database:** SQLAlchemy; MySQL via `DATABASE_URL`, SQLite fallback. `database/schema.sql` holds the full 13-table design.
- **Deck vs. build:** the SIH idea deck lists FastAPI/PostgreSQL/OpenLayers; this build follows the project brief (Flask/MySQL/Leaflet).
