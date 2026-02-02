export interface NewsItem {
    id: number;
    date: string;
    title: string;
    summary: string;
    category: string;
}

export const newsData: NewsItem[] = [
    {
        "id": 1,
        "date": "FEB 2026",
        "title": "The Reasoning Models Arrive",
        "summary": "New architecture moves beyond token prediction to multi-step reasoning chains. What this means for enterprise strategy.",
        "category": "Technology"
    },
    {
        "id": 2,
        "date": "JAN 2026",
        "title": "The Interface Dissolution",
        "summary": "Why screens are disappearing in favor of ambient computing and voice-first interaction layers.",
        "category": "Design"
    },
    {
        "id": 3,
        "date": "DEC 2025",
        "title": "Regulation Update: The EU AI Act",
        "summary": "Compliance strategies for the new transparency requirements affecting high-risk automated systems.",
        "category": "Policy"
    }
];
