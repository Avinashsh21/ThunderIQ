# Setup
Backend: `cd backend && pip install -r requirements.txt && cp ../.env.example ../.env && python app.py` (SQLite works with no `.env`).
MySQL: `mysql -u root -p < database/schema.sql`, then set `DATABASE_URL`. (Skip `seed.sql` if you want the app to seed itself.)
Frontend dev: `cd frontend && npm install && npm run dev` (http://localhost:5173, proxies /api to :5000).
Single-server: `npm run build` in frontend, then run the backend; it serves `frontend/dist` at http://localhost:5000.
Tests: `cd backend && pytest`.
