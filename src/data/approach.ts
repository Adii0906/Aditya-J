export type ApproachItem = {
  title: string;
  description: string;
  tags: string[];
};

export const approachItems: ApproachItem[] = [
  {
    title: 'Agentic AI Systems',
    description:
      'Multi-step LLM workflows that do actual work. Not chatbots — agents with tools, memory, and decision-making wired through LangGraph.',
    tags: ['LangGraph', 'LangChain', 'Tool Use', 'RAG'],
  },
  {
    title: 'Developer Tools',
    description:
      'CLI tools, browser extensions, PyPI packages. Things developers install and keep using. I care about the experience of using a tool, not just whether it runs.',
    tags: ['Python', 'TypeScript', 'CLI', 'Extensions'],
  },
  {
    title: 'Full-Stack When Needed',
    description:
      'React and Next.js for the frontend, FastAPI and Python for the backend. I pick the stack that fits the problem, not the other way around.',
    tags: ['React', 'Next.js', 'FastAPI', 'REST APIs'],
  },
];
