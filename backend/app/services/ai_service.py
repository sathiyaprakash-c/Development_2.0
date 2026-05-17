def summarize_bug(title: str, description: str) -> dict:
    """Learning stub. Replace this with OpenAI/LangChain/RAG later."""
    text = f"{title}. {description}".strip()
    short = text[:180] + ("..." if len(text) > 180 else "")
    return {
        "summary": short or "No details available.",
        "recommended_priority": "high" if any(w in text.lower() for w in ["crash", "security", "payment", "data loss"]) else "medium",
        "next_steps": ["Reproduce the issue", "Collect logs/screenshots", "Assign owner", "Set target fix date"]
    }
