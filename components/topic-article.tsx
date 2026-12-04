import { CodeBlock } from '@/components/code-block'
import { FlowDiagram } from '@/components/flow-diagram'
import type { Topic } from '@/lib/types'

type TopicArticleProps = {
  topic: Topic
  number: number
  language: string
}

export function TopicArticle({ topic, number, language }: TopicArticleProps) {
  return (
    <article
      id={topic.id}
      className="scroll-mt-28 space-y-6 rounded-2xl border border-border bg-background p-6 shadow-sm md:p-8"
    >
      <header className="space-y-2">
        <p className="text-sm font-medium text-accent-ink">
          Topic {number} · {topic.level}
        </p>
        <h3 className="text-2xl font-semibold text-foreground text-balance">{topic.title}</h3>
        <p className="leading-relaxed text-muted-foreground">{topic.summary}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground">Short notes</h4>
          <ul className="space-y-3">
            {topic.notes.map((note) => (
              <li key={note} className="flex gap-3 leading-relaxed text-foreground/90">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent-ink" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
        <FlowDiagram flow={topic.flow} />
      </div>

      {topic.code && <CodeBlock code={topic.code} label={`${language} example`} />}
    </article>
  )
}
