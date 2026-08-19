from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:password@localhost:5432/mediawatch")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# Table definitions
from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from datetime import datetime


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class AnalysisHistory(Base):
    __tablename__ = "analysis_history"

    id = Column(Integer, primary_key=True, index=True)
    user_email = Column(String, index=True, nullable=True)  # nullable for anonymous
    text_snippet = Column(String(300))                       # first 300 chars
    full_text = Column(Text)
    manipulation_score = Column(Float)
    manipulation_label = Column(String)
    toxicity_score = Column(Float)
    bias_label = Column(String)
    dominant_emotion = Column(String)
    misinfo_score = Column(Float)
    summary = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)


def get_db():
    """Dependency — yields a DB session, closes after request."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_tables():
    Base.metadata.create_all(bind=engine)