import os
from dotenv import load_dotenv
load_dotenv(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".env"))

class Config:
    # MySQL: mysql+pymysql://user:pass@localhost:3306/thunderiq  (SQLite fallback for quick local runs)
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL", "sqlite:///thunderiq.db")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-only-change-me-dev-only-change-me")
    DEMO_MODE = os.getenv("DEMO_MODE", "true").lower() == "true"
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")
    JWT_ACCESS_TOKEN_EXPIRES = 60 * 60 * 8
