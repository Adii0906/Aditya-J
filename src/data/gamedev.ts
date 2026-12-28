export type GameDevItem = {
  title: string;
  description: string;
  tags: string[];
  status: 'shipped' | 'building' | 'concept';
};

export const gameDevPhilosophy = {
  headline: 'I build tools for people who build worlds.',
  body: 'Game developers deserve better tooling. I spend my time at the intersection of agentic AI and game development — building MCP servers, plugin systems, and AI-powered workflows that make game creation faster and more intuitive. Not because it\'s trendy, but because I genuinely can\'t stop.',
};

export const gameDevItems: GameDevItem[] = [
  {
    title: 'Agentic Workflows for Game Assets',
    description:
      'Multi-agent pipelines that generate, validate, and optimize game assets using LLMs and specialized tools.',
    tags: ['LangGraph', 'Multi-Agent', 'Asset Pipeline'],
    status: 'building',
  },
  {
    title: 'Developer Experience Tools',
    description:
      'CLI tools and plugins that streamline the game dev workflow — from project scaffolding to automated testing.',
    tags: ['Python', 'CLI', 'Plugin Systems'],
    status: 'building',
  },
  {
    title: 'AI-Powered Game Logic',
    description:
      'LLM-driven systems that help generate game mechanics, NPC behavior trees, and dialogue systems.',
    tags: ['LLMs', 'RAG', 'Behavior Trees'],
    status: 'concept',
  },
];
