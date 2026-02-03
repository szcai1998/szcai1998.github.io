export interface NewsItem {
    id: number;
    year: string;
    title: string;
    summary: string;
    category: string;
}

export const newsData: NewsItem[] = [
    {
        id: 5,
        year: "2026",
        title: "The Age of Reasoning",
        summary: "Models move beyond prediction to multi-step reasoning ('System 2' thinking), enabling complex problem-solving without constant human hand-holding.",
        category: "Current Era"
    },
    {
        id: 4,
        year: "2024",
        title: "Agentic Workflows",
        summary: "The shift from 'chatbots' to 'agents' that can use tools, browse the web, and execute multi-step tasks. The 'Centaur' methodology becomes essential.",
        category: "Paradigm Shift"
    },
    {
        id: 3,
        year: "2022",
        title: "ChatGPT & RLHF",
        summary: "OpenAI releases ChatGPT, combining Large Language Models with Reinforcement Learning from Human Feedback. The interface lowered the barrier to entry for everyone.",
        category: "Consumer Adoption"
    },
    {
        id: 2,
        year: "2020",
        title: "GPT-3 & Few-Shot Learning",
        summary: "The realization that massive scale allows models to learn new tasks with just a few examples, removing the need for fine-tuning for every specific task.",
        category: "Scale"
    },
    {
        id: 1,
        year: "2017",
        title: "Attention Is All You Need",
        summary: "Google researchers publish the Transformer paper, introducing the architecture that would become the foundation for all modern Generative AI.",
        category: "The Origin"
    }
];
