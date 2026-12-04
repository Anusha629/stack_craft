import { LEVELS, type Section } from '@/lib/types'

type SectionHeroProps = {
  section: Section
  position: number
}

export function SectionHero({ section, position }: SectionHeroProps) {
  return (
    <header data-theme={section.slug} className="border-b border-border bg-accent-soft">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent-ink">
          Section {position} of 3
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground text-balance md:text-6xl">
          {section.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/80">
          {section.description}
        </p>
        <ul className="mt-8 flex flex-wrap gap-3" aria-label="Jump to a level">
          {LEVELS.map((level) => {
            const count = section.topics.filter((topic) => topic.level === level).length
            return (
              <li key={level}>
                <a
                  href={`#${section.slug}-${level}`}
                  className="inline-flex items-center rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent-ink"
                >
                  {level} · {count} topics
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </header>
  )
}
