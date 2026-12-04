import { javascriptTopics } from '@/lib/content/javascript';
import { nextjsTopics } from '@/lib/content/nextjs';
import { reactTopics } from '@/lib/content/react';
import type { Section, SectionSlug } from '@/lib/types';

export const sections: Section[] = [
  {
    slug: 'javascript',
    name: 'JavaScript',
    shortName: 'JS',
    language: 'JavaScript',
    tagline: 'The language behind every modern web app.',
    description:
      'Start with variables and functions, then master arrays, closures, async code, the event loop and prototypes.',
    topics: javascriptTopics,
  },
  {
    slug: 'react',
    name: 'React',
    shortName: 'React',
    language: 'JSX',
    tagline: 'Build interactive interfaces from reusable components.',
    description:
      'Learn JSX, state, effects, context and performance patterns that keep React apps fast and maintainable.',
    topics: reactTopics,
  },
  {
    slug: 'nextjs',
    name: 'Next.js',
    shortName: 'Next.js',
    language: 'TypeScript',
    tagline: 'The full-stack React framework for production apps.',
    description:
      'Routing, server and client components, data fetching, server actions, rendering modes and deployment.',
    topics: nextjsTopics,
  },
];

export function getSection(slug: string): Section | undefined {
  return sections.find((section) => section.slug === slug);
}

export function getSectionPosition(slug: SectionSlug): number {
  return sections.findIndex((section) => section.slug === slug);
}
