from pydantic import BaseModel
from typing import List, Optional, Dict


class AnalyzeRequest(BaseModel):
    text: str
    user_id: Optional[int] = None


class EmotionResult(BaseModel):
    label: str
    score: float


class TriggerPhrase(BaseModel):
    text: str
    category: str   # "fear" | "anger" | "guilt" | "tribal"
    score: float


class AnalyzeResponse(BaseModel):
    manipulation_score: float          # 0–100
    manipulation_label: str            # Low / Moderate / High
    toxicity_score: float              # 0–100
    bias_label: str                    # Neutral / Left-leaning / Right-leaning
    bias_score: float                  # 0–100
    dominant_emotion: str
    emotions: List[EmotionResult]
    trigger_phrases: List[TriggerPhrase]
    misinfo_score: float               # 0–100
    misinfo_label: str
    shap_top_words: List[Dict]         # [{word, importance}]
    summary: str                       # 1-line plain-english explanation


class UserCreate(BaseModel):
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class HistoryItem(BaseModel):
    id: int
    text_snippet: str
    manipulation_score: float
    created_at: str