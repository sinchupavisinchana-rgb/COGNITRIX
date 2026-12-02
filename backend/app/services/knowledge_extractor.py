
import re
from collections import Counter

from sklearn.feature_extraction.text import TfidfVectorizer


def extract_entities(text: str) -> list:
    """Extract potential named entities and technical terms."""

    patterns = [
        r"\b[A-Z]{2,}(?:-[A-Z]+)*\b",
        r"\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,3}\b"
    ]

    entities = []

    for pattern in patterns:
        matches = re.findall(pattern, text)

        for match in matches:
            cleaned = match.strip()

            if len(cleaned) > 1 and cleaned not in entities:
                entities.append(cleaned)

    return entities[:50]


def extract_concepts(text: str, top_n: int = 15) -> list:
    """Extract important concepts using TF-IDF."""

    if not text.strip():
        return []

    vectorizer = TfidfVectorizer(
        stop_words="english",
        ngram_range=(1, 2),
        max_features=100,
        token_pattern=r"(?u)\b[a-zA-Z][a-zA-Z]+\b"
    )

    try:
        matrix = vectorizer.fit_transform([text])
    except ValueError:
        return []

    scores = matrix.toarray()[0]
    terms = vectorizer.get_feature_names_out()

    ranked = sorted(
        zip(terms, scores),
        key=lambda item: item[1],
        reverse=True
    )

    return [
        {
            "concept": term,
            "importance": round(float(score), 4)
        }
        for term, score in ranked[:top_n]
    ]


def analyze_document(text: str) -> dict:
    """Run the knowledge extraction pipeline."""

    entities = extract_entities(text)
    concepts = extract_concepts(text)

    return {
        "entities": entities,
        "concepts": concepts,
        "entity_count": len(entities),
        "concept_count": len(concepts),
        "status": "analysis_completed"
    }
