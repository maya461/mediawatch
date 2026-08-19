"""
Lightweight explainability — finds the most "impactful" words
using TF-IDF style importance on the trigger + emotion signals.

Full SHAP on transformers is very slow for a web API.
This gives a fast, honest approximation for the dashboard.
For a deeper version, you can swap in shap.Explainer with a smaller model.
"""

import re
from collections import Counter
from typing import List, Dict

# Words we consider semantically important (not just frequency)
IMPORTANCE_BOOST_WORDS = {
    "danger", "threat", "crisis", "outrage", "corrupt", "shocking",
    "breaking", "urgent", "secret", "hidden", "they", "everyone",
    "never", "always", "must", "war", "attack", "collapse", "fraud",
    "devastating", "catastrophic", "disgrace", "betrayal", "exclusive",
}

STOPWORDS = {
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to",
    "for", "of", "with", "by", "from", "is", "it", "this", "that",
    "was", "are", "be", "been", "have", "has", "had", "not", "as",
    "its", "i", "we", "you", "he", "she", "they", "what", "which",
    "who", "about", "into", "than", "more", "so", "if", "up", "out",
    "their", "our", "your", "his", "her", "also", "will", "can",
}


def get_top_words(text: str, n: int = 10) -> List[Dict]:
    """
    Returns top N most 'important' words for the manipulation analysis.
    Combines frequency × importance boost for a fast proxy to SHAP.
    """
    words = re.findall(r"\b[a-z]{3,}\b", text.lower())
    words = [w for w in words if w not in STOPWORDS]

    freq = Counter(words)
    total = max(sum(freq.values()), 1)

    scored = []
    for word, count in freq.items():
        base_score = count / total
        boost = 3.5 if word in IMPORTANCE_BOOST_WORDS else 1.0
        scored.append({"word": word, "importance": round(base_score * boost * 100, 2)})

    # Sort by importance, take top N
    scored.sort(key=lambda x: x["importance"], reverse=True)
    return scored[:n]


def generate_summary(manipulation_score: float, dominant_emotion: str, trigger_phrases: list, bias_label: str) -> str:
    """Plain-english one-liner explanation."""
    level = "highly manipulative" if manipulation_score >= 65 else "moderately manipulative" if manipulation_score >= 35 else "relatively neutral"

    trigger_count = len(trigger_phrases)
    trigger_note = f" with {trigger_count} psychological trigger phrase{'s' if trigger_count != 1 else ''}" if trigger_count else ""

    emotion_note = f", primarily triggering {dominant_emotion}" if dominant_emotion not in ("neutral", "joy") else ""

    return f"This content appears {level}{trigger_note}{emotion_note}. Framing: {bias_label}."