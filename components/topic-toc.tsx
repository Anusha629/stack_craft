import Link from 'next/link'
import { LEVELS, type Topic } from '@/lib/types'

export function TopicToc({ topics }: { topics: Topic[] }) {
  return (
    <nav aria-label="Topics in this section" className="lg:sticky lg:top-24 lg:self-start">
      {LEVELS.map((level) => {
        const levelTopics = topics.filter((topic) => topic.level === level)
        return (
          <div key={level} className="mb-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent-ink">
              {level}
            </p>
            <ul className="space-y-1">
              {levelTopics.map((topic) => (
                <li key={topic.id}>
                  <Link
                    href={`#${topic.id}`}
                    className="block rounded-md border-l-2 border-transparent py-1.5 pl-3 text-sm text-muted-foreground transition hover:border-accent-ink hover:text-foreground"
                  >
                    {topic.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}
