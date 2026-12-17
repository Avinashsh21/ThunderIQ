# API (base `/api`, JSON). Write endpoints need `Authorization: Bearer <token>`.
| Method | Path | Notes |
|---|---|---|
| GET | /health | liveness |
| POST | /auth/register, /auth/login | rate limited; password 8+ chars |
| GET | /auth/profile | auth |
| GET | /dashboard/summary, /dashboard/status | |
| GET | /radar/latest, /radar/stations | simulated cells |
| GET | /satellite/latest, /satellite/channels | metadata only, no imagery |
| GET | /lightning/events | events + time series |
| GET | /weather/current?region= | one of the 6 demo regions |
| POST | /nowcast/run | `{cell_id, horizon: 0-30|30-60|60-120}` |
| GET | /nowcast/results, /nowcast/status | paginated (page,size) |
| POST | /nowcast/feedback | auth; `{prediction_id, observed}` |
| GET | /nowcast/verification | feedback counts |
| GET | /risk/map?horizon= , /risk/location?region= | |
| GET/POST | /alerts | filters status, region; page,size |
| GET/PATCH | /alerts/{id} | PATCH `{status: active|acknowledged|expired}` auth |
| POST | /alerts/generate | auth; alerts from current risk |
| GET | /analytics/storms, /analytics/lightning | synthetic |
| GET | /system/data-sources, /system/model-status | |
Errors: `{"error": "..."}` with 400/401/404/409/422/429.
