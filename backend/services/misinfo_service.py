from transformers import pipeline
from functools import lru_cache


@lru_cache(maxsize=1)
def get_zeroshot_pipeline():
    return pipeline(
        "zero-shot-classification",
        model="facebook/bart-large-mnli",
    )


# Candidate labels that indicate suspicious narrative patterns
MISINFO_LABELS = [
    "misinformation",
    "unverified claim",
    "factual and accurate",
    "conspiracy theory",
    "exaggerated claim",
]


def analyze_misinfo(text: str) -> dict:
    """
    Uses zero-shot classification to detect suspicious narrative patterns.
    NOT full fact-checking — flags structural red flags only.
    """
    pipe = get_zeroshot_pipeline()

    # Limit to first 1000 chars to stay within limits
    result = pipe(text[:1000], candidate_labels=MISINFO_LABELS, multi_label=False)

    label_scores = dict(zip(result["labels"], result["scores"]))

    # "factual and accurate" reduces suspicion; others raise it
    factual_score = label_scores.get("factual and accurate", 0)
    suspicious_score = 1 - factual_score

    misinfo_score = round(suspicious_score * 100, 1)

    # Top suspicious label
    suspicious_labels = [l for l in result["labels"] if l != "factual and accurate"]
    top_label = max(suspicious_labels, key=lambda l: label_scores[l])

    return {
        "misinfo_score": misinfo_score,
        "misinfo_label": top_label if misinfo_score > 50 else "No significant indicators",
    }