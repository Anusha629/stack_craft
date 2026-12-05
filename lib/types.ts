export const LEVELS = ["Basic", "Intermediate", "Advanced"] as const;

export type Level = (typeof LEVELS)[number];

export const LEVEL_INFO: Record<Level, string> = {
  Basic: "Core syntax and building blocks you use every day.",
  Intermediate: "Patterns that show up in real projects.",
  Advanced: "Internals and architecture for confident, scalable code.",
};

export type SectionSlug = "javascript" | "react" | "nextjs";

export type Flow = {
  title: string;
  steps: string[];
};

export type MemoryDiagram = {
  title: string;
  blocks: string[];
};

export type InterviewQA = {
  question: string;
  answer: string;
};

export type Topic = {
  id: string;
  level: Level;
  title: string;
  summary: string;
  notes: string[];
  code?: string;
  flow: Flow;
  diagram?: MemoryDiagram;
  interview?: InterviewQA;
};

export type Section = {
  slug: SectionSlug;
  name: string;
  shortName: string;
  language: string;
  tagline: string;
  description: string;
  topics: Topic[];
};
