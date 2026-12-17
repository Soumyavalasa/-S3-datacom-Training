from sqlalchemy import create_engine, text
from sqlalchemy.orm import declarative_base, sessionmaker

SERVER_URL = "mysql+pymysql://root:root@localhost:3306"
DATABASE_URL = f"{SERVER_URL}/student_new"

# Create the database if it doesn't exist
server_engine = create_engine(SERVER_URL)
with server_engine.connect() as conn:
    conn.execute(text("CREATE DATABASE IF NOT EXISTS student_new"))
server_engine.dispose()

engine = create_engine(DATABASE_URL, echo=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()