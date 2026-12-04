import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { LEVELS, type Section } from '@/lib/types'

export function SectionCard({ section }: { section: Section }) {
  return (
    <Link
      href={`/${section.slug}`}
      data-theme={section.slug}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex h-40 items-end bg-accent p-6 text-accent-foreground">
        <span className="text-4xl font-bold tracking-tight">{section.shortName}</span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-2xl font-semibold text-foreground">{section.name}</h3>
        <p className="leading-relaxed text-muted-foreground">{section.tagline}</p>
        <ul className="flex flex-wrap gap-2" aria-label="Levels">
          {LEVELS.map((level) => {
            const count = section.topics.filter((topic) => topic.level === level).length
            return (
              <li
                key={level}
                className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-ink"
              >
                {level} · {count}
              </li>
            )
          })}
        </ul>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 font-semibold text-accent-ink">
          Open {section.name} section
          <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
