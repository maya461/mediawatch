import re
from typing import List, Dict

# Psychological trigger word lists — categorized
TRIGGER_WORDS = {
    "fear": [
        "danger", "threat", "crisis", "alarming", "devastating", "catastrophic",
        "deadly", "collapse", "terror", "horrifying", "nightmare", "destroy",
        "attack", "emergency", "disaster", "panic", "chaos", "explosion",
        "violence", "shocking", "brutal", "horrific", "extreme", "warning",
    ],
    "anger": [
        "outrage", "disgrace", "corrupt", "betrayal", "disgusting", "shameful",
        "unacceptable", "insane", "absurd", "ridiculous", "criminal", "fraud",
        "liar", "hypocrite", "pathetic", "weak", "failure", "incompetent",
        "stolen", "rigged", "cheating", "unfair", "injustice", "rage",
    ],
    "guilt": [
        "you should", "how could you", "everyone knows", "real people",
        "true patriots", "if you care", "don't you care", "wake up",
        "open your eyes", "stop ignoring", "you're part of the problem",
        "complicit", "silence is", "shame on",
    ],
    "tribal": [
        "us vs them", "they want", "they will", "these people", "our people",
        "real americans", "true believers", "the elite", "the establishment",
        "deep state", "mainstream media", "fake news", "they don't want you",
        "hidden truth", "what they won't tell you", "silenced",
    ],
}

# Phrases that indicate persuasion / emotional manipulation
MANIPULATION_PATTERNS = [
    r"\b(must|need to|have to)\b.{0,20}\b(act|stop|fight|resist|wake)\b",
    r"\b(everyone|nobody|always|never|all|none)\b",         # absolutist language
    r"\b(secret|hidden|suppressed|censored|banned)\b",      # conspiracy framing
    r"\b(breaking|urgent|alert|warning|exclusive)\b",       # urgency bait
    r"[!]{2,}",                                              # multiple exclamation marks
    r"\b(they|them|those people)\b.{0,30}\b(want|plan|trying)\b",  # othering
]


def detect_triggers(text: str) -> List[Dict]:
    """Find trigger phrases in text with their category and rough score."""
    found = []
    text_lower = text.lower()
    words_in_text = re.findall(r"\b\w+\b", text_lower)

    for category, word_list in TRIGGER_WORDS.items():
        for trigger in word_list:
            # Multi-word phrases
            if " " in trigger:
                if trigger in text_lower:
                    found.append({
                        "text": trigger,
                        "category": category,
                        "score": 0.85,
                    })
            else:
                if trigger in words_in_text:
                    found.append({
                        "text": trigger,
                        "category": category,
                        "score": 0.75,
                    })

    return found


def compute_manipulation_score(
    emotion_result: dict,
    toxicity_result: dict,
    bias_result: dict,
    trigger_phrases: List[Dict],
    text: str,
) -> dict:
    """
    Composite manipulation score based on:
    - Emotional intensity (fear/anger dominant)
    - Toxicity
    - Trigger word density
    - Absolutist/urgency language patterns
    """

    # Emotional component (40%)
    high_manipulation_emotions = {"anger", "fear", "disgust"}
    dominant = emotion_result.get("dominant_emotion", "neutral").lower()
    emotion_component = 70 if dominant in high_manipulation_emotions else 30

    # Try to get the dominant emotion score
    for e in emotion_result.get("emotions", []):
        if e["label"].lower() == dominant:
            emotion_component = e["score"] * 0.8 if dominant in high_manipulation_emotions else e["score"] * 0.3
            break

    # Toxicity component (25%)
    toxicity_component = toxicity_result.get("toxicity_score", 0)

    # Trigger density component (20%)
    word_count = max(len(text.split()), 1)
    trigger_density = min((len(trigger_phrases) / word_count) * 100 * 8, 100)

    # Pattern matching component (15%)
    pattern_hits = sum(1 for p in MANIPULATION_PATTERNS if re.search(p, text, re.IGNORECASE))
    pattern_component = min(pattern_hits * 15, 100)

    # Weighted composite
    score = (
        emotion_component * 0.40
        + toxicity_component * 0.25
        + trigger_density * 0.20
        + pattern_component * 0.15
    )

    score = round(min(score, 100), 1)

    if score >= 65:
        label = "High"
    elif score >= 35:
        label = "Moderate"
    else:
        label = "Low"

    return {
        "manipulation_score": score,
        "manipulation_label": label,
    }