from transformers import pipeline
from functools import lru_cache


@lru_cache(maxsize=1)
def get_bias_pipeline():
    # cardiffnlp sentiment on social text — label_0=neg, label_1=neutral, label_2=pos
    return pipeline(
        "text-classification",
        model="cardiffnlp/twitter-roberta-base-sentiment",
        truncation=True,
        max_length=512,
        top_k=None,
    )


# Label mapping for the cardiffnlp model
LABEL_MAP = {
    "LABEL_0": "negative",
    "LABEL_1": "neutral",
    "LABEL_2": "positive",
}


def analyze_bias(text: str) -> dict:
    """
    Uses sentiment skew as a proxy for emotional bias direction.
    Strong negative = likely fear/anger framing.
    Strong positive = likely hype/promotional framing.
    Neutral = balanced.
    """
    pipe = get_bias_pipeline()
    results = pipe(text[:2000])[0]

    scores = {LABEL_MAP[r["label"]]: r["score"] for r in results}

    neg = scores.get("negative", 0)
    pos = scores.get("positive", 0)
    neu = scores.get("neutral", 0)

    # Determine bias direction
    if neu > 0.55:
        bias_label = "Neutral"
        bias_score = round(neu * 100, 1)
    elif neg > pos:
        bias_label = "Negative framing"
        bias_score = round(neg * 100, 1)
    else:
        bias_label = "Positive framing"
        bias_score = round(pos * 100, 1)

    return {
        "bias_label": bias_label,
        "bias_score": bias_score,
        "raw_scores": {k: round(v * 100, 1) for k, v in scores.items()},
    }