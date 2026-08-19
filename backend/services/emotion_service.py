from transformers import pipeline
from functools import lru_cache

# Loaded once, reused for all requests
@lru_cache(maxsize=1)
def get_emotion_pipeline():
    return pipeline(
        "text-classification",
        model="j-hartmann/emotion-english-distilroberta-base",
        top_k=None,
        truncation=True,
        max_length=512,
    )


def analyze_emotion(text: str) -> dict:
    """
    Returns dominant emotion + all emotion scores.
    Model outputs: anger, disgust, fear, joy, neutral, sadness, surprise
    """
    pipe = get_emotion_pipeline()

    # Model has 512 token limit — truncate long texts cleanly
    results = pipe(text[:2000])  # characters, not tokens; safe buffer

    # results is a list of [{"label": ..., "score": ...}, ...]
    emotions = sorted(results[0], key=lambda x: x["score"], reverse=True)
    dominant = emotions[0]["label"]

    return {
        "dominant_emotion": dominant,
        "emotions": [{"label": e["label"], "score": round(e["score"] * 100, 1)} for e in emotions],
    }