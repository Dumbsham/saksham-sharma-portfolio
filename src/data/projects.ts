export type Project = {
  id: string;
  title: string;
  description: string;
  tag: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  comingSoon?: boolean;
};

export const projects: Project[] = [
  {
    id: "p1",
    title: "Hinglish Customer Support Agent",
    tag: "LLM Fine-tuning",
    description: "Fine-tuned LLaMA 3.1 7B using QLoRA on Hinglish customer support dataset. Built RAG pipeline with ChromaDB for product knowledge retrieval. Deployed via FastAPI + Docker on HuggingFace.",
    stack: ["PyTorch", "QLoRA", "ChromaDB", "FastAPI", "Docker", "HuggingFace"],
    comingSoon: true,
  },
  {
    id: "p2",
    title: "LLM Indian Language Benchmark",
    tag: "Research + Evaluation",
    description: "Open-source evaluation framework comparing GPT-4o, Claude 3.5, LLaMA 3.1, and Gemma 2 on Hindi QA and Hinglish code-switching tasks. Live leaderboard hosted on HuggingFace Spaces.",
    stack: ["Python", "HuggingFace", "Streamlit", "IndicGLUE", "API Integration"],
    comingSoon: true,
  },
  {
    id: "p3",
    title: "Autonomous Research Agent",
    tag: "Agentic AI",
    description: "Multi-agent system using LangGraph + CrewAI that autonomously researches any topic, writes structured reports, and fact-checks output. Exposed via FastAPI + MCP server.",
    stack: ["LangGraph", "CrewAI", "Tavily", "FastAPI", "Docker", "MCP"],
    comingSoon: true,
  },
  {
    id: "p4",
    title: "AI for Bharat Hackathon App",
    tag: "Hackathon — Top Innovator",
    description: "Shortlisted as Top Innovator in prototype phase. Built full-stack AI application using AWS Bedrock and GCP Vertex AI for Indian language understanding.",
    stack: ["AWS Bedrock", "GCP Vertex AI", "React", "FastAPI", "LangChain"],
    githubUrl: "#",
    liveUrl: "https://www.saksham-ai.online",
  },
];