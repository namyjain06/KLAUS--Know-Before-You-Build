import psycopg2
from urllib.parse import urlparse
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from backend.config import settings

def create_database_if_not_exists():
    try:
        url = urlparse(settings.DATABASE_URL)
        dbname = url.path[1:]
        user = url.username
        password = url.password
        host = url.hostname
        port = url.port or 5432

        # Connect to the default 'postgres' database
        conn = psycopg2.connect(
            dbname='postgres',
            user=user,
            password=password,
            host=host,
            port=port
        )
        conn.autocommit = True
        cursor = conn.cursor()
        
        # Check if the database exists
        cursor.execute("SELECT 1 FROM pg_catalog.pg_database WHERE datname = %s", (dbname,))
        exists = cursor.fetchone()
        if not exists:
            print(f"Database '{dbname}' does not exist. Creating database...")
            cursor.execute(f'CREATE DATABASE "{dbname}"')
            print(f"Database '{dbname}' created successfully.")
        else:
            print(f"Database '{dbname}' already exists.")
            
        cursor.close()
        conn.close()
    except Exception as e:
        print(f"Database pre-check or creation skipped: {e}")

from sqlalchemy import text
# Run database creation check
is_sqlite = False
db_url = settings.DATABASE_URL

if "postgresql" in db_url:
    try:
        create_database_if_not_exists()
        # Test connection briefly
        temp_engine = create_engine(db_url)
        with temp_engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        print("Connected to PostgreSQL successfully.")
    except Exception as pg_err:
        print(f"PostgreSQL connection failed ({pg_err}). Falling back to SQLite database for local runtime.")
        db_url = "sqlite:///./klaus_db.db"
        is_sqlite = True
else:
    is_sqlite = "sqlite" in db_url

if is_sqlite:
    engine = create_engine(db_url, connect_args={"check_same_thread": False})
else:
    engine = create_engine(db_url)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    # If SQLite, ensure foreign key support is enabled per connection
    if is_sqlite:
        try:
            db.execute(text("PRAGMA foreign_keys=ON"))
        except Exception:
            pass
    try:
        yield db
    finally:
        db.close()
