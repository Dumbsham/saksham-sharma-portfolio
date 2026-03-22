export type SkillCategory = {
  name: string;
  iconName: string;
  skills: string[];
};

export const categories: SkillCategory[] = [
  {
    name: "LLM & Fine-tuning",
    iconName: "Brain",
    skills: ["PyTorch", "HuggingFace", "LoRA", "QLoRA", "PEFT", "LLaMA", "Gemma", "Mistral", "Unsloth"]
  },
  {
    name: "RAG & Agentic AI",
    iconName: "Network",
    skills: ["LangChain", "LangGraph", "LlamaIndex", "ChromaDB", "Pinecone", "CrewAI", "MCP", "Tavily", "Embeddings"]
  },
  {
    name: "MLOps & Deployment",
    iconName: "Server",
    skills: ["Docker", "MLflow", "W&B", "DVC", "FastAPI", "GitHub Actions", "HuggingFace Spaces", "GCP Vertex AI", "AWS Bedrock"]
  },
  {
    name: "Deep Learning",
    iconName: "Layers",
    skills: ["CNNs", "Transformers", "RNNs", "LSTM", "Attention Mechanism", "ViT", "TensorFlow", "Keras", "scikit-learn"]
  },
  {
    name: "Languages & Tools",
    iconName: "Code2",
    skills: ["Python", "C++", "JavaScript", "SQL", "Git", "Linux", "Postman", "VS Code"]
  },
  {
    name: "Currently Learning",
    iconName: "BookOpen",
    skills: ["Kubernetes", "AWS SageMaker", "Multimodal Models", "RLHF", "Reinforcement Learning"]
  }
];

export const tickerSkills = [
  "PyTorch", "TensorFlow", "Next.js", "Docker", "AWS", "GCP", "Python",
  "LLaMA", "LangChain", "RAG", "CrewAI", "TypeScript", "FastAPI", "HuggingFace",
  "React", "Tailwind", "PostgreSQL", "MongoDB", "Linux", "Git", "ChromaDB", "Fine-tuning"
];
