from sqlalchemy.orm import Session
from database.db import AnalysisHistory, User
import bcrypt


# ── Password hashing — using bcrypt directly, no passlib ────

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


# ── User operations ──────────────────────────────────────────

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()


def create_user(db: Session, email: str, password: str):
    hashed = hash_password(password)
    user = User(email=email, hashed_password=hashed)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def verify_user_password(plain: str, hashed: str) -> bool:
    return verify_password(plain, hashed)


# ── Analysis history operations ──────────────────────────────

def save_analysis(db: Session, result: dict, full_text: str, user_email: str = None):
    record = AnalysisHistory(
        user_email=user_email,
        text_snippet=full_text[:300],
        full_text=full_text,
        manipulation_score=result.get("manipulation_score"),
        manipulation_label=result.get("manipulation_label"),
        toxicity_score=result.get("toxicity_score"),
        bias_label=result.get("bias_label"),
        dominant_emotion=result.get("dominant_emotion"),
        misinfo_score=result.get("misinfo_score"),
        summary=result.get("summary"),
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


def get_user_history(db: Session, user_email: str, limit: int = 20):
    return (
        db.query(AnalysisHistory)
        .filter(AnalysisHistory.user_email == user_email)
        .order_by(AnalysisHistory.created_at.desc())
        .limit(limit)
        .all()
    )


def get_recent_history(db: Session, limit: int = 20):
    return (
        db.query(AnalysisHistory)
        .order_by(AnalysisHistory.created_at.desc())
        .limit(limit)
        .all()
    )


def delete_history_item(db: Session, item_id: int, user_email: str):
    item = (
        db.query(AnalysisHistory)
        .filter(AnalysisHistory.id == item_id, AnalysisHistory.user_email == user_email)
        .first()
    )
    if item:
        db.delete(item)
        db.commit()
        return True
    return False