export interface Tool {
    id: string;
    name: string;
    category: string;
    difficulty: "High" | "Medium" | "Low";
    bestFor: string;
    icon: string;
}

export const toolsData: Tool[] = [
    {
        "id": "t1",
        "name": "Cursor",
        "category": "Coding",
        "difficulty": "High",
        "bestFor": "Rapid Prototyping",
        "icon": "Code"
    },
    {
        "id": "t2",
        "name": "Midjourney",
        "category": "Visuals",
        "difficulty": "Medium",
        "bestFor": "Concept Art",
        "icon": "Image"
    },
    {
        "id": "t3",
        "name": "Perplexity",
        "category": "Research",
        "difficulty": "Low",
        "bestFor": "Deep Dives",
        "icon": "Search"
    },
    {
        "id": "t4",
        "name": "Runway",
        "category": "Video",
        "difficulty": "High",
        "bestFor": "Motion Graphics",
        "icon": "Video"
    }
];
