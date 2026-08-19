from fastapi import APIRouter, HTTPException, Depends, Request
from sqlalchemy.orm import Session
from models.schemas import AnalyzeRequest, AnalyzeResponse
from services.emotion_service import analyze_emotion
from services.toxicity_service import analyze_toxicity
from services.bias_service import analyze_bias
from services.manipulation_service import detect_triggers, compute_manipulation_score
from services.misinfo_service import analyze_misinfo
from services.explainer import get_top_words, generate_summary
from database.db import get_db
from database import crud

router = APIRouter(prefix="/analyze", tags=["analyze"])


def _get_current_user_optional(request: Request):
    """Extract user email from token if present — doesn't fail if missing."""
    from jose import jwt, JWTError
    import os
    auth = request.headers.get("Authorization", "")
    if not auth.startswith("Bearer "):
        return None
    token = auth.split(" ")[1]
    try:
        payload = jwt.decode(token, os.getenv("SECRET_KEY", "change-this"), algorithms=["HS256"])
        return payload.get("sub")
    except JWTError:
        return None


@router.post("/", response_model=AnalyzeResponse)
async def analyze_text(req: AnalyzeRequest, request: Request, db: Session = Depends(get_db)):
    text = req.text.strip()

    if not text:
        raise HTTPException(status_code=400, detail="Text cannot be empty.")
    if len(text) < 20:
        raise HTTPException(status_code=400, detail="Text is too short for meaningful analysis.")

    emotion_result = analyze_emotion(text)
    toxicity_result = analyze_toxicity(text)
    bias_result = analyze_bias(text)
    trigger_phrases = detect_triggers(text)
    misinfo_result = analyze_misinfo(text)

    manip_result = compute_manipulation_score(
        emotion_result, toxicity_result, bias_result, trigger_phrases, text
    )

    top_words = get_top_words(text)
    summary = generate_summary(
        manip_result["manipulation_score"],
        emotion_result["dominant_emotion"],
        trigger_phrases,
        bias_result["bias_label"],
    )

    response_data = dict(
        manipulation_score=manip_result["manipulation_score"],
        manipulation_label=manip_result["manipulation_label"],
        toxicity_score=toxicity_result["toxicity_score"],
        bias_label=bias_result["bias_label"],
        bias_score=bias_result["bias_score"],
        dominant_emotion=emotion_result["dominant_emotion"],
        emotions=emotion_result["emotions"],
        trigger_phrases=trigger_phrases,
        misinfo_score=misinfo_result["misinfo_score"],
        misinfo_label=misinfo_result["misinfo_label"],
        shap_top_words=top_words,
        summary=summary,
    )

    user_email = _get_current_user_optional(request)
    crud.save_analysis(db, response_data, text, user_email)

    return AnalyzeResponse(**response_data)


@router.get("/history")
async def get_history(request: Request, db: Session = Depends(get_db)):
    user_email = _get_current_user_optional(request)
    if user_email:
        items = crud.get_user_history(db, user_email)
    else:
        items = crud.get_recent_history(db, limit=10)

    return [
        {
            "id": item.id,
            "text_snippet": item.text_snippet,
            "manipulation_score": item.manipulation_score,
            "manipulation_label": item.manipulation_label,
            "dominant_emotion": item.dominant_emotion,
            "summary": item.summary,
            "created_at": item.created_at.isoformat(),
        }
        for item in items
    ]