# ThunderIQ — Predict the Storm. Protect the People.
Team **STORMFORGE** · Smart India Hackathon 2026 · Problem Statement **SIH26072** (AI/ML nowcasting of thunderstorm and lightning using radar, satellite, lightning and model data).

> **Prototype status.** All weather data is **SIMULATED** and labelled so throughout the UI. No real radar, satellite, lightning or NWP feed is connected,
> and no ML model is trained: the nowcast is a transparent weighted-rule baseline. Nothing here is a real forecast or warning.

## Features (built and tested)
- **Landing page**, **Command Center** (Leaflet map of India, storm cells, lightning strikes, movement vectors, layer toggles, lightning time window, cell inspector, alerts, data-source status),
  **AI Nowcasting** (run analysis per cell and horizon, probability, per-input contributions, missing inputs, plain-language explanation, advice, regional risk table),
  **Lightning tracking** (counts, type split, active regions, 6-hour chart, strike map), **Alerts** (filter, search, acknowledge/expire, generate from risk),
  **Public Portal** (plain-language risk per state), **Safety guidelines**, **About**, **Sign in / Register**.
- **Feedback loop** from the SIH deck: signed-in users record whether a predicted storm occurred (`/api/nowcast/feedback`) for future calibration.
- **Backend:** Flask REST API, JWT auth with hashed passwords, input validation, pagination, central error handling, rate-limited auth, provider registry that honestly reports `DATA UNAVAILABLE`.
- **Tests:** 6 backend tests (`pytest`); frontend type-checks and builds; all pages load in a browser without JS errors.

## Not built yet
Dedicated Radar, Satellite, Risk-map and Historical-analytics pages; district boundaries/polygons; radar/satellite imagery; real provider adapters;
trained ConvLSTM/CNN/XGBoost models; SMS/email/push delivery; DB migrations (tables auto-create; `database/schema.sql` holds the full 13-table design, of which 4 tables are used);
Tailwind/shadcn (plain CSS is used). Satellite and analytics endpoints exist but return metadata / synthetic series only.

## Quick start
```
cd backend
pip install -r requirements.txt
python app.py            # http://localhost:5000 (serves the pre-built frontend in frontend/dist; SQLite by default)
```
Hot-reload development: `cd frontend && npm install && npm run dev` (http://localhost:5173, proxies `/api` to :5000). Rebuild with `npm run build`.
Map base tiles need internet access.

## MySQL
`mysql -u root -p < database/schema.sql`, copy `.env.example` to `.env`, set `DATABASE_URL=mysql+pymysql://user:pass@localhost:3306/thunderiq` and a strong `JWT_SECRET_KEY`.

## Layout
`frontend/` React + Vite + TypeScript · `backend/app/{routes,models,services,ml,data_sources,utils,config}` · `database/` · `models/` · `docs/` (architecture, API, setup).

## Note on the SIH deck
The deck lists FastAPI/PostgreSQL/OpenLayers; this build follows the project brief (Flask/MySQL/Leaflet). Say if you want the deck's stack instead.
