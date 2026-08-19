from transformers import pipeline
from functools import lru_cache


@lru_cache(maxsize=1)
def get_toxicity_pipeline():
    return pipeline(
        "text-classification",
        model="unitary/toxic-bert",
        truncation=True,
        max_length=512,
    )


def analyze_toxicity(text: str) -> dict:
    """
    Returns toxicity score 0–100.
    toxic-bert outputs label TOXIC / NON_TOXIC with confidence.
    """
    pipe = get_toxicity_pipeline()
    result = pipe(text[:2000])[0]

    if result["label"] == "toxic":
        score = round(result["score"] * 100, 1)
    else:
        score = round((1 - result["score"]) * 100, 1)

    return {
        "toxicity_score": score,
        "toxicity_label": "High" if score > 65 else "Moderate" if score > 35 else "Low",
    }